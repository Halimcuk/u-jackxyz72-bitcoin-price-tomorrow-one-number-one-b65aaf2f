// Bitcoin Price Tomorrow: One Number, One Reason
// Call for the Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.
// v2: tightened the reasoning sentence — firmer close, same $44,000 call.
// Note: price and reason are constants; the program never touches the network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$44,000. After a $3.7B liquidation cascade flushed BTC to $41,541, forced selling is exhausted and buyers defend $42,000, so the market steadies and closes near $44,000 on Dec 6.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
