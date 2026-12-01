# The Dinner Table Argument Line

[![make.fun competition](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![make.fun rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Farellcv90/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![make.fun reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Farellcv90/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

Entry for the [make.fun](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) competition **"The Dinner Table Argument Line"** — one sharp, funny sentence arguing an unpopular food opinion.

## The line

> Instant noodles beat restaurant ramen every time — the $40 bowl is just paying for the chair and the steam.

107 characters, 20 words, one sentence. It lands because it is a genuinely unpopular opinion — ramen fans will argue — with a sharp turn of phrase ("paying for the chair"), and everyone at the table has had both instant noodles and an overpriced bowl, so the argument starts before the sentence ends.

## Run

Requires Node ≥ 22.18.

```sh
node main.ts
```

`main.ts` validates the line against the gate (UTF-8, 1–180 characters, not whitespace-only, one sentence, at most 25 words) and writes it to `/output/entry.txt` with no trailing newline. It is fully deterministic: no randomness, no network, no environment input.
