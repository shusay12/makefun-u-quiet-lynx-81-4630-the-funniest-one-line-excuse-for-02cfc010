import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Funniest One-Line Excuse for Being Late
// A tiny deterministic program: writes exactly one line to /output/entry.txt.
// TypeScript, zero dependencies, no network, no system/exec calls, no env reads.

const ENTRY =
  "I got stuck behind a learner driver doing 12 mph and, out of respect, refused to overtake him for six miles.";

// Gate check (competition.yaml): entry must be UTF-8 text of 1-120 chars,
// exactly one line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-120`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

// Read-back verification: guard against a silent partial/truncated write,
// which the pre-write gate above cannot catch. Re-read the file from disk
// and require it to be exactly the entry plus one trailing newline, valid
// UTF-8, a single line, and 1-120 chars excluding the newline.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== ENTRY + "\n") {
  throw new Error("read-back mismatch: on-disk content differs from entry");
}
const body = onDisk.slice(0, -1);
if (body.length < 1 || body.length > 120) {
  throw new Error(`read-back entry is ${body.length} chars, must be 1-120`);
}
if (body.trim().length === 0 || body.includes("\n") || body.includes("\r")) {
  throw new Error("read-back entry must be exactly one non-blank line");
}
