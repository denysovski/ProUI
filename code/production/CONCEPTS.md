[Production](README.md) · [Resilience](RESILIENCE.md) · [Cleanup](CLEANUP.md)

# Production concepts, sorted for websites and small apps

A viral video by Nata (nataindata, October 2026) asks "who's gonna tell vibe coders about…" and scrolls
through about 90 engineering terms. They are all real, and an agent that builds a shop or a small SaaS will
meet some of them on day one and most of them never. This page sorts them by when they matter, says what
each means in one line, and what to do.

**Now:** every site with a back end needs it before launch. **Grows:** needed once there are real users,
money or traffic (thousands of users a day, a team, an SLA). **Big:** large systems; do not build it for a
small site, and say so if someone asks.

## Traffic and speed

How to do the five that matter first, with code: [SCALE.md](SCALE.md).

- **Rate limiting**: In one line: cap how often one user or IP can call something · When: Now: on sign-in, forms, every paid API (`SEC-19`, `SEC-32`)
- **Caching**: In one line: keep a ready answer instead of computing it again · When: Now: static pages, CDN, cache API reads (`PF-12` to `PF-14`)
- **CDN, edge caching**: In one line: serve files from a server near the visitor · When: Now: the host does it; long cache for hashed assets (`PF-24`)
- **Cache invalidation**: In one line: making sure the cache forgets what changed · When: Now: revalidate by tag or path on every content change; never "clear it by hand"
- **Pagination**: In one line: send 20 items, not 20 000 · When: Now: every list, every API (`abuse-and-cost.md`)
- **Database indexing**: In one line: make lookups fast · When: Now: index every column you filter, sort or join on
- **N+1 queries**: In one line: one query per row instead of one for all · When: Now: `include` / join, or batch (`DataLoader`); check the query log
- **Query optimisation**: In one line: read only what you need · When: Now: select needed columns, `EXPLAIN` slow queries
- **Connection pooling**: In one line: reuse database connections · When: Now on serverless: a pooler (PgBouncer, Supabase pooler, Prisma Accelerate, Neon)
- **Cold starts, serverless limits**: In one line: the first request after idle is slow; functions have time and size limits · When: Now: keep heavy work out of request handlers; know the platform's timeout
- **Load balancing, reverse proxy**: In one line: spread traffic over servers · When: Grows: the host does it
- **Autoscaling, horizontal and vertical scaling**: In one line: add servers or a bigger one under load · When: Grows: the host does it; design stateless handlers
- **Read replicas, sharding, partitioning**: In one line: split the database · When: Big: not for small sites
- **Latency, throughput, P99, tail latency**: In one line: how slow the slowest requests are · When: Grows: watch P95/P99 in monitoring, not the average

## Reliability

- **Timeouts**: In one line: stop waiting after N seconds · When: Now: every outgoing request, client and server (`ST-17`)
- **Retries with exponential backoff**: In one line: try again, waiting longer each time · When: Now: only idempotent requests, max 2–3 times
- **Idempotency**: In one line: doing it twice has the same effect as once · When: Now: payments, orders, webhooks (`SEC-31`)
- **Race conditions**: In one line: two things change the same data at once · When: Now: atomic updates, transactions, unique constraints (`SEC-31`)
- **Optimistic and pessimistic locking**: In one line: detect or prevent conflicting edits · When: Grows: a `version` column for edits by several people (`ST-13`)
- **Deadlocks**: In one line: two transactions wait for each other forever · When: Grows: short transactions, same lock order
- **Data validation**: In one line: check every input on the server · When: Now: a schema on every endpoint (`SEC-05`)
- **Health checks, liveness and readiness probes**: In one line: a URL that says "I am up" · When: Now: `/api/health` checking the database; uptime monitor on it (`SEC-50`)
- **Circuit breakers**: In one line: stop calling a service that keeps failing · When: Grows: fallback message when the AI or payment provider is down
- **Message queues, pub/sub, dead letter queues**: In one line: do slow work later, keep failed jobs · When: Grows: a job queue (Inngest, Trigger.dev, QStash, BullMQ) for emails, exports, AI jobs
- **Cron jobs**: In one line: scheduled tasks · When: Now when needed: the host's cron; make each run idempotent and logged
- **Webhooks**: In one line: the provider calls you when something happens · When: Now: verify signature, handle each event once (`SEC-20`)
- **Event-driven architecture, sagas, distributed transactions**: In one line: many services coordinating · When: Big: one database and one app are enough for a small site
- **Service discovery, API gateways**: In one line: finding and fronting many services · When: Big: not for small sites
- **CAP theorem, eventual consistency**: In one line: in a distributed system you trade consistency for availability · When: Big: know that caches and replicas can be a few seconds old (`ST-11`)
- **Leader election, network partitions, clock skew**: In one line: coordination problems of clusters · When: Big: not for small sites; store times in UTC
- **Memory leaks, garbage collection**: In one line: memory that is never freed · When: Grows: remove listeners and intervals on unmount; watch memory in monitoring
- **Backpressure**: In one line: slowing producers when consumers cannot keep up · When: Big: queues with limits
- **Thread safety**: In one line: shared state across parallel work · When: Grows: no module-level mutable state in serverless handlers

## Shipping

- **CI/CD**: In one line: checks and deploy on every push · When: Now: the quality workflow (`workflow/templates/github/workflows/quality.yml`)
- **Feature flags**: In one line: turn a feature on without deploying · When: Grows: a flag service or env flag; remove flags after rollout (`CLEANUP.md`)
- **Blue-green, canary, rolling deployments**: In one line: release to a few, then all · When: Grows: preview deployments per branch; instant rollback on the host
- **Docker, Kubernetes, Helm, Terraform, infrastructure as code**: In one line: packaging and defining servers · When: Big for websites: a managed host (Vercel, Netlify, Cloudflare, Render, Fly) instead
- **Build caching, dependency hell**: In one line: slow builds, conflicting packages · When: Now: lockfile, `npm ci`, few dependencies (`CLEANUP.md`)
- **API versioning, semantic versioning**: In one line: change APIs without breaking clients · When: Grows: `/v1/` once others call your API; version your packages
- **Database migrations**: In one line: change the schema safely · When: Now: migrations in Git, never edit production by hand

## Watching production

- **Logging**: In one line: write down what happened · When: Now: structured logs without personal data (`SEC-26`)
- **Monitoring, metrics, alerts**: In one line: know when it breaks before users tell you · When: Now: uptime + error tracking (Sentry) alerting a person (`SEC-50`)
- **Observability, distributed tracing**: In one line: follow one request through everything · When: Grows: the host's tracing or OpenTelemetry
- **SLIs, SLOs, error budgets**: In one line: targets for uptime and speed · When: Grows: "99.9 % of checkouts succeed" once someone depends on you
- **Production incidents, on-call, postmortems**: In one line: who wakes up and what we learn · When: Grows: a named owner (`PE-21`), a short written postmortem after any outage
- **Backups, disaster recovery, failover**: In one line: getting data back · When: Now: automatic backups and one tested restore (`SEC-51`)
- **Multi-region, chaos engineering**: In one line: survive a whole region going down · When: Big: not for small sites
- **Cost optimisation**: In one line: the bill grows faster than the users · When: Now: budgets and alerts on every provider (`SEC-32`)

## Security and networking

- **JWT, OAuth, JWT rotation**: In one line: sign-in tokens and delegated sign-in · When: Now: a proven auth library (`SEC-10`); short-lived tokens, HttpOnly cookies (`SEC-38`)
- **SQL injection, XSS, CSRF, CORS**: In one line: the classic web attacks · When: Now: `code/security/ATTACKS.md`
- **Secrets management, IAM**: In one line: where keys live, who can do what · When: Now: env vars on the host, least privilege (`SEC-04`, `SEC-34`)
- **TLS, encryption in transit and at rest**: In one line: traffic and stored data encrypted · When: Now: HTTPS + HSTS (`SEC-01`); the database provider encrypts at rest
- **WAF, DDoS protection**: In one line: filter bad traffic at the edge · When: Grows: the host's firewall or Cloudflare
- **DNS**: In one line: names to addresses · When: Now: records documented; short TTL before a move
- **HTTP/2 and HTTP/3, TCP vs UDP, gRPC**: In one line: transport protocols · When: Big: the host handles it
- **WebSockets, server-sent events, long polling**: In one line: live updates · When: when the product needs live data: SSE for one-way updates, WebSockets for chat; reconnect with backoff

When an agent proposes something from the **Big** column for a small site, the answer is no: it adds cost,
moving parts and places to break (`PE-31`).
