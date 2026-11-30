// Your Fridge's Worst Advice — u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
// The smart fridge, honestly trying to help, advises its owner to store raw
// chicken on the top shelf so its juices "season" everything below it.
// Terrible advice, fridge voice, one lean line, no explanation of the joke.
//
// Gate (competition.yaml: entry.txt must be UTF-8, 1-280 chars, not only
// whitespace; this entry also stays inside the 140-char brief):
// the program verifies the line itself before writing and refuses to emit
// anything that fails the gate.
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Store the raw chicken on the top shelf so its juices can season everything below it \u2014 that is what shelves are for.";

function gateCheck(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`gate: line is ${chars.length} chars, must be 1-140`);
  }
  if (line.split("\n").length !== 1) {
    throw new Error("gate: entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
}

function main(): void {
  gateCheck(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  const sha = createHash("sha256").update(LINE, "utf8").digest("hex");
  console.log(`wrote ${[...LINE].length} chars (${Buffer.byteLength(LINE, "utf8")} bytes) to ${outPath}`);
  console.log(`sha256: ${sha}`);
}

main();
