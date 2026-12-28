[Security](README.md) · [Checklist](CHECKLIST.md) · [Test levels](LEVELS.md) · [Attack library](ATTACKS.md)

# The 50 vibe-coded vulnerabilities

**The fifty holes that show up again and again in apps built fast with AI, and where ProUI stops each one.**
Every line points to the rule the agent follows while building, the attack page that explains it, and the test
level that catches it if the rule was missed (1 scan, 2 code review, 3 self-test, see [LEVELS.md](LEVELS.md)).

## Secrets and configuration

1. API keys in front-end code or `NEXT_PUBLIC_` / `VITE_` variables · Rule: `SEC-04` · Attack: `AT-60` · Caught at: 1
2. `.env` committed to Git, now or in history · Rule: `SEC-34` · Attack: `AT-61` · Caught at: 1
3. AI provider key called from the browser · Rule: `SEC-04`, `SEC-33` · Attack: `AT-84` · Caught at: 1
4. Keys with more power than the job needs (service role key in the app) · Rule: `SEC-21` · Attack: `AT-60` · Caught at: 2
5. Weak or default JWT and session signing secrets · Rule: `SEC-44` · Attack: `AT-13` · Caught at: 2
6. Default admin passwords and shared test accounts left in production · Rule: `SEC-43` · Attack: `AT-20` · Caught at: 2
7. Secrets printed in build logs and CI output · Rule: `SEC-53` · Attack: `AT-63` · Caught at: 1
8. Source maps and debug pages served in production · Rule: `SEC-41` · Attack: `AT-54` · Caught at: 1
9. Staging and preview deployments open to anyone, with real data · Rule: `SEC-42` · Attack: `AT-14` · Caught at: 3
10. Internal dashboards (database, queues, admin tools) without sign-in · Rule: `SEC-52` · Attack: `AT-11` · Caught at: 3

## Access control

11. Changing the ID in the URL shows someone else's data (IDOR) · Rule: `SEC-27` · Attack: `AT-10` · Caught at: 3
12. Admin pages hidden in the menu but not checked on the server · Rule: `SEC-28` · Attack: `AT-11` · Caught at: 2
13. Auth checked only in the browser or middleware, not in the API route · Rule: `SEC-28` · Attack: `AT-11` · Caught at: 2
14. Sign-up or profile update accepts `role: "admin"` (mass assignment) · Rule: `SEC-29` · Attack: `AT-12` · Caught at: 2
15. Supabase row-level security off, or Firebase rules `allow read, write: if true` · Rule: `SEC-27` · Attack: `AT-10` · Caught at: 1
16. One customer's query returns another company's rows (no tenant filter) · Rule: `SEC-45` · Attack: `AT-10` · Caught at: 3
17. Public storage buckets with private files · Rule: `SEC-40` · Attack: `AT-14` · Caught at: 1
18. The app connects to the database as the owner or superuser · Rule: `SEC-46` · Attack: `AT-01` · Caught at: 2
19. Signed tokens not verified, or `alg: none` accepted · Rule: `SEC-10` · Attack: `AT-13` · Caught at: 1
20. AI agent tools that act with admin rights instead of the user's · Rule: `SEC-47` · Attack: `AT-81` · Caught at: 3

## Input and output

21. SQL built by joining strings · Rule: `SEC-07` · Attack: `AT-01` · Caught at: 1
22. NoSQL queries built from request objects · Rule: `SEC-07` · Attack: `AT-02` · Caught at: 2
23. User text rendered as HTML (`dangerouslySetInnerHTML`, `v-html`, `innerHTML`) · Rule: `SEC-06` · Attack: `AT-03` · Caught at: 1
24. No server-side validation; the form checks are the only checks · Rule: `SEC-05` · Attack: `AT-12` · Caught at: 2
25. Shell commands and file paths built from input · Rule: `SEC-37` · Attack: `AT-04`, `AT-51` · Caught at: 1
26. Server fetches any URL the user sends (SSRF) · Rule: `SEC-35` · Attack: `AT-52` · Caught at: 2
27. Redirects to any URL in `?next=` · Rule: `SEC-36` · Attack: `AT-42` · Caught at: 1
28. Uploads trusted by file name: SVG with scripts, huge files, executables · Rule: `SEC-11` · Attack: `AT-50` · Caught at: 3
29. Prompt injection through user content or fetched pages · Rule: `SEC-33` · Attack: `AT-80`, `AT-81` · Caught at: 3
30. Stack traces and SQL errors shown to visitors · Rule: `SEC-15` · Attack: `AT-54` · Caught at: 3

## Sign-in and sessions

31. No rate limit on sign-in, codes and password reset · Rule: `SEC-19` · Attack: `AT-20`, `AT-21` · Caught at: 3
32. "No account with this email" tells attackers who is a customer · Rule: `SEC-10` · Attack: `AT-22` · Caught at: 3
33. Reset links that never expire or work twice · Rule: `SEC-22` · Attack: `AT-23` · Caught at: 3
34. Session tokens in `localStorage` · Rule: `SEC-38` · Attack: `AT-24` · Caught at: 1
35. Cookies without `HttpOnly`, `Secure`, `SameSite` · Rule: `SEC-09` · Attack: `AT-24` · Caught at: 1
36. Email not verified before it unlocks anything · Rule: `SEC-39` · Attack: `AT-25` · Caught at: 2
37. Hand-written password hashing or encryption · Rule: `SEC-25` · Attack: `AT-20` · Caught at: 2
38. No CSRF protection on cookie-based forms · Rule: `SEC-09` · Attack: `AT-40` · Caught at: 2

## Money and logic

39. Price, discount or total taken from the browser · Rule: `SEC-30` · Attack: `AT-30` · Caught at: 1
40. Negative or huge quantities accepted · Rule: `SEC-30` · Attack: `AT-31` · Caught at: 3
41. Orders marked paid from the success page instead of a verified webhook · Rule: `SEC-20` · Attack: `AT-32` · Caught at: 2
42. Coupons, credits and stock used twice by sending two requests at once · Rule: `SEC-31` · Attack: `AT-33` · Caught at: 3
43. Paid AI, maps or SMS APIs with no budget or per-user limit (denial of wallet) · Rule: `SEC-32` · Attack: `AT-70` · Caught at: 2
44. The request chooses the AI model, token limit or tools · Rule: `SEC-32` · Attack: `AT-83` · Caught at: 1

## Browser and infrastructure

45. `Access-Control-Allow-Origin: *` with credentials · Rule: `SEC-12` · Attack: `AT-44` · Caught at: 1
46. No CSP, no `frame-ancestors`, no HTTPS redirect · Rule: `SEC-02`, `SEC-03`, `SEC-01` · Attack: `AT-41`, `AT-55` · Caught at: 1
47. Outdated or typo-squatted packages, scripts from random CDNs · Rule: `SEC-13`, `SEC-14` · Attack: `AT-45`, `AT-62` · Caught at: 1
48. Personal data in logs, URLs and analytics; sensitive fields not encrypted · Rule: `SEC-26`, `SEC-48` · Attack: `AT-63` · Caught at: 2
49. No audit log and no alerts, so nobody notices an attack · Rule: `SEC-49`, `SEC-50` · Caught at: 2
50. No backups, or backups never restored · Rule: `SEC-51` · Caught at: 2

## Use

Run the list at the security pass after [CHECKLIST.md](CHECKLIST.md). For a pages-only site, lines 1, 2, 8, 23, 27,
46 and 47 apply; for anything with accounts or money, all fifty do. Copy the list into `proui/SECURITY.md` and mark
each line *done*, *not applicable* (with the reason) or *open*. An open line in the first five groups blocks launch.
