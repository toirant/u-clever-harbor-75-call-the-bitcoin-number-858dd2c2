// Call the Bitcoin number — make.fun entry
// u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
//
// The program writes one Bitcoin price call to /output/entry.txt:
// a definite price for 00:00 UTC on 8 December 2026 plus one sentence
// of reasoning. The call was grounded in the live market on 6 Dec 2026:
// BTC was trading near $43,747 (Binance BTC/USDT, ~02:55 UTC) after a
// brutal cascade — $59,640 high on 3 Dec down to a $40,833 low on 5 Dec,
// a -27% week, with the Fear & Greed Index at 8 (Extreme Fear) and
// Standard Chartered cutting its year-end forecast to $60,000.
// The call below is a relief-bounce thesis: the capitulation low holds,
// dip buyers defend $41,000, and short-covering lifts price back
// toward — and just past — the 5 Dec intraday high of $45,938.
// Being right is never scored; the number + reason pair is the entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry text: one definite price, one sentence of reasoning.
const ENTRY =
  "Bitcoin will trade at $46,800 at 00:00 UTC on 8 December 2026. " +
  "After the $59,640-to-$40,833 cascade exhausted sellers, dip buyers defend $41,000 and short-covering lifts price back past the 5 December intraday high of $45,938.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only whitespace.
const MAX_CHARS = 280;

// The call must name the target moment and a definite dollar price,
// and carry exactly one sentence of reasoning after the call sentence.
const TARGET_MOMENT = "00:00 UTC on 8 December 2026";
const PRICE_RE = /\$\d[\d,]*(\.\d+)?/;

function validateEntry(text: string): void {
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!text.includes(TARGET_MOMENT)) {
    throw new Error(`entry must name the target moment: ${TARGET_MOMENT}`);
  }
  if (!PRICE_RE.test(text)) {
    throw new Error("entry must state a definite Bitcoin price number");
  }
  // One call sentence + one reasoning sentence: exactly two sentences.
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length !== 2) {
    throw new Error(
      `entry must be a call plus one reasoning sentence, got ${sentences.length} sentences`,
    );
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
