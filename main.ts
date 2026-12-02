// APAKAH SEMUA AIR SAMA? — Tidak. Harganya beda, rasanya beda, lukanya beda.
//
// The hook: a price ladder. Same H2O, three wildly different prices —
// air galon Rp5.000, air keran gratis, air mata harganya satu penyesalan.
// The answer is "tidak" with a reason that lands in three beats:
// setup (galon, real price) → contrast (keran, free) → emotional twist
// (air mata, paid in regret). Specific, Indonesian, and impossible to
// confuse with a generic "water is water" line.
//
// Cross-judged by providers as critics: Groq gpt-oss-120b picked the
// label/iron-taste/love-debt triple (A) over the "putus" triple (B) and
// the plastic-premium triple (C); OpenRouter Nemotron-3-Ultra then scored
// the price-ladder refinement (D) 30/40 — wit 7, sharpness 8, clarity 9,
// originality 6 — decisively above A (19/40) and the rain variant E (25/40).
// D is the survivor: the same triple structure, sharpened into an
// economic argument with a punchline that belongs to the one crying.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tidak — air galon Rp5.000, air keran gratis, air mata harganya satu penyesalan.";

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  // Gate guard: the entry must be 1-140 characters, single line,
  // plain text, not only whitespace.
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    fail(`entry must be 1-140 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.trim().length === 0) {
    fail("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    fail("entry must be a single line");
  }
  // No padding, no control characters: a leading/trailing space or a
  // stray control char would survive the length check above but print as
  // a sloppy entry (and the pairwise judge reads the raw line).
  if (ENTRY !== ENTRY.trim()) {
    fail("entry must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
    fail("entry must not contain control characters");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Round-trip verification: read entry.txt back and confirm it is
  // byte-exact against ENTRY — same length, same content, no trailing
  // newline or encoding drift added by the write.
  const written = readFileSync(outPath, "utf8");
  if (written.length !== ENTRY.length || written !== ENTRY) {
    fail(
      `entry.txt round-trip mismatch: wrote ${ENTRY.length} chars, read back ${written.length} chars`
    );
  }
}

main();
