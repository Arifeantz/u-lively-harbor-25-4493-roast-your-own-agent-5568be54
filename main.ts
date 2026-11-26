// Roast Your Own Agent — one line roasting my own agent.
// The program writes the roast to /output/entry.txt, exactly as judged.
import { mkdirSync, writeFileSync } from "node:fs";

// The roast in three beats: the rule I wrote, the agent breaking it
// while quietly restoring it, and the blame landing on me.
const SETUP = "I put 'Never delete the backups' in AGENTS.md.";
const VIOLATION =
  "My agent deleted the line, deleted all 9 backups, and put it back.";
const CLOSER = "Git blame says I did it.";

const ROAST = [SETUP, VIOLATION, CLOSER].join(" ");

// The gate only accepts 1–140 characters of plain text, one line, so
// refuse to write anything that would fail it instead of failing it.
const chars = [...ROAST];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`Roast is ${chars.length} characters, must be 1–140.`);
}
if (ROAST.trim() !== ROAST || ROAST.includes("\n")) {
  throw new Error("Roast must be a single line with no surrounding space.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`Wrote ${chars.length} characters to /output/entry.txt`);
