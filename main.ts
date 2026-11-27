import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// one-word-for-the-boss — one word describing the boss.
// Entry (10 chars): hovercraft
// The joke is the pun: a hovercraft is a machine that hovers, and every
// office has a boss who hovers — over your shoulder, over your desk, over
// every draft, silently floating there until you notice them. It is a real
// English word, not a made-up label, so it lands on its own with no caption
// needed, and it travels: a hovercraft boss exists in a kitchen, a
// warehouse, and an office alike. Fresh because nobody's first reach for
// "the boss" is a vehicle; true because the hovering is the habit every
// report recognises instantly.
// Deterministic: the same word every run, no randomness, no network, no
// reading anything outside this repository.
const ENTRY_WORD = "hovercraft";

// Guard: the entry must stay exactly one word of 1-30 characters, with no
// spaces, no newline, and no stray leading or trailing whitespace that the
// gate would count.
if (
  ENTRY_WORD.length < 1 ||
  ENTRY_WORD.length > 30 ||
  /\s/.test(ENTRY_WORD)
) {
  throw new Error("entry word must be one word of 1-30 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_WORD, "utf8");
chmodSync(outPath, 0o644);

// Read-back verification: the file on disk must hold exactly the entry
// word, byte for byte, before we report success. A silent truncation or
// stray byte must fail loudly here.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_WORD) {
  throw new Error("entry.txt read-back mismatch: file content is not the entry word");
}

// Echo the word to stdout so a local run shows what was written; the
// graded artifact is the file, not this line.
console.log(ENTRY_WORD);
