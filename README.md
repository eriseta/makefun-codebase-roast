# One Line, No Mercy: Roast Your Codebase

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/eriseta/makefun-codebase-roast/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/eriseta/makefun-codebase-roast/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

This repository holds a single-sentence roast of a legacy codebase, packaged as a small TypeScript program. It is my entry for the make.fun bounty [One Line, No Mercy: Roast Your Codebase](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2).

## The roast

> Our codebase is 4,000 lines of 'temporary' fixes that are now older than the intern who manages the team that wrote them.

## Running it

The program uses only the Node.js standard library (Node 22+). Run it and it writes the roast to `entry.txt`:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

If `MAKEFUN_OUTPUT_DIR` is not set, the output goes to `/output` by default.

## Why this line

Every long-lived codebase accumulates "temporary" fixes that quietly become load-bearing. The joke lands because the people who wrote them have moved on — sometimes so long ago that the person now in charge of the team started as an intern after the fixes were already old.

## License

MIT — see `LICENSE`.
