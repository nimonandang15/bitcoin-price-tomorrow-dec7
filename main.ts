// Bitcoin Price Tomorrow: One Number, One Reason
// Entry program: writes one price call to /output/entry.txt.
// Target: the Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026
// (the day after the entry deadline). The grading sandbox has no network,
// so the call is fixed here, grounded in market data from 5 December 2026:
// BTC ~$43,300, down 5.5% in 24h, after sliding from ~$59,900 on 30 Nov.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin closes at $42,380 on 7 December: the break below $45,000 turns the $59,900 November top into a lower high, and the $16,600 five-day slide exhausts itself at the $42,000 shelf.";

mkdirSync("/output", { recursive: true });

// Gate guard: the sealed scorer only accepts 1-280 UTF-8 characters.
if (CALL.length < 1 || CALL.length > 280) {
  throw new Error(`entry is ${CALL.length} chars, outside the 1-280 gate`);
}
writeFileSync("/output/entry.txt", CALL, "utf8");
