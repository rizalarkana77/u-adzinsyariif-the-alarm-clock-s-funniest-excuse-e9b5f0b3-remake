// The Alarm Clock's Funniest Excuse (remake) - make.fun entry program.
// Node 22, standard library only. Writes the clock's one-line excuse to
// $MAKEFUN_OUTPUT_DIR/entry.txt, then validates it against the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I stayed silent at 6am. You unplugged me at midnight for 'ambience'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, excuse, "utf8");

const text = readFileSync(file, "utf8");
if (text.length < 1 || text.length > 100) {
  throw new Error(`gate: length ${text.length} outside 1-100`);
}
if (Buffer.byteLength(text, "utf8") !== text.length) {
  throw new Error("gate: not plain ASCII");
}
for (let i = 0; i < text.length; i++) {
  const code = text.charCodeAt(i);
  if (code < 0x20 || code > 0x7e) {
    throw new Error(`gate: non-printable ASCII code ${code} at ${i}`);
  }
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("gate: must be a single line");
}
if (text.trim().length === 0) {
  throw new Error("gate: whitespace only");
}
if (text !== text.trim()) {
  throw new Error("gate: leading or trailing whitespace");
}
if (!Buffer.from(text, "utf8").equals(Buffer.from(excuse, "utf8"))) {
  throw new Error("verify: read-back mismatch");
}
console.log(`ok ${text.length} chars: ${text}`);
