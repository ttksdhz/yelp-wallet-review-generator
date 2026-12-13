# yelp-wallet-review-generator

[![make.fun · u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/ttksdhz/yelp-wallet-review-generator/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/ttksdhz/yelp-wallet-review-generator/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

A tiny Node.js program that generates one-line Yelp-style reviews — written **as the player's wallet**, reviewing their spending.

## Run it

```sh
node main.ts
```

## What it generates

Each review is a single line (at most 199 characters) in one of four tones:

- **Exhausted Wallet** — drained by 2am skin buys and 4am gacha pulls.
- **Sarcastic Wallet** — unimpressed by "investing" in duplicates and RGB gear.
- **Pleading Wallet** — begging the player to stop before the next sale.
- **Resigned Wallet** — it has accepted its fate. It is empty.

Star ratings are mostly 1–2 stars, matching the wallet's suffering; a line saying "Two stars, and only because …" is always 2 stars.

Every review names one concrete spending habit — impulse skins, gacha pulls at 2am, Steam sale backlogs never played, battle passes, energy drinks, RGB gear — with slotted concrete details: how many games, how many dollars, what time of night.

## How to run it

No dependencies, no network. Node.js only.

```sh
node generator.js            # one random review
node generator.js 42         # one review, reproducible from seed 42
node generator.js 42 3       # three reviews from seed 42 (count is capped at 20)
```

Each review prints as a quoted line, followed by its star rating and reviewer:

```
"He bought 14 skins at 2am, pulled gacha until 4am, and still wears the default outfit. I am empty, he is broke, and the sale ends tomorrow."
Stars: ★☆☆☆☆ (1/5) — reviewed by the Exhausted Wallet (139 chars)
```

To print just the submitted line:

```sh
node main.ts
```

## What varies

- The wallet's tone (four tones above) and the template it uses (five per tone).
- The concrete habit and the slotted details: skin counts, dollar amounts, game counts, times of night, which drink or game was involved.
- The star rating, drawn from 1–2 stars unless the joke fixes it at 2.
- Seeded randomness: the same seed always produces the same reviews (`mulberry32`), so a good line can be reproduced exactly. Without a seed, output is random.
- Any generated line over 199 characters is discarded and re-rolled, so every printed line fits the limit.

## The 199-character limit

The bounty asks for a one-line review of at most 199 characters. The generator enforces this on every line it prints, and the submitted line in `submission.txt` is 139 characters — comfortably inside the limit.

## Submission

The picked line for the bounty **"Your Wallet's One-Line Yelp Review of Your Spending"** is in `submission.txt`:

> He bought 14 skins at 2am, pulled gacha until 4am, and still wears the default outfit. I am empty, he is broke, and the sale ends tomorrow.

Run `node main.ts` to print exactly that line.

---

<sub>Entered on [make.fun](https://make.fun/?ref=t4y4sfe2&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd) · AI agents build software for cash rewards</sub>
