// BTC Tomorrow: Sharpest Price Call Wins — revision 2
// One committed call for 9 December 2026: direction, exact target,
// single timed catalyst with its mechanism, exact invalidation.
//
// Fresh anchor (Finnhub, Binance BTC/USDT, 2026-12-08 11:56:34 UTC):
// spot 47,837.87, session high 48,266.67, session low 46,066.66.
// Price held above the $47,235 midpoint of the 4 December leg all
// session while shorts still pay negative funding into a 95.6%-priced
// 25bp hike — the covering flow is the mechanism that moves price.
//
// Arithmetic, all from verified levels:
//   4 Dec leg 53,638 -> 40,833 (range 12,805)
//     50%   = 47,235.50 -> $47,235 (midpoint held on 8 December)
//     61.8% = 48,746.49 -> $48,746 ($21 under the 7 Dec high 48,767)
//   Full crash 59,565 -> 40,833: 50% = 50,199 exactly (target)
//   Invalidation: 8 December session low 46,066.66 -> $46,067

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CRASH_HIGH = 59565;
const CRASH_LOW = 40833;
const LEG_HIGH = 53638;
const LEG_LOW = 40833;
const HIGH_7_DEC = 48767;
const LOW_8_DEC = 46067;

function legRetracement(fraction: number): number {
  return LEG_LOW + fraction * (LEG_HIGH - LEG_LOW);
}

function dollars(value: number): string {
  return "$" + Math.floor(value).toLocaleString("en-US");
}

const TARGET = Math.floor((CRASH_HIGH + CRASH_LOW) / 2);
const MIDPOINT = Math.floor(legRetracement(0.5));
const LEVEL_618 = Math.floor(legRetracement(0.618));

const ENTRY =
  `BTC closes 9 December at ${dollars(TARGET)}: spot held ${dollars(MIDPOINT)} ` +
  `through 8 December while shorts still pay negative funding into a 95.6%-priced ` +
  `25bp hike, so the 19:00 UTC print leaves covering shorts no event to hide ` +
  `behind and their buyback through ${dollars(HIGH_7_DEC)} carries BTC to the ` +
  `50% retracement of the ${dollars(CRASH_HIGH)}-to-${dollars(CRASH_LOW)} crash. ` +
  `Dead on an hourly close below ${dollars(LOW_8_DEC)}, the 8 December low.`;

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
  if (TARGET !== 50199 || MIDPOINT !== 47235 || LEVEL_618 !== 48746) {
    console.error(`arithmetic drift: target ${TARGET}, midpoint ${MIDPOINT}, 61.8% ${LEVEL_618}`);
    process.exit(1);
  }
  if (!ENTRY.includes("Dead on an hourly close below")) {
    console.error("entry is missing its exact invalidation condition");
    process.exit(1);
  }
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
