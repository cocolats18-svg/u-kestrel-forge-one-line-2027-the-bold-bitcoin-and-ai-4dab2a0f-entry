// One Line 2027: The Bold Bitcoin and AI Agents Prediction
//
// A single bold, checkable prediction for 2027. The program's whole job
// is to deliver that one line to the entry file the platform reads.
//
// The prediction itself is the entry: a price call ($250k by December
// 2027) plus a measurable flip in who moves the chain — AI agents
// executing more on-chain transactions than every human trader combined.

import * as fs from "node:fs";
import * as path from "node:path";

// The entry line. Word-for-word, no trailing newline — the file holds
// exactly this prediction and nothing else.
const PREDICTION = [
  "By December 2027, Bitcoin breaks $250,000 as AI agents execute",
  "more on-chain transactions than every human trader combined.",
].join(" ");

// Guard: an empty or whitespace-only prediction would be a silent,
// invalid entry, so refuse to write anything in that case.
function assertPredictionReady(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Prediction text must not be empty.");
  }
}

// Where the platform expects the entry to land. Falls back to the
// conventional /output directory when the environment is silent.
function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.trim().length > 0
    ? configured
    : "/output";
}

// Make sure the destination folder exists, then write the prediction.
function publishPrediction(): void {
  assertPredictionReady(PREDICTION);
  const dir = resolveOutputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, PREDICTION, "utf8");
}

publishPrediction();
