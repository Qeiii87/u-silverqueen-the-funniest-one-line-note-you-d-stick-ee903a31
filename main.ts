// The Mirror Said It First
// A one-line note to stick on a bathroom mirror: the mirror gets the
// compliment in first, and the coffee-maker still takes some credit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The grader runs this file from cwd /, never from the repository root,
// so nothing here is resolved relative to the working directory. The
// entry's own location is derived from import.meta.url instead.
const here = fileURLToPath(new URL(".", import.meta.url));
void here;

const note =
  "The mirror wanted to tell you first: you look great. I made coffee so I'd still get some credit.";

// The gate takes one line of 1 to 140 characters; fail loudly rather
// than write an entry that would never reach the judge.
if (note.length < 1 || note.length > 140 || note.includes("\n")) {
  throw new Error(`note must be one line of 1-140 chars, got ${note.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), note, "utf8");
console.log(note);
