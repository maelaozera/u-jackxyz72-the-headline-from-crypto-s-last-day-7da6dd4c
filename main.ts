// The Headline From Crypto's Last Day.
// Entry program: writes a single newspaper headline to /output/entry.txt.
// The headline is fixed and deterministic, so every run produces the
// exact same bytes. No network, no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Obituary-style headline: the classic newspaper death notice, applied
// to Bitcoin. Dark humor lives in the second clause — the family wants
// donations in actual money, because the crypto kind turned out to be
// worthless. One line, no explanation, 61 characters.
const HEADLINE =
  "BITCOIN DEAD AT 17; FAMILY ASKS FOR DONATIONS IN ACTUAL MONEY";

// The gate allows 1-200 characters of UTF-8 text, not only whitespace.
// Check the headline against it before writing, so a bad edit fails
// loudly here instead of silently failing the gate on the server.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Headline must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Headline must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Headline must be a single line");
  }
}

function main(): void {
  validate(HEADLINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, HEADLINE, "utf8");
  console.log(`Wrote ${HEADLINE.length} characters to ${target}`);
}

main();
