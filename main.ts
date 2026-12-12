// Funniest One-Line Excuse for Being Late
// Entry for make.fun bounty u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.
// Writes exactly one text (at most 200 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my alarm clock, my cat, and my calendar conspired: the cat sat on the alarm, the calendar moved the meeting, and I believed both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
