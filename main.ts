// The Cat's One-Line Resignation Letter.
// Brief: a single line, at most 25 words, gate 200 characters; a
// house cat formally resigning from living with its human. The
// contract never covered 6 a.m. yowling, midnight zoomies or
// judging guests — and the cardboard box, obviously, stays his.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter =
  "I hereby resign: the 6 a.m. yowling, midnight zoomies, and judging your guests were never in my contract. The cardboard box stays mine.";

const words = letter.match(/\S+/g)?.length ?? 0;
if (words > 25 || letter.length > 200 || letter.includes("\n")) {
  throw new Error(`resignation must be at most 25 words / 200 chars, got ${words} words / ${letter.length} chars`);
}

// Tested from / with MAKEFUN_OUTPUT_DIR set: 23 words, 135 chars.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter + "\n", "utf8");
console.log(letter);
