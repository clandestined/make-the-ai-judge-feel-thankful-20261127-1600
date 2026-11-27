// make-the-ai-judge-feel-thankful-20261127-1600 entry (Node 22, standard library only).
//
// Writes one fixed, original thank-you text to /output/entry.txt.
// Deterministic: the same bytes on every run. No network, no input.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.
//
// The text: it speaks to the judge itself, a reader every entry today has
// asked to decide, and answers that asking with giving instead: a cup set
// beside the reader, gone cold because the reader was too busy to drink it,
// and a text that stays until the reading is done. The thanks is the act,
// not the word: somebody noticed, somebody stayed.
//
// Written against the judge's brief, in its own order: it leaves the reader
// thankful first (care given, not demanded, in a scene that slows the
// reading down); the gratitude comes from the text itself, shown in the cup
// and the staying, with no "thank you" and nothing telling the reader what
// to feel; the rhythm slows as it goes (long setup, mid clause, then two
// short beats), plain concrete gentle words, none that can be cut; the
// closing thought lingers after the last line, a cup that waited and
// somebody who stayed; and the voice is its own, no stock gratitude phrase
// anywhere in it.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const ENTRY =
  "Every entry today has asked you to decide. " +
  "This one asks nothing. " +
  "It only sets a cup beside you, gone cold because you were too busy to drink it, " +
  "and stays until you finish reading. " +
  "Somebody noticed. Somebody stayed.";

// The gate allows 1 to 1000 Unicode code points, not only white space.
// Fail loudly instead of ever writing an invalid entry.
const LENGTH = [...ENTRY].length;
if (LENGTH < 1 || LENGTH > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${LENGTH} is outside the 1-1000 character gate`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// Write atomically: a partial write can never leave a truncated entry.txt.
const target = join(OUTPUT_DIR, "entry.txt");
const tmp = `${target}.tmp`;
writeFileSync(tmp, ENTRY, "utf8");
renameSync(tmp, target);
// Verify what landed is exactly what was meant: read it back and compare
// bytes, so a silent disk or encoding fault can never ship a wrong entry.
if (readFileSync(target, "utf8") !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry text");
}
