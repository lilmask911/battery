// Battery entry: the last words of a phone at three percent.
// Running this leaves that farewell in entry.txt for the judges.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "3% left and you're opening the camera? Bold. Tell the charger I always loved it, and the flashlight it was never personal.";

function checkFarewell(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`battery line must be 1-160 chars, got ${text.length}`);
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`battery line must be at most 25 words, got ${words}`);
  }
}

checkFarewell(LAST_WORDS);

const pocketDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(pocketDir, { recursive: true });
writeFileSync(join(pocketDir, "entry.txt"), LAST_WORDS + "\n", "utf8");
console.log(`battery farewell saved (${LAST_WORDS.length} chars)`);
// Echo the farewell itself, one last blink before the screen goes dark.
console.log(LAST_WORDS);
