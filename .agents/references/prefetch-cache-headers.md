# Prefetch cache headers

- A prerendered route answers a tree prefetch (`next-router-segment-prefetch: /_tree`) with `Cache-Control: s-maxage=<revalidate>` and, when its `revalidate` is below its `expire`, `stale-while-revalidate=<expire - revalidate>`.
- The response has no `max-age`, so Chromium stores it as stale. A second fetch of the same URL (a reload, or the redirect document of `/courses/[slug]/learn` without a lesson) comes from the HTTP cache at once, and Chromium sends a background revalidation request with the initiator `other`. That request stays pending for 8 s or more, so `settle()` in `e2e/perf/vitals.ts` never sees zero requests in flight. The server answers it in 6 to 7 ms: the wait is in the browser (#252).
- Only `/courses` and `/courses/skills` had it, because `listSkillGroups` used `cacheLife('max')` (revalidate 30 days, expire 1 year). Every other route answers `s-maxage=31536000` alone.
- `SHELL_LIFE` has `revalidate` equal to `expire`, so Next.js omits `stale-while-revalidate`. The tag still expires the entry on a write. To check a new shell-read fetch, request a route with the headers `rsc: 1`, `next-router-prefetch: 1`, and `next-router-segment-prefetch: /_tree`, follow the redirect, and look for `stale-while-revalidate` in the response.
- The case `load desktop admin /courses/welcome-to-glore/learn` covers it. The mobile profile also runs it.
