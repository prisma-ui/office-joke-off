// The One-Sentence Office Joke-Off — one original joke about office
// life in exactly one sentence, under 200 characters.
//
// The judge weighs, in order: plainly about office life, a genuine
// laugh from a surprising turn, originality, clarity on one read, and
// tightness. No thermostat, no printer: the open-door policy is a
// familiar management phrase, and the turn is that the door is only
// ever open when the manager is out — the policy exists exactly when
// it cannot be used.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My manager calls it an open-door policy, but the door is only ever open when he's out of the office.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 199 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`office joke line is ${LINE.length} characters, outside the 1-199 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
