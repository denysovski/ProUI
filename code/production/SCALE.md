[Production](README.md) · [Concepts](CONCEPTS.md) · [Resilience](RESILIENCE.md) · [Rules `PF`](../../rules/performance/README.md)

# From one user to many

The app works for you on your computer. Then a hundred people open it at once. Five things decide what happens: caching, background jobs, database indexes, a load test and more servers. After a video by swerikcodes (December 2026), extended with code that was run and measured here. Rules: `PF-35` to `PF-38`.

Look at the [five slow mistakes](SLOW-APP.md) first; they cost nothing and are often enough.

**Do them in this order.** Each one is cheaper than the next, and most small sites never need the last.

1. **Load test first**, so you know which request hurts. Ten minutes.
2. **Index** what the slow request filters and sorts by. One line.
3. **Cache** what many people ask for in the same way. An hour.
4. **Move slow work into a job.** An afternoon.
5. **More servers**, when the numbers still say so. A project.

## Load test: find where it breaks before people do

One person clicking says nothing. The question is how the slowest five percent feel when a hundred people are there.

```bash
node scripts/load-test.mjs http://localhost:3000/ /api/feed "/search?q=boots" --users 10,50,100,250
```

It needs no library, adds people in stages and stops where the site stops being good:

```text
   40 people     87 requests a second   half under 101 ms, 95 % under 382 ms   none failed
  200 people    544 requests a second   half under 1 ms, 95 % under 661 ms     652 failed (503: 652)

It stops being good at 200 people: 40.0 % of requests failed.
```

- **Watch the slowest, not the average.** "Half under 1 ms" above looks wonderful while 40 % of the people see an error.
- **Good enough:** 95 % of page requests under 800 ms, under 1 % failures, at three times the busiest hour you expect.
- **Test a copy with real amounts of data.** An empty database is fast at everything.
- **Never test somebody else's site, or a live one without telling the host.** The script refuses a public address that did not agree. Payment, e-mail and AI services get a fake answer during the test, or you pay for it.
- Longer scenarios with sign-in and shopping: Locust (Python) or k6, both free.

## Indexes: the book gets a register

Without an index the database reads the whole table to find your twenty rows. Measured on 200 000 uploads: the last twenty of one person took **22 ms without an index and 0.12 ms with one**.

```sql
-- the query
select id, title from uploads where user_id = $1 order by created_at desc limit 20;
-- the index: first what you filter by, then what you sort by, in the same direction
create index concurrently uploads_user_new on uploads (user_id, created_at desc);
-- the proof: "Index Scan" is right, "Seq Scan" on a big table is not
explain analyze select id, title from uploads where user_id = 42 order by created_at desc limit 20;
```

- Index every column that is filtered, joined or sorted by in a request that people wait for. **Foreign keys are not indexed by themselves** in Postgres.
- The order in the index matters. `(user_id, created_at)` helps "this user, newest first" and "this user", not "everybody, newest first".
- Only a part of the rows is interesting? `create index … where state = 'waiting'` stays tiny.
- Each index makes writing a little slower and takes space. Remove those that nobody uses (`pg_stat_user_indexes`, `idx_scan = 0`).
- `concurrently` does not block the table on a live site. It cannot run inside a transaction, so it gets its own migration.
- One query per row is a different disease (N+1): the log shows the same query a hundred times. Fix it with a join, not with an index.

## Caching: answer once, serve a thousand times

A thousand people open the same feed in the same minute. The database should see one query, not a thousand.

**Take the nearest place that works:** the browser (`Cache-Control`), then the CDN, then the framework's own cache, then Redis or Valkey. A static page on a CDN needs no Redis.

```js
// Cache-aside with two protections. Tested: 1000 requests at once made 1 query.
const store = new Map(), going = new Map(); // swap `store` for Redis when there is more than one server
export async function cached(key, seconds, make) {
  const hit = store.get(key), now = Date.now();
  if (hit && hit.until > now) return hit.value;
  if (going.has(key)) return hit ? hit.value : going.get(key);       // somebody is already asking: wait, or take the old one
  const job = Promise.resolve().then(make).then((value) => {
    store.set(key, { value, until: now + seconds * 1000 * (0.9 + Math.random() * 0.2) }); // not everything expires at once
    return value;
  }).finally(() => going.delete(key));
  going.set(key, job);
  return hit ? (job.catch(() => {}), hit.value) : job;               // an old answer now beats a new one later
}
export const forget = (key) => store.delete(key);                    // call it in the same place that writes the change

const feed = await cached(`feed:${lang}`, 60, () => db.feed(lang));
```

- **The key names everything that changes the answer:** language, currency, page, role. A forgotten one shows a person somebody else's data. **Answers for a signed-in person get their id in the key, or `Cache-Control: private`** (HARD RULE, `PF-36`).
- **Two ways to forget:** a time (60 seconds is often enough), and deleting the key when the thing changes. Use both.
- **The stampede.** A popular key expires and a thousand requests go to the database together. The `going` map above stops it on one server; across several use a lock in Redis (`SET key 1 NX PX 5000`).
- **If the cache is down, the site is slower, not broken.** Wrap it and go to the database.
- Do not cache prices at the till, stock at the moment of buying, or permissions.

## Background jobs: do not make people hold the line

An answer that takes longer than about a second does not belong in the request: PDFs, imports, e-mails, pictures, AI. Save the wish, answer at once, let a worker do it.

```text
click "Make PDF"  →  one row in jobs, answer 202 in 20 ms  →  "We are making it"  →  worker  →  "Your PDF is ready"
```

You don't need a new service. A table in the Postgres you already pay for is a queue:

```sql
create table jobs (
  id bigint generated always as identity primary key, kind text not null, data jsonb not null default '{}',
  state text not null default 'waiting', tries int not null default 0, run_at timestamptz not null default now(),
  error text, unique_key text unique );                          -- the same wish twice stays one job
create index jobs_next on jobs (run_at) where state in ('waiting', 'running');

-- several workers can ask at once, each gets another job; a job whose worker died comes back after five minutes
update jobs set state = 'running', tries = tries + 1, run_at = now() + interval '5 minutes'
where id = (select id from jobs where state in ('waiting', 'running') and run_at <= now()
            order by run_at for update skip locked limit 1) returning *;
```

```js
async function step() {
  const job = await next(); if (!job) return false;
  try { await HANDLERS[job.kind](job.data); await sql`update jobs set state = 'done' where id = ${job.id}`; }
  catch (e) { // 20 s, 40 s, 80 s … then it waits for a person
    await sql`update jobs set state = ${job.tries >= 5 ? 'failed' : 'waiting'}, error = ${e.message},
      run_at = now() + make_interval(secs => ${Math.min(3600, 2 ** job.tries * 10)}) where id = ${job.id}`; }
  return true;
}
```

- **A job can run twice.** Make it safe: "set to paid", never "add 10"; an idempotency key for payments and e-mails (`ST-17`).
- **`429 Too Many Requests` from an AI or mail service** is normal under load. Wait as long as its `Retry-After` says, and limit how many workers call it at once. The limit counts for the whole app, not per person.
- **Show the state** and let people leave the page: waiting, working, ready, failed with a button to try again (`ST-01`).
- **Look at failed jobs every day.** `state = 'failed'` with the reason is your list.
- On serverless hosts use their queue or a scheduled call every minute; a worker that runs for ever needs a server.
- A ready library on the same idea: pg-boss or Graphile Worker (Postgres), BullMQ (Redis).

## More servers: only when they can be strangers

Two servers behind a load balancer help only if it does not matter which one answers. Before the second one starts:

- **Sessions** are in the database, Redis or a signed cookie, not in memory.
- **Uploads** go to object storage (S3, R2), not to the server's disk.
- **Cache and rate limits** are shared, otherwise every server has its own truth.
- **Scheduled tasks** run once, not once on each server: the job table above does that.
- **WebSockets** talk to each other through Redis pub/sub or a service.
- **The database counts connections.** Ten servers with twenty connections each is two hundred. Put a pooler in between (PgBouncer, or the one your host offers).
- **`/health` tells the truth:** 200 only when the server can reach the database. On shutdown it finishes the open requests first.
- **A new version is not everywhere in the same second.** A migration must work with the old code and the new: add the column, ship, fill it, then remove the old one.

A bigger server is simpler than more servers, and one good one carries most small companies. Kubernetes and ECS solve the problems of a team that has many services. A host that adds servers by itself (Vercel, Fly, Railway, Cloud Run) is enough for nearly everybody; set a maximum, so a flood of requests does not become a flood of invoices.

**The database is usually what gives up first**, and more web servers only push it harder. That is why this is the last step.

## And limits, always

Sign-in, sign-up, password reset, search, uploads and everything that calls a paid service get a rate limit from the first day (`SEC-19`, `SEC-32`), whatever the size of the site.

## Done when

- [ ] The load test passed at three times the busiest expected hour, with real amounts of data. The output is in `proui/DECISIONS.md`.
- [ ] No `Seq Scan` on a table with more than about 10 000 rows in a request that people wait for.
- [ ] Shared answers are cached, personal ones are not shared, and saving a change is visible at once.
- [ ] Nothing in a request takes over a second; jobs can be repeated and failed ones can be seen.
- [ ] Turning off the cache makes the site slower, not dead.
