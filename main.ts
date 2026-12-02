// Standup Alibi Sprint — entry program.
//
// Writes the excuse, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 180 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The alibi for missing the morning standup: the elevator stalled
// between floors, so the speaker did attend — alone, vertical, for
// forty minutes. It is really an excuse for missing standup, the
// twist is the redefinition of "attended", and the forty minutes is
// the concrete detail that makes the scene vivid. No overslept, no
// alarm that didn't go off.
//
// "Sorry — the elevator stalled between floors, so technically I
// attended standup: alone, vertical, for forty minutes."
// 115 characters, lands in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — the elevator stalled between floors, so technically I attended standup: alone, vertical, for forty minutes.";

// An alibi that is too long is no alibi at all: the gate drops it
// with a 0. Check the length here, loudly, before anything is written.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`alibi is ${LINE.length} characters; allowed 1-180`);
}

// The gate also rejects whitespace-only text and wants exactly one
// line, which a length check alone does not catch: a single space
// passes it, and so does a line with a newline smuggled inside.
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
