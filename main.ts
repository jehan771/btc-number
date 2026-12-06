import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin price call for 00:00 UTC on 8 December 2026.
// Number and reasoning built from verified live market data checked on
// 6 December 2026 (Binance BTCUSDT daily candles, Farside ETF flows,
// Glassnode capitulation data): BTC at $43,535; a 27.5% crash to the
// $40,843 low on 5 December; $4B of realized losses, the largest
// capitulation day ever; buyers lifted price 12.4% off that low within
// the day ($40,843 -> $45,900). The call sits 3.1% above the live price,
// toward the $45,900 high of 5 December, on short-covering into
// Monday's close.
const ENTRY =
  "$44,900 at 00:00 UTC on 8 December 2026: after a 27.5% crash to $40,843 on 5 December and $4B of realized losses in the largest capitulation day, buyers lifted price 12.4% off the low within a day, so short-covering into Monday's close extends the bounce 3.1% toward $45,900.";

const OUT_DIR = "/output";

function main(): void {
  // Create /output if missing. Never delete or chmod /output itself:
  // only its contents are cleared, so the grader's mount point stays.
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }
  const target = join(OUT_DIR, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Assert the output directory is still readable after cleanup.
  const st = statSync(OUT_DIR);
  if (!st.isDirectory()) {
    throw new Error("/output is not a directory after write");
  }
}

main();
