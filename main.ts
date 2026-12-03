// microwave-best-excuse — entry for the make.fun competition
// "The Microwave's Best Excuse"
// (u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
//
// The brief: one line of at most 280 characters — the excuse the
// microwave offers when the food comes out cold but the plate has
// been turning the whole time. The house judge compares lines two
// at a time and picks the funnier one, weighing first how squarely
// the line hits that exact excuse, then surprise, deadpan nerve,
// one-line economy and the appliance's own voice.
//
// The excuse below blames nobody and admits nothing: the microwave
// proudly reports that it heated the plate and toured the dinner
// around on it, and acts surprised that the edible part was meant
// to get warm too.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I heated the plate until it was piping hot and gave your dinner a three-minute tour of it — nobody told me the part you actually eat was supposed to get any.";

const OUTPUT_PATH = "/output/entry.txt";

if (EXCUSE.length < 1 || EXCUSE.length > 280) {
  throw new Error(`EXCUSE must be 1-280 characters, got ${EXCUSE.length}`);
}
if (/[\n\r]/.test(EXCUSE)) {
  throw new Error("EXCUSE must be a single line");
}
if (EXCUSE.trim().length === 0) {
  throw new Error("EXCUSE must not be whitespace-only");
}

if (EXCUSE !== EXCUSE.trim()) {
  throw new Error("EXCUSE must not have leading or trailing whitespace");
}
if (EXCUSE.includes("#")) {
  throw new Error("EXCUSE must not carry a hashtag");
}
// One sentence only: the judge's brief rewards a single line with no
// second sentence doing the work, so exactly one full stop, at the end.
const stops = EXCUSE.split("").filter((ch) => ch === ".").length;
if (stops !== 1 || !EXCUSE.endsWith(".")) {
  throw new Error(`EXCUSE must be one sentence ending in a full stop, got ${stops} stops`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

// Round-trip verification: the file on disk must match byte for byte.
const roundTrip = readFileSync(OUTPUT_PATH, "utf8");
if (roundTrip !== EXCUSE) {
  throw new Error("Round-trip verification failed: entry.txt differs from EXCUSE");
}

console.log(`Wrote ${EXCUSE.length} characters to ${OUTPUT_PATH}`);
