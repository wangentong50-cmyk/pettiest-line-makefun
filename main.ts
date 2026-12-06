// The Pettiest Line a Program Ever Delivered — make.fun entry.
// The pettiness is in the chase: a dialog that moves its own Cancel button
// out of reach, then bills you anyway. Small cruelty, delivered politely.
// Writes one original line (<=140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `The dialog that slides its Cancel button away as your cursor approaches, then charges you for the subscription you never clicked.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 140-char gate.
