# Cold starts

- A new Vercel instance on qa took 5.35 s to the first byte, and a warm one 0.35 s (2026-11-28). Root layout reads with the default `'use cache'` went to the database on each new instance: 0.8 to 1.2 s each.
- With `'use cache: remote'` (#273) those reads take 50 to 140 ms on a new instance, and a cold request after 29 min idle took 1.96 s.
- The rest is the instance boot and the page's own reads. Signed-in pages read the session from the database, so they still wait for a Neon compute that woke from its 5 min suspend.
