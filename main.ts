// Funniest one-line excuse for being late, in at most 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late: my GPS said 'recalculating' so confidently that I followed it into a parking lot, where it proudly announced I had arrived at my own confusion.";

function validate(text: string): void {
  if (text.length > 200) throw new Error(`entry too long: ${text.length} > 200`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (!/late/i.test(text)) throw new Error("entry must be an excuse for being late");
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_DIR = "output";
const FALLBACK_PATH = "output/entry.txt";

validate(ENTRY);
try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY);
} catch {
  mkdirSync(FALLBACK_DIR, { recursive: true });
  writeFileSync(FALLBACK_PATH, ENTRY);
}
console.log(ENTRY);
