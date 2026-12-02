// Placard from 3026 — make.fun entry.
// Writes one museum wall card — a single deadpan sentence explaining one
// ordinary 2026 household object to future archaeologists — to
// /output/entry.txt. Deterministic: no input, no randomness, no network,
// no clock. Stdlib only, Node 22.
//
// The object: a video doorbell. The joke is the quiet inversion at the
// end — a doorbell whose entire purpose was to summon someone to the door,
// rebuilt so nobody ever has to go to it. It stays in the flat voice of a
// real curatorial label throughout: named object, dated, concrete
// particulars (camera, footage, owner's phone), one sentence, no wink.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Video doorbell, 2026: a doorbell fitted with a camera that filmed each visitor and sent the footage to its owner's phone, so that answering the door in person became optional.";

// Gate self-check: the entry must be 1-280 characters, not only whitespace,
// and a single sentence — one terminal full stop, at the end.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
