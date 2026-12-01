import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word for Monday — a single word to replace Monday.
// "Aurora": a real given name (the dawn), brisk rather than gloomy,
// easy to say and remember after hearing it once, and it slides into
// ordinary sentences wherever Monday goes ("See you on Aurora",
// "Happy Aurora", "Aurora is the first day of the week").
// No input needed, no wall-clock, no randomness — fully deterministic.
const WORD = "Aurora";

// Guard: the entry must be exactly one word, 1-20 chars, letters only
// (no spaces, no punctuation, no newline). Fails loudly instead of
// silently emitting an invalid entry.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  !/^[A-Za-z]+$/.test(WORD)
) {
  throw new Error(
    `invalid Monday replacement: ${JSON.stringify(WORD)}, must be one word of 1-20 letters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
