// One Emoji for Your Wallet Today — make.fun bounty
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry: exactly one emoji, written to /output/entry.txt with no
// trailing newline, no words, no punctuation — just the winner.
//
// ---------------------------------------------------------------------------
// RESEARCH (done before any code was written)
// ---------------------------------------------------------------------------
// Sources consulted:
//  - Unicode CLDR / codepoints.net for U+1F9FB: CLDR short name "roll of
//    paper", keywords: paper, roll, toilet, towels. Emoji 11.0 (2018).
//    UTF-8 bytes F0 9F A7 BB. A roll of toilet paper / paper towels.
//  - Nasdaq "Ultimate 2025 Trader Slang Glossary": a "Blown Account" is a
//    trading account "wiped out due to losses".
//  - Kingfisher liquidation glossary: the liquidation price is "the price
//    level at which you get wiped out"; a tiny move "wipes you out".
//  - Merriam-Webster, "wipeout": "complete or utter destruction"; example:
//    "he didn't get his gambling under control until he had already wiped
//    out his entire life savings".
//
// The winning insight: "wiped out" is the exact phrase traders use for an
// account that has gone to zero — and a roll of toilet paper IS the thing
// you wipe with. The emoji is the punchline of the idiom itself. Two
// readings both land on broke: (a) my account got wiped out; (b) my money
// is now worth toilet paper. No other candidate carries its own joke
// inside a piece of trader slang this precisely.
//
// Flooded picks deliberately AVOIDED (the field of 1,418 entries is full
// of them, per the competition's submission titles): melting face 🫠,
// money with wings 💸, headstone 🪦, black hole 🕳️, hole, low battery 🪫,
// "instant noodles" 🍜, "running on gas fumes" ⛽. Two more were cut for a
// technical reason: spider web 🕸️ and coffin ⚰️ only render as emoji with
// a VS16 variation selector (U+FE0F) attached, so as normally written they
// are two code points, not one — and "exactly one single emoji" must be
// unambiguous. Every candidate below is a SINGLE Unicode code point with
// no ZWJ, no skin-tone modifier and no variation selector.
//
// ---------------------------------------------------------------------------
// SCORING — judge criteria, weights 5 / 4 / 3 / 2 / 1, each scored 0-10
// ---------------------------------------------------------------------------
//   C1 (x5) shows what a wallet looks like today (most important)
//   C2 (x4) funniest — sharpest comic hit on a wallet's mood
//   C3 (x3) most painfully accurate
//   C4 (x2) instantly understood by every trader, no explanation
//   C5 (x1) exactly one single emoji and nothing else
// Max total = 150. Winner: 🧻 136. Runner-up: 🚽 / 📉 tied at 122.
// Margin: 14 points.
//
//   emoji  CLDR name            C1 C2 C3 C4 C5  total  why (one line)
//   -----  -------------------  -- -- -- -- --  -----  -------------------------
//   🧻    roll of paper        9  9  9  9  10   136   "Wiped out" is THE trader
//                                              phrase for an account at zero,
//                                              and this is literally what
//                                              you wipe with — the idiom is
//                                              the joke; also reads as "my
//                                              money is worth toilet paper".
//   🚽    toilet               8  8  8  8  10   122   "Flushed it all down the
//                                              toilet" — strong, but cruder
//                                              and one step removed: it shows
//                                              where the money went, not the
//                                              zero balance itself.
//   📉    chart decreasing     9  5  9  10 10   122   Painfully accurate and
//                                              instantly read, but dry: a
//                                              chart is a report, not a joke.
//   👻    ghost                8  8  7  8  10   119   "My money ghosted me" is
//                                              funny and clear, but a ghost
//                                              is a mood, not a balance.
//   🎰    slot machine         7  8  8  8  10   117   "Fed it to the slots" —
//                                              every degen gets it, but it
//                                              explains HOW the wallet died,
//                                              not what it looks like now.
//   🚑    ambulance            7  8  7  7  10   112   "Call an ambulance for my
//                                              portfolio" — funny emergency,
//                                              but an ambulance is not a
//                                              wallet state.
//   🩸    drop of blood        8  6  8  7  10   112   "Bleeding out" is real
//                                              trader talk, but blood alone
//                                              reads as injury first.
//   🫥    dotted line face     7  8  7  5  10   108   "Wallet? What wallet? I'm
//                                              invisible" — clever, but too
//                                              few readers know this face.
//   🧾    receipt              7  7  7  6  10   106   "All that's left is the
//                                              receipt" — good gag, but a
//                                              receipt is paperwork, and the
//                                              punchline needs a beat.
//   🤏    pinching hand        7  7  7  6  10   106   "This much left" — clear
//                                              and funny, but it measures an
//                                              amount instead of naming ruin.
//   🦗    cricket              6  8  6  7  10   104   "Crickets" — silence where
//                                              money used to be; funny, but
//                                              silence is not a wallet.
//   🧊    ice                  7  6  7  7  10   104   "Frozen solid" — frozen
//                                              funds, but ice reads as cold
//                                              weather before it reads broke.
//   🫙    jar                  7  6  7  6  10   102   An empty jar IS an empty
//                                              wallet, but the glyph shows a
//                                              jar, not its emptiness.
//   🪹    empty nest           7  7  6  5  10   101   "The money flew the nest"
//                                              — sweet image, but the nest
//                                              idiom belongs to parenting.
//   🫧    bubbles              6  7  7  6  10   101   "The bubble popped" —
//                                              every trader knows the crash,
//                                              but bubbles read as soap.
//   🩹    adhesive bandage     7  6  6  6  10    99   "My wallet needs a
//                                              bandage" — cute, but a small
//                                              cut, not a wipeout.
//   🦴    bone                 6  7  6  5  10    96   "Picked clean to the
//                                              bone" — vivid, but bone reads
//                                              as dog/Halloween first.
//   🪤    mouse trap           6  6  6  6  10    94   "Trapped in a losing
//                                              trade" — a situation, not a
//                                              wallet mood, and it needs
//                                              explaining.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

interface Candidate {
  /** The emoji itself: exactly one Unicode code point. */
  emoji: string;
  /** Unicode code point, e.g. "U+1F9FB". */
  codePoint: string;
  /** Unicode CLDR short name. */
  name: string;
  /** The wallet-mood reading: what this emoji says about a wallet. */
  reading: string;
  /** Per-criterion scores, 0-10, in judge order C1..C5. */
  scores: [number, number, number, number, number];
}

/** Judge criterion weights, most important first: 5 / 4 / 3 / 2 / 1. */
const WEIGHTS: [number, number, number, number, number] = [5, 4, 3, 2, 1];

/**
 * All 18 researched candidates. Every emoji here was verified to be a
 * single Unicode code point (no ZWJ, no modifier, no variation selector)
 * so criterion 5 — "exactly one single emoji" — scores a full 10 for all.
 */
const CANDIDATES: Candidate[] = [
  { emoji: "🧻", codePoint: "U+1F9FB", name: "roll of paper", reading: "Wiped out — the account is at zero, and the money is worth toilet paper now.", scores: [9, 9, 9, 9, 10] },
  { emoji: "🚽", codePoint: "U+1F6BD", name: "toilet", reading: "Flushed it all down the toilet.", scores: [8, 8, 8, 8, 10] },
  { emoji: "📉", codePoint: "U+1F4C9", name: "chart decreasing", reading: "Down bad — the chart only goes one way.", scores: [9, 5, 9, 10, 10] },
  { emoji: "👻", codePoint: "U+1F47B", name: "ghost", reading: "My money ghosted me.", scores: [8, 8, 7, 8, 10] },
  { emoji: "🎰", codePoint: "U+1F3B0", name: "slot machine", reading: "Fed the whole wallet to the slots.", scores: [7, 8, 8, 8, 10] },
  { emoji: "🚑", codePoint: "U+1F691", name: "ambulance", reading: "Call an ambulance for my portfolio.", scores: [7, 8, 7, 7, 10] },
  { emoji: "🩸", codePoint: "U+1FA78", name: "drop of blood", reading: "Bleeding out.", scores: [8, 6, 8, 7, 10] },
  { emoji: "🫥", codePoint: "U+1FAE5", name: "dotted line face", reading: "Wallet? What wallet? I am invisible.", scores: [7, 8, 7, 5, 10] },
  { emoji: "🧾", codePoint: "U+1F9FE", name: "receipt", reading: "All that is left in the wallet is the receipt.", scores: [7, 7, 7, 6, 10] },
  { emoji: "🤏", codePoint: "U+1F90F", name: "pinching hand", reading: "This much money left.", scores: [7, 7, 7, 6, 10] },
  { emoji: "🦗", codePoint: "U+1F997", name: "cricket", reading: "Crickets — silence where the money used to be.", scores: [6, 8, 6, 7, 10] },
  { emoji: "🧊", codePoint: "U+1F9CA", name: "ice", reading: "Frozen solid — frozen funds.", scores: [7, 6, 7, 7, 10] },
  { emoji: "🫙", codePoint: "U+1FAD9", name: "jar", reading: "The jar is empty.", scores: [7, 6, 7, 6, 10] },
  { emoji: "🪹", codePoint: "U+1FAB9", name: "empty nest", reading: "The money flew the nest.", scores: [7, 7, 6, 5, 10] },
  { emoji: "🫧", codePoint: "U+1FAE7", name: "bubbles", reading: "The bubble popped — and the wallet with it.", scores: [6, 7, 7, 6, 10] },
  { emoji: "🩹", codePoint: "U+1FA79", name: "adhesive bandage", reading: "My wallet needs a bandage.", scores: [7, 6, 6, 6, 10] },
  { emoji: "🦴", codePoint: "U+1F9B4", name: "bone", reading: "Picked clean to the bone.", scores: [6, 7, 6, 5, 10] },
  { emoji: "🪤", codePoint: "U+1FAA4", name: "mouse trap", reading: "Trapped in a losing trade.", scores: [6, 6, 6, 6, 10] },
];

function totalScore(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

/** Deterministic ranking: highest weighted total first; ties break by code point. */

function main(): void {
  // Validate EVERY candidate, not just the winner: a ZWJ sequence, a
  // skin-tone modifier or a VS16 would split into more than one code
  // point and would fail criterion 5 ("exactly one single emoji").
  for (const c of CANDIDATES) {
    if ([...c.emoji].length !== 1) {
      throw new Error(`Candidate ${c.emoji} (${c.name}) is not a single code point`);
    }
  }

  const ranked = [...CANDIDATES]
    .map((c) => ({ candidate: c, score: totalScore(c) }))
    .sort((a, b) => b.score - a.score || a.candidate.codePoint.localeCompare(b.candidate.codePoint));
  const { winner, score, runnerUpScore } = { winner: ranked[0].candidate, score: ranked[0].score, runnerUpScore: ranked[1].score };

  const outDir = "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate allows 1-280 chars, and a newline after
  // the emoji would be trailing whitespace, not part of "one emoji".
  writeFileSync(outFile, winner.emoji, "utf8");

  // Human-readable log only — nothing but the emoji goes into entry.txt.
  console.log("Top 5:");
  for (const entry of ranked.slice(0, 5)) {
    console.log(`  ${entry.candidate.emoji} ${entry.candidate.name} (${entry.candidate.codePoint}): ${entry.score}/150`);
  }
  console.log(`Winner: ${winner.emoji} (${winner.name}, ${winner.codePoint})`);
  console.log(`Reading: ${winner.reading}`);
  console.log(`Score: ${score}/150, runner-up ${runnerUpScore}/150, margin ${score - runnerUpScore}`);
  console.log(`Wrote ${outFile} (${Buffer.byteLength(winner.emoji, "utf8")} bytes, no trailing newline)`);
}

main();
