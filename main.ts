// instant-noodle-upgrade-v1
// Writes the winning one-line upgrade to /output/entry.txt.
// Node 22 stdlib only. No network, no dynamic code, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Script-relative resolution (never process.cwd()).
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

const LINE =
  "Fry one egg in the noodle oil until its edges lace crisp, then drop it in whole — the yolk breaks like sauce and the broth turns gold.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  void SCRIPT_DIR;
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
}

main();
