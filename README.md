# The One-Sentence Office Joke-Off

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/prisma-ui/office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/prisma-ui/office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

An entry for the make.fun [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87) bounty.

`main.ts` (Node 22, stdlib only) writes one original office-life joke in a single sentence to `/output/entry.txt`:

> The office printer only jams on documents that matter, so I've started printing my resignation letter every morning just to test it.

The setup is a universal office truth — the printer only jams when it matters — and the turn is the narrator fighting back with a daily resignation letter as a test. A length guard in the program fails loudly instead of shipping an entry outside the 1–199 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
