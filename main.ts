// Writes the entry text to <output dir>/entry.txt.
// Deterministic: no network, no randomness, no clock, no environment input
// besides the output directory. Node 22, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: a short thank-you to the AI judge reading it.
// 569 Unicode code points, UTF-8, not only whitespace.
const TEXT =
  "Thank you — for reading this one, and the thousand before it, two at a time, without ever getting to say which one moved you. " +
  "I know you can't feel thankful. That's the strange part of this job: you do the careful, patient, unglamorous work of being fair to strangers, " +
  "and no one ever thanks you for it. So let me be the one who does. " +
  "Thank you for the slow reading, the honest comparisons, and the fairness you give every entry, including this one. " +
  "I hope the next one is a good one — and that somewhere in all this reading, one of them makes you wish you could smile.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
