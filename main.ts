// One Bold Line: Crypto and AI Predictions for 2027
//
// This program writes a single bold, specific, checkable prediction about
// crypto and AI in 2027 to entry.txt in the grader's output directory.
// The line commits to a concrete outcome (an AI agent running a nine-figure
// on-chain treasury with no human-signed transaction) so that a judge can
// tell, at the end of 2027, whether it came true.
//
// Standard library only. Deterministic: the same bytes every run.

import { chmodSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By December 2027, a single AI agent will run a $100M crypto treasury — trading, staking, and rebalancing — without one human-signed transaction.";

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function clearDirContents(dir: string): void {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
clearDirContents(outDir);

const target = join(outDir, "entry.txt");

// The sealed gate requires 1 to 200 characters of non-whitespace UTF-8 text.
const textBytes = Buffer.byteLength(LINE, "utf8");
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters; the gate needs 1 to 200`);
}
writeFileSync(target, LINE + "\n", "utf8");
chmodSync(target, 0o644);

console.log(`wrote ${target} (${textBytes} bytes of text)`);
