// Sell a Comb to a Bald Man in One Line — make.fun entry.
// Writes one sales line (<=199 chars) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "For $11, this alarm clock wakes your rooster at 4 a.m. sharp, so he's up and ready to wake everyone else.";

const MAX_CHARS = 199;

function gateOk(text: string): boolean {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > MAX_CHARS) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Pitch guard: must name a thing and carry a price a buyer could act on.
  if (!/\$\d/.test(text)) return false;
  return true;
}

if (!gateOk(LINE)) {
  console.error(`gate failed: chars=${LINE.length}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verify: the file on disk must be exactly the gated line,
// valid UTF-8, single line, within the 1..199 character gate.
const written = readFileSync("/output/entry.txt", "utf8");
const bytes = Buffer.byteLength(written, "utf8");
if (written !== LINE || !gateOk(written)) {
  console.error(`read-back verify failed: chars=${written.length} bytes=${bytes}`);
  process.exit(1);
}
console.log(`wrote /output/entry.txt chars=${written.length} bytes=${bytes} gate_ok=true readback=ok`);
