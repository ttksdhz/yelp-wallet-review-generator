// One-line Yelp-style reviews, written as the player's wallet reviewing their spending.
// No dependencies, no network. Usage: node generator.js [seed] [count]
// seed: optional integer for reproducible output (default: random).
// count: optional number of reviews to print (default 1, max 20).
// Every review line is at most 199 characters.

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeRandom(seedArg) {
  if (seedArg !== undefined && seedArg !== "" && Number.isInteger(Number(seedArg))) {
    return mulberry32(Number(seedArg));
  }
  return mulberry32(Math.floor(Math.random() * 4294967296));
}

const rand = makeRandom(process.argv[2]);
const countArg = Number(process.argv[3]);
const count = Number.isInteger(countArg) ? Math.min(Math.max(countArg, 1), 20) : 1;

function pick(list) {
  return list[Math.floor(rand() * list.length)];
}

function intBetween(min, max) {
  return min + Math.floor(rand() * (max - min + 1));
}

const GAMES = ["a game he has never opened", "a farming sim", "a horror game", "a racing game", "a cosy life sim"];
const DRINKS = ["energy drinks", "bubble tea", "iced coffee", "soda"];

// Four tones, five templates each. Every template names one concrete spending habit
// (impulse skins, gacha pulls, Steam sale backlogs, battle passes, energy drinks, RGB gear)
// with slotted concrete details: game counts, dollar amounts, times of night.
// Star ratings are mostly 1-2; a template that says "Two stars, and only because" is always 2.
const TONES = [
  {
    name: "Exhausted Wallet",
    stars: [1, 2],
    templates: [
      (ctx) => `He bought ${ctx.skins} skins at 2am, pulled gacha until 4am, and still wears the default outfit. I am empty, he is broke, and the sale ends tomorrow.`,
      () => `He bought ${intBetween(4, 18)} games in the Steam sale and has played none of them. My balance is a backlog now.`,
      () => `He spent $${intBetween(20, 120)} on ${pick(DRINKS)} this week to stay awake for a game he rage-quit at 3am.`,
      () => `He paid $${intBetween(10, 60)} for a battle pass, finished two tiers, and bought the next one anyway. I have given up.`,
      () => `He owns ${intBetween(8, 40)} unplayed games and just bought ${pick(GAMES)} for $${intBetween(5, 40)}. I am so tired.`,
    ],
  },
  {
    name: "Sarcastic Wallet",
    stars: [1, 2],
    templates: [
      () => `Oh great, another $${intBetween(15, 80)} skin for a character he never plays. Two stars, and only because the art is pretty.`,
      () => `He pulled gacha ${intBetween(10, 60)} times at 3am chasing one character, got duplicates, and called it "investing". Sure.`,
      () => `He bought RGB gear for $${intBetween(40, 200)} so his desk can glow while he loses ranked matches in the dark. Stunning priorities.`,
      () => `He skipped lunch to afford a $${intBetween(20, 99)} battle pass, then skipped the battle pass to buy lunch. Genius budgeting.`,
      () => `He has ${intBetween(5, 30)} games installed, zero finished, and just pre-ordered another for $${intBetween(40, 70)}. Visionary.`,
    ],
  },
  {
    name: "Pleading Wallet",
    stars: [1, 2],
    templates: [
      () => `Please, no more skins. He bought ${intBetween(3, 15)} this month and still says "just one more" at 2am. I am begging.`,
      () => `He promised no more gacha after midnight, then pulled until ${intBetween(2, 5)}am and spent $${intBetween(30, 150)}. Please stop him.`,
      () => `He bought ${intBetween(3, 12)} games in the Steam sale "for later". Later has not come in ${intBetween(2, 9)} months. Help.`,
      () => `He needs ${pick(DRINKS)}, a battle pass, and a new headset all this week. I have $${intBetween(0, 9)} left. Please.`,
      () => `He saw RGB gear for $${intBetween(25, 120)} and said it was "essential". It lights up. That is all it does. Please.`,
    ],
  },
  {
    name: "Resigned Wallet",
    stars: [1, 2],
    templates: [
      () => `He bought ${intBetween(2, 10)} skins at 2am again. I no longer ask why. The default outfit remains untouched, as always.`,
      () => `Another ${intBetween(2, 5)}am gacha session, another $${intBetween(20, 100)} gone. I have accepted my fate. It is empty.`,
      () => `He owns ${intBetween(10, 50)} Steam games he will never play. The sale ends tomorrow. He will buy more. I know it.`,
      () => `He renewed the battle pass for $${intBetween(10, 30)} and played three matches. This is just how it is now.`,
      () => `He bought RGB lights for $${intBetween(30, 150)} and ${pick(DRINKS)} to celebrate. The lights are on. So is the debt.`,
      () => `He bought another battle pass at 3am for $${intBetween(10, 30)} and fell asleep during the first match. I did not even flinch.`,
    ],
  },
];

function starCountFor(text, tone) {
  if (text.includes("Two stars, and only because")) return 2;
  return pick(tone.stars);
}

function makeReview() {
  for (let attempt = 0; attempt < 200; attempt++) {
    const tone = pick(TONES);
    const template = pick(tone.templates);
    const ctx = { skins: intBetween(3, 20) };
    const line = template(ctx);
    if (line.length > 199) continue;
    const stars = starCountFor(line, tone);
    return { line, stars, tone: tone.name };
  }
  // Fallback: a short line that always fits.
  const line = "He bought skins at 2am and still wears the default outfit. I am empty.";
  return { line, stars: 1, tone: "Exhausted Wallet" };
}

function starBar(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

for (let i = 0; i < count; i++) {
  const review = makeReview();
  console.log(`"${review.line}"`);
  console.log(`Stars: ${starBar(review.stars)} (${review.stars}/5) — reviewed by the ${review.tone} (${review.line.length} chars)`);
  if (i < count - 1) console.log("");
}
