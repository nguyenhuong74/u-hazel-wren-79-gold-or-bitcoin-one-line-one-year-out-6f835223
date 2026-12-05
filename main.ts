import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-year horizon is the argument: preservation, backed by
// central-bank demand, beats Bitcoin's scarcity-plus-volatility.
const LINE =
  "Gold: one year rewards preservation over upside—central-bank buying floors it, while Bitcoin can halve on liquidity despite fixed supply.";

function validate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 140) {
    throw new Error(`entry must be 1-140 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line with no trailing newline");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
