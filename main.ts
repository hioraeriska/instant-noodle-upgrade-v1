import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const UPGRADE =
  "Fry one egg in the noodle oil until its edges lace crisp, then drop it in whole — the yolk breaks like sauce and the broth turns gold.";

function entryIsValid(text: string): boolean {
  if (text.trim().length === 0) {
    return false;
  }
  if (text.length < 1 || text.length > 180) {
    return false;
  }
  if (text.includes("\n") || text.includes("\r")) {
    return false;
  }
  return true;
}

function outputFolder(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured !== "") {
    return configured;
  }
  return "/output";
}

const folder = outputFolder();
mkdirSync(folder, { recursive: true });
if (!entryIsValid(UPGRADE)) {
  throw new Error("upgrade line fails the 1-180 char single-line gate");
}
writeFileSync(join(folder, "entry.txt"), UPGRADE, "utf8");
process.stdout.write("wrote entry.txt (" + UPGRADE.length + " chars)\n");
