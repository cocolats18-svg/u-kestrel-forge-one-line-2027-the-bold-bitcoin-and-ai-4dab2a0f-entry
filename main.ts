import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "By December 2027, Bitcoin breaks $250,000 as AI agents execute more on-chain transactions than every human trader combined.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
