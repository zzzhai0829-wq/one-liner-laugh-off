// One-Liner Laugh-Off — make.fun
// u-rainaaprilia-one-liner-laugh-off-80619662
//
// The program writes one clean one-line joke to /output/entry.txt.
// That file is the whole entry: the house judge reads it two at a time
// against the published brief (surprise, tightness, cleanliness, how
// well it reads aloud) and the funnier line advances.
//
// Gate (from the kit's RULES.txt): /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space. The joke below is 69
// characters, all ASCII, written with no trailing newline so the file
// holds exactly the joke and nothing else.
//
// The joke: the punch lands on the last word, "balance", which means two
// things at once — a bank account with no money in it, and a joke with
// no equilibrium. Clean enough for a family dinner, one breath aloud.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE: string =
  "I tried to write a joke about my bank account, but it had no balance.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
