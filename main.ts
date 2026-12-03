// Remake entry for The Alarm Clock's Funniest Excuse on make.fun.
// Plain Node 22, no packages. Produces entry.txt holding a single
// sentence in the clock's voice, then proves the file obeys the gate:
// 1-100 printable ASCII characters, one line, no stray whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function assertGate(value: string): void {
  if (value.length === 0 || value.length > 100) {
    throw new Error(`entry must hold 1-100 characters, got ${value.length}`);
  }
  if (!/^[\x20-\x7e]+$/.test(value)) {
    throw new Error("entry must be printable ASCII on one line");
  }
  if (value.trim() !== value) {
    throw new Error("entry must not start or end with whitespace");
  }
}

const sentence =
  "Sorry I stayed silent at 6am. You unplugged me at midnight for 'ambience'.";

assertGate(sentence);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(folder, { recursive: true });
const destination = join(folder, "entry.txt");
writeFileSync(destination, sentence, "utf8");

const roundTrip = readFileSync(destination, "utf8");
assertGate(roundTrip);
if (roundTrip !== sentence) {
  throw new Error("entry.txt does not match the sentence byte for byte");
}
const byteCount = Buffer.byteLength(roundTrip, "utf8");
console.log(`entry.txt written: ${roundTrip.length} characters, ${byteCount} bytes`);
console.log(roundTrip);
