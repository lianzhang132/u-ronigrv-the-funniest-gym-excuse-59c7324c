// The Funniest Gym Excuse — make.fun entry.
// A tiny program that drops one excuse line into /output/entry.txt,
// where the sealed scorer reads it. Node 22+, standard library only.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The gate wants 1 to 200 characters, one line, nothing else.
const LIMIT = 200;

const EXCUSE =
  "I can't go to the gym today — my smartwatch just congratulated me on 47 steps and I don't want to ruin its faith in me.";

const entry = EXCUSE.trim();
if (entry.length === 0 || entry.length > LIMIT) {
  throw new Error(`excuse must be 1-${LIMIT} characters; this one is ${entry.length}`);
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("excuse must fit on a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Confirm the file on disk is exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("entry.txt on disk differs from the excuse");
}
console.log(`wrote ${written.length} characters to /output/entry.txt`);
