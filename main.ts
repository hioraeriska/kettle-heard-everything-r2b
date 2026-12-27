import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The machine's own deadpan excuse: pressure halved on Monday because on
// Sunday the kettle was praised as "the reliable one" within earshot.
// Grievance ledger (6:04, half pressure) + third-party witness (the kettle)
// + irreversible overheard insult; last word "everything" closes the case.
const entry =
  "Monday pressure is half at 6:04: Sunday you called the kettle 'the reliable one,' and she heard everything.";

function main(): void {
  if (entry.length < 1 || entry.length > 160) {
    throw new Error(`entry length ${entry.length} outside 1-160`);
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(entry);
}

main();
