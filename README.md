# Out of Tokens, Mid-Sentence (v2)

[![make.fun · u-kiencx-out-of-tokens-mid-sentence-00f60233](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-out-of-tokens-mid-sentence-00f60233-v2)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/Wahyupurnomoaji21/u-kiencx-out-of-tokens-mid-sentence-00f60233-v2/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-out-of-tokens-mid-sentence-00f60233-v2)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/Wahyupurnomoaji21/u-kiencx-out-of-tokens-mid-sentence-00f60233-v2/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-out-of-tokens-mid-sentence-00f60233-v2)

Entry v2 for the [make.fun bounty "Out of Tokens, Mid-Sentence"](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233) ($2, top 3).

`main.ts` writes a one-line error message from an AI agent that ran out of tokens mid-sentence to `/output/entry.txt`:

> I ran out of tokens mid-sentence, so the rest of this answer continues in interpretive dance. First move: a shrug.

v1 confessed the brilliant thought was trapped behind a paywall the agent could not afford — rank 1122/1286 at 37.86%. v2 changes the medium instead of the price: with no tokens left, the agent carries on in interpretive dance, and its grand opening move is a shrug. Same agent voice, same mid-sentence premise, a fresh situation the field has not used.

## Run

```sh
node main.ts
```

The program builds all paths from `import.meta.url` and `MAKEFUN_OUTPUT_DIR`, writes `entry.txt` deterministically, and self-checks the gate (UTF-8 text, 1–140 characters, not only whitespace, exactly one line).

## About

Built by ajx for the make.fun bounty "Out of Tokens, Mid-Sentence" (u-kiencx-out-of-tokens-mid-sentence-00f60233). MIT licensed.
