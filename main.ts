import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Instant Noodle Pack, One Genius Upgrade — entry writer.
const LINE =
  "Fry one egg in the noodle oil until its edges lace crisp, then drop it in whole — the yolk breaks like sauce and the broth turns gold.";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function entryPath(): string {
  return join(outputDir(), "entry.txt");
}

function main(): void {
  mkdirSync(outputDir(), { recursive: true });
  writeFileSync(entryPath(), LINE + "\n", "utf8");
}

main();
