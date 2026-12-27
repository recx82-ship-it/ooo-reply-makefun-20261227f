import { writeFileSync } from "node:fs";

// One-sentence New Year's Day out-of-office reply: the auto-reply itself
// is last year's me covering one last shift, so go easy on him.
const line =
  "I'm out for New Year's Day, so this auto-reply is last year's me covering one last shift — go easy on him, he's had a year.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(outputDirectory + "/entry.txt", line);
