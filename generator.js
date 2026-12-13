#!/usr/bin/env node
// One-line Yelp-style reviews, written AS your wallet, reviewing your spending.
// Usage: node generator.js [seed] [count]
//   seed  - optional integer for reproducible output (default: random)
//   count - how many reviews to print (default 1, max 20)
// Each output is one witty line (max 199 chars) plus a 1-5 star rating.
// All text below is original, written for this generator.
'use strict';

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const seedArg = Number(process.argv[2]);
const seed = Number.isFinite(seedArg) && seedArg !== 0 ? seedArg : (Date.now() % 2147483647);
const count = Math.max(1, Math.min(20, Number(process.argv[3]) || 1));
const rnd = mulberry32(seed);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const num = (a, b) => a + Math.floor(rnd() * (b - a + 1));

const TONES = [
  {
    name: 'Exhausted Wallet',
    stars: [1, 1, 2],
    templates: [
      'Steam sale again. {N} games bought, {M} played. I have funded a library he will never read.',
      'He bought {N} skins at 2am and still wears the default outfit. I am empty and the sale ends tomorrow.',
      'Another energy drink at midnight, another ${C} gone. I no longer feel anything, including the balance.',
      'He charged {N} battle passes this year and finished zero. I am not a wallet, I am a subscription he forgot to cancel.',
      'RGB mouse, RGB keyboard, RGB chair. His aim is still terrible. Now it glows.'
    ]
  },
  {
    name: 'Sarcastic Wallet',
    stars: [1, 2, 2],
    templates: [
      'Oh great, another RGB keyboard. His aim is still terrible, but now it glows in 16 million colors.',
      'He pulled gacha until 4am chasing a PNG of a hat. The hat is digital. The regret is real.',
      'Battle pass number {N}, hours played zero. At this point he is just donating to a game he forgot he owned.',
      'He bought a ${C} skin "for motivation." Motivation not included. Refunds not available.',
      'He calls it "investing in his setup." I call it {N} dollars of blinking lights and zero wins.'
    ]
  },
  {
    name: 'Pleading Wallet',
    stars: [1, 1, 2],
    templates: [
      'Please. No more skins. I have ${C} left and he is already eyeing a ${D} bundle that says "limited time."',
      'I begged him to skip the sale. He bought {N} games "for later." Later has not come in three years.',
      'He promised this was the last pull. That was {N} pulls ago. Send help and a spending limit.',
      'Stop. He already owns {N} unplayed games. The new one is the same game with a different hat.',
      'I am begging: one week without a "flash deal." I need to recover. I have ${C} dollars and a dream.'
    ]
  },
  {
    name: 'Resigned Wallet',
    stars: [1, 2, 3],
    templates: [
      'Gacha at 2am, skins at 3am, Steam sale at noon. My balance is a horror story with a monthly subscription.',
      'He owns {N} games and plays one. I have accepted my fate: I exist to fund his backlog.',
      'Another month, another battle pass, another RGB mouse. I stopped checking the balance. It only hurts.',
      'He spent ${C} on energy drinks to stay up buying games he will not play. The circle of life, but dumber.',
      'Two years of battle passes. Zero finished. I am a museum of good intentions and bad decisions.'
    ]
  }
];

function fill(template) {
  return template
    .replaceAll('{N}', String(num(2, 99)))
    .replaceAll('{M}', String(num(0, 9)))
    .replaceAll('{C}', String(num(5, 300)))
    .replaceAll('{D}', String(num(20, 120)));
}

function makeReview() {
  for (let attempt = 0; attempt < 60; attempt++) {
    const tone = pick(TONES);
    const line = fill(pick(tone.templates));
    if (line.length <= 199) {
      const stars = pick(tone.stars);
      return { line, stars, tone: tone.name };
    }
  }
  throw new Error('Could not generate a line under 199 chars');
}

for (let i = 0; i < count; i++) {
  const r = makeReview();
  console.log(`"${r.line}"`);
  console.log(`Stars: ${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)} (${r.stars}/5) — reviewed by the ${r.tone} (${r.line.length} chars)`);
  if (i < count - 1) console.log('');
}
