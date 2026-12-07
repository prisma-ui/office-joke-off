// The One-Sentence Office Joke-Off — one original joke about office
// life in exactly one sentence, under 200 characters.
//
// The judge weighs, in order: plainly about office life, a genuine
// laugh from a surprising turn, originality, clarity on one read, and
// tightness. The printer is the office's most reliable traitor: the
// setup is a universal truth (it only jams when it matters), and the
// turn is the narrator fighting back with a daily resignation letter
// as a test — a payoff nobody sees coming, in one breath.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The office printer only jams on documents that matter, so I've started printing my resignation letter every morning just to test it.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 199 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`office joke line is ${LINE.length} characters, outside the 1-199 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
