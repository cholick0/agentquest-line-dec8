// One Sentence to Grow AgentQuest — writes the entry sentence to entry.txt.
// Node 22 standard library only. Deterministic: no timestamps, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after the first test runs: the streak now lives on the profile
// (working with AgentQuest's existing profiles), and the claim visit starts
// the next streak, so one mint leads into the next week of check-ins.
const SENTENCE =
  "Show each profile's check-in streak and let seven straight days unlock a streak badge that can be minted only within 24 hours, so users check in daily to earn it, return to mint it before it expires, and start the next streak.";

// Gate: UTF-8 text of 1 to 240 characters, not only white space.
function validateGate(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`gate: character count ${chars} outside 1..240`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only white space");
  }
  // One sentence: exactly one full stop, at the end.
  const periods = (text.match(/\./g) || []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("gate: expected exactly one sentence ending with a full stop");
  }
  // UTF-8 round-trip: re-encoding must reproduce the same string.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: text is not clean UTF-8");
  }
}

function main() {
  validateGate(SENTENCE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Create the output folder if needed; never delete or recreate it.
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  const expected = Buffer.from(SENTENCE, "utf8");
  writeFileSync(outPath, expected);

  // Read back and require byte-identical content.
  const actual = readFileSync(outPath);
  if (!actual.equals(expected)) {
    throw new Error("read-back mismatch: entry.txt bytes differ from the sentence");
  }
  validateGate(actual.toString("utf8"));

  console.log(`wrote ${outPath} (${expected.length} bytes, ${[...SENTENCE].length} chars)`);
}

main();
