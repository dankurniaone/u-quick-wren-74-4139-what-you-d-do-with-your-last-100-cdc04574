// What You'd Do With Your Last $100
// Writes the entry line to /output/entry.txt (1-280 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'd spend my last $100 on one hour with a lawyer to read the eviction letter taped to my door last Tuesday, because you can't fight a letter you haven't read.";

// The gate only accepts 1 to 280 characters of non-blank UTF-8 text.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Entry is ${LINE.length} chars, outside the 1-280 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
