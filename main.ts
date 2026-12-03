// Name the Final Boss
//
// Entry for the make.fun bounty of the same name. The program writes one
// short name — a video game's final boss, and nothing else — to entry.txt
// in the output directory, where the contest's sealed gate checks it is
// UTF-8 text of 1 to 60 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The name, picked from the eight candidates scored in CANDIDATES.md
// against the published judge brief. It is built from two parts: a coined
// proper name, "Vesperion" — from vesper, the evening, the last light of
// the day, which is what a final boss is to a game — and an epithet, "the
// Unrisen", that carries the threat without explaining it: something that
// was put down once and did not stay down. Three words, inside the gate,
// and nothing else, exactly as the brief asks.
const NAME = ["Vesperion", "the", "Unrisen"].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), NAME + "\n", "utf8");
}

main();
