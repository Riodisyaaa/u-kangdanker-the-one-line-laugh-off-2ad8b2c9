// The One-Line Laugh-Off — writes one original one-liner to /output/entry.txt.
// The line is a constant string: no input, no network, no randomness, so every
// run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My life coach fired me. Now I'm his cautionary tale.";

// The entry is written without a trailing newline: the gate counts characters,
// so the file holds exactly the line above, nothing more.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
