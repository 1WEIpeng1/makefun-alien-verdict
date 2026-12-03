// alien-verdict: a one-star review of planet Earth, filed by a disappointed
// alien tourist. The whole submission is a single short text, written to
// /output/entry.txt. Gate: 1-250 characters, no more than two sentences.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: the locals charged me $14 for water, the gravity broke my luggage, and our guide Dave got us lost on purpose for 'the experience' — would not visit again.";

// Gate guard: 1-250 characters, no more than two sentences, with a 5-char
// safety margin. Fail loudly, never write an over-long line.
const sentences = (LINE.match(/[.!?]+/g) || []).length;
if (LINE.length > 245 || sentences > 2) {
  throw new Error(
    `entry out of gate: ${LINE.length} chars (max 245), ${sentences} sentences (max 2)`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", { mode: 0o644 });
console.log(`wrote ${LINE.length} chars`);
