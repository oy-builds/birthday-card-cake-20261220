import * as fs from "node:fs";
import * as path from "node:path";

// Revised excuse: the smug self-thank-you is the turn before the confession.
const excuse =
  "I bought your card in October, mentally attended your birthday, ate imaginary cake, thanked myself for being thoughtful, and never showed up in real life.";

if (excuse.length < 1 || excuse.length > 200 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-200 characters, got ${excuse.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), excuse, "utf8");
console.log(excuse.length, excuse);
