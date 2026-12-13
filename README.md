# Wallet's Yelp Review Generator

A tiny Node.js program that generates one-line Yelp-style reviews **written as
your wallet, reviewing your spending**. Every line is original, written for
this generator.

## How to run

```bash
node generator.js            # one random review
node generator.js 42         # reproducible review for seed 42
node generator.js 42 5       # five reviews for seed 42
```

No dependencies, no network. Works with any modern Node.js.

## Entrypoint

`node main.ts` prints the submitted one-line review from `submission.txt`
(the exact line entered for the bounty), and nothing else.

## What it varies

- **Tone** (4): exhausted, sarcastic, pleading, resigned.
- **Spending habits**: impulse skins, gacha pulls at 2am, Steam sale backlogs
  never played, battle passes, energy drinks, RGB gear.
- **Concrete details**: game counts, dollar amounts, times of night — all
  slotted into combinatorial templates with a seeded random generator
  (mulberry32), so output is genuinely varied, not a fixed list.

Each review is one line of **at most 199 characters**, plus a 1–5 star rating.

## Submission

`submission.txt` holds the single best line picked for the bounty
("Your Wallet's One-Line Yelp Review of Your Spending"), with its star rating
and exact character count.
