// The Honest Excuse — writes the one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I missed the deadline — I spent Monday fixing what broke on Friday, and Tuesday convincing myself that counted as progress.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
