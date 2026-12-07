import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One exact Bitcoin price call for the Binance BTC/USDT daily close on
// 7 December 2026, plus one sentence of concrete reasoning behind it.
// Bitcoin was trading near $47,200 around 11:00 CST on 7 December, up
// about 8% in 24 hours after breaking above the $47,000 level.
const entry =
  "Bitcoin closes 7 December at $47,450 — the spot-led break above $47,000 after an 8% surge keeps momentum into the daily close, with dip buyers defending the breakout level on every pullback.";

// The gate only accepts 1 to 240 characters, so fail loudly instead of
// shipping a text the judge will never see.
if (entry.length < 1 || entry.length > 240) {
  throw new Error(
    `Entry is ${entry.length} characters, outside the 1–240 limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length} characters to entry.txt`);
