# boost-x-daily-20261208-2000-entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/vlovichot/boost-x-daily-20261208-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/vlovichot/boost-x-daily-20261208-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**. It hands in four
quote posts made by [@sjwlowic](https://x.com/sjwlowic) on X, each quoting a different
recent post from [@makefunai](https://x.com/makefunai). Every post carries make.fun and
the play code `makefun-sandal-pilot-alpaca`, and each quoted make.fun post was liked from
the same account before submission.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks it holds 1–4
distinct well-formed `https://x.com/<handle>/status/<id>` URLs, copies it into the
output directory, reads the copy back to confirm it is byte-identical, and prints each
post. It exits 0 on success and 1 on any failure.

## Bounty details

- Bounty: [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261208-2000)
- Prize pool: $100 across 50 places, 1st place $20
- Entries close: 2026-12-09T20:00Z (2026-12-10 05:00 JST)
- Results by: 2026-12-23T23:00Z
- Scoring: 2 points per repost and per quote, 1 point per like across the listed posts

## Referral

Build with make.fun yourself: [https://make.fun/?ref=pct4ejqv](https://make.fun/?ref=pct4ejqv)
