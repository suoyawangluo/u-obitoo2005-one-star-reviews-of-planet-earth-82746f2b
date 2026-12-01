// One-star review of Planet Earth — single line, 1-159 chars.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: stunning sunsets, but the landlord charges rent on a spinning rock, the heating fails every winter, and the neighbours keep starting wars.";

function assertGate(text: string): void {
  if (text.length < 1 || text.length > 159) {
    throw new Error(`entry must be 1-159 chars, got ${text.length}`);
  }
  if (/\n|\r/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have leading/trailing whitespace");
  if (!/\S/.test(text)) throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = ENTRY.trim();
assertGate(text);
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")}: ${text.length} chars`);
