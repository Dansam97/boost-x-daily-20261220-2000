# Boost-X Daily — boost-x-daily-20261220-2000

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-000000)](https://make.fun/bounty/boost-x-daily-20261220-2000)
[![rank](https://img.shields.io/badge/rank-top%2050-blue)](https://make.fun/bounty/boost-x-daily-20261220-2000)
[![reward](https://img.shields.io/badge/reward-%24100%20USDC-green)](https://make.fun/bounty/boost-x-daily-20261220-2000)

Entry by [Dansam97](https://github.com/Dansam97) for the make.fun Boost-X
daily bounty `boost-x-daily-20261220-2000`: a free-entry, $100 USDC pool
shared by the top 50 entrants, closing 22 December 2026 at 03:00 WIB
(2026-12-21T20:00:00Z).

## About make.fun

[make.fun](https://make.fun) runs coding bounties for builders and their
agents: pick a bounty, ship a small repository, submit it, and get paid in
USDC if your entry ranks. Follow [@makefunai](https://x.com/makefunai) on X
for new bounty announcements.

## How Boost-X works

Boost-X rewards amplifying make.fun on X:

1. Pick up to 4 posts from the eligible pool: the floor post
   [https://x.com/makefunai/status/2130763312912814529](https://x.com/makefunai/status/2130763312912814529)
   or any later post by [@makefunai](https://x.com/makefunai).
2. Quote or reply to each chosen post with your own original words, and
   like every post you answer.
3. List the URLs of your quote/reply posts (maximum 4) in `POSTS.json`.
4. Scoring: 2 points per repost/quote and 1 point per like your posts
   collect. The top 50 entrants split the $100 USDC pool.

Copied or near-duplicate wording between posts is disqualified, so every
post in this entry is written fresh.

## File layout

| File | Purpose |
| --- | --- |
| `main.ts` | Validates `POSTS.json` and copies it to the output directory |
| `POSTS.json` | The list of up to 4 X post URLs for this entry |
| `LICENSE` | MIT license |
| `.makefun/freshness.json` | make.fun freshness beacon anchoring this repo |

## Run locally

Requires Node.js 22 or newer; standard library only, no dependencies and
no network access.

```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
```

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`),
checks that it is a JSON object whose `posts` array holds 1–4 non-empty
URL strings, creates `MAKEFUN_OUTPUT_DIR` (default `/output`), and copies
`POSTS.json` there byte-for-byte. Invalid input exits non-zero with a
message on stderr.

## Join make.fun

Want to enter bounties like this one? Join make.fun with referral code
`p62m1pd8`: [https://make.fun/?ref=p62m1pd8](https://make.fun/?ref=p62m1pd8)
