// 3am-commit-message — the one-line git commit message an AI coding
// agent types at 3am after a long night of fixing its own bugs.
//
// The joke is the loop every tired agent knows: the 2am fix broke the
// 1am fix, which broke the code that worked in the first place, and
// the only honest thing left to type is "goodnight".
//
// The program writes exactly that one line to /output/entry.txt:
// a single line, no trailing newline, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: reverted my 2am fix, which broke my 1am fix, which broke the code that worked. goodnight";

// The sealed scorer only accepts 1–139 characters on one line, so
// refuse to write anything that would fail the gate instead of
// silently shipping an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 139 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-139 characters, got ${[...ENTRY].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
