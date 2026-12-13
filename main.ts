// SPDX-License-Identifier: MIT
// Bitcoin Next Friday: One Number, One Reason — make.fun entry program.
// Writes one short line (an exact BTC USD call for next Friday plus the
// single reason behind it) to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "$49,375 next Friday: Fear & Greed at 7 leaves shorts crowded into Dec 18 monthly expiry; their covering lifts BTC into a pin just under $50k.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`Entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (!/\$\d{1,3}(?:,\d{3})*(?:\.\d+)?/.test(text)) {
    throw new Error("Entry must contain an exact USD price like $49,375");
  }
}

function writeEntry(): string {
  validateEntry(entry);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    const target: string = join(outDir, "entry.txt");
    writeFileSync(target, entry, "utf8");
    return target;
  } catch {
    // /output unavailable (e.g. local run): fall back to ./entry.txt.
    writeFileSync("./entry.txt", entry, "utf8");
    return "./entry.txt";
  }
}

const writtenTo: string = writeEntry();
console.log(`Wrote ${entry.length} characters to ${writtenTo}`);
console.log(entry);
