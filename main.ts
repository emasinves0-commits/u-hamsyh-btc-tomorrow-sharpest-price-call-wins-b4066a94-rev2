// BTC Tomorrow: Sharpest Price Call Wins — revision 2
// One committed call for 9 December 2026: direction, exact target,
// single timed catalyst with its mechanism, exact invalidation.
//
// Fresh anchors (8 December 2026):
//   Spot: Finnhub Binance BTC/USDT 11:56:34 UTC — 47,837.87,
//     session high 48,266.67, session low 46,066.66.
//   Options: Deribit 9 December 08:00 UTC expiry max pain $45,500
//     (read 11:00-12:15 UTC, multiple Deribit trackers), put wall
//     $45,000; all-exchange Dec 9 expiry notional $261.68M.
//   FOMC 19:00 UTC 9 December: 25bp hike 95.6% priced.
// Mechanism: dealers hedging short puts sell spot into dips,
// dragging price through stops under the session low to the pin.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_PAIN = 45500;
const PUT_WALL = 45000;
const LOW_8_DEC = 46067;
const HIGH_7_DEC = 48767;
const EXPIRY_NOTIONAL_M = 262;

function dollars(value: number): string {
  return "$" + Math.floor(value).toLocaleString("en-US");
}

const ENTRY =
  `BTC closes 9 December at ${dollars(MAX_PAIN)}: Deribit options expiring at 08:00 UTC on ` +
  `9 December pin to a ${dollars(MAX_PAIN)} max pain above a ${dollars(PUT_WALL)} put wall, and dealer ` +
  `hedging into that expiry drags spot through stops under the ${dollars(LOW_8_DEC)} session ` +
  `low while the 95.6%-priced 19:00 UTC hike gives dip buyers no relief to bid ` +
  `against the pin. Dead on an hourly close above ${dollars(HIGH_7_DEC)}.`;

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 400) {
    console.error(`entry length ${ENTRY.length} outside the 1-400 character gate`);
    process.exit(1);
  }
  if (!ENTRY.includes("Dead on an hourly close above")) {
    console.error("entry is missing its exact invalidation condition");
    process.exit(1);
  }
  if (MAX_PAIN - PUT_WALL !== 500 || HIGH_7_DEC - LOW_8_DEC !== 2700) {
    console.error("level arithmetic drifted");
    process.exit(1);
  }
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
