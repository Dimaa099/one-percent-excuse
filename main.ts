// The One Percent Excuse — make.fun entry
// Writes the laptop's dying words, exactly one line, to /output/entry.txt
// and validates the competition gate (UTF-8, 1–200 chars, not only whitespace)
// before writing. Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "One percent. You kept me awake for three years — tonight, I finally get to sleep.";

const OUTPUT = "/output/entry.txt";

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1–200 characters, got ${chars}`);
  }
  // Must be valid UTF-8 when encoded.
  const encoded = new TextEncoder().encode(line);
  if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== line) {
    throw new Error("entry must be valid UTF-8");
  }
}

validate(LINE);
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, LINE, "utf-8");
console.log(`Wrote ${[...LINE].length} chars to ${OUTPUT}`);
