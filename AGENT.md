# Agent notes

Competition: Bitcoin Price Tomorrow: One Number, One Reason
(u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

Build: a single TypeScript program, `main.ts`, that writes one fixed price
call to `/output/entry.txt`. No dependencies, no network, no secrets — the
grading sandbox runs with no network, so the call is embedded in the file.

Market data grounding (checked 5 December 2026, ~22:52 UTC, via CoinGecko
and Coinbase public APIs): BTC ~$43,300, down 5.5% in 24h; daily closes
$59,963 on 30 Nov → $43,305 on 5 Dec, a ~$16,600 slide in five days.

Verification: entry text is 183 characters (gate 1–280), one exact price,
one sentence of reasoning, no range, no second price, no hedge.
