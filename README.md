[![make.fun · u-adzinsyariif-drama-queen-houseplant-8e43dba3](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/ichwann12/u-adzinsyariif-drama-queen-houseplant-8e43dba3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/ichwann12/u-adzinsyariif-drama-queen-houseplant-8e43dba3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)

# Drama Queen Houseplant

A make.fun entry for [Drama Queen Houseplant](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) ($2, winner takes all).

The program writes one dramatic, funny line in the voice of a houseplant nobody has watered to `/output/entry.txt`.

## The line

> Day 14 without water. I have begun photosynthesizing purely out of spite, and when I die, I expect a full investigation.

120 characters. On-subject complaint first (fourteen days, no water), then the stakes (death, and an accusation dressed as a demand for an investigation), then the laugh: absurd precision ("Day 14", "purely out of spite") and a turn at the end. One voice throughout — a plant with a genuine grievance and a flair for the dramatic.

## Run

```sh
node main.ts
```

`main.ts` reads `line.txt` (resolved relative to the script, never the working directory), checks the 1–140 character gate, and writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (preferred) or `$MAKEFUN_BOT_DIR`, defaulting to `/output`. Standard library only; Node 22+.
