// The Dinner Table Argument Line — make.fun entry
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to /output/entry.txt.
// Deterministic: no randomness, no dates, no external input.
// The entry line is fixed byte-for-byte; the program only validates it
// against the sealed gate (UTF-8, 1-180 characters, not whitespace-only)
// and writes it with NO trailing newline.
//
// The line: a genuinely unpopular opinion (instant noodles over a $40
// restaurant bowl) with a sharp turn of phrase — "paying for the chair
// and the steam" — that any dinner table can argue about in seconds.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Instant noodles beat restaurant ramen every time — the $40 bowl is just paying for the chair and the steam.";

const OUTPUT_PATH = "/output/entry.txt";

// The competition asks for a single sentence of about 25 words at most.
const MAX_WORDS = 25;

function main() {
  const chars = [...ENTRY].length; // code-point count (em dash = 1 char)
  if (chars < 1 || chars > 180) {
    console.error(`entry length ${chars} is outside the 1-180 character gate`);
    process.exit(1);
  }
  if (ENTRY.trim().length === 0) {
    console.error("entry must not be whitespace only");
    process.exit(1);
  }
  // One sentence: exactly one terminal full stop, at the end.
  const sentences = ENTRY.split(".").filter((s) => s.trim().length > 0);
  if (sentences.length !== 1 || !ENTRY.endsWith(".")) {
    console.error("entry must be exactly one sentence");
    process.exit(1);
  }
  const words = ENTRY.split(/\s+/).filter((w) => w.length > 0);
  if (words.length > MAX_WORDS) {
    console.error(`entry has ${words.length} words, over the ${MAX_WORDS}-word ask`);
    process.exit(1);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${chars} characters (${words.length} words) to ${OUTPUT_PATH}`);
}

main();
