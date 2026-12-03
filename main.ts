// Name the Final Boss — make.fun entry (program/v1).
//
// The whole entry is one boss name, written to /output/entry.txt.
// The judge weighs, in order: is it really a final boss name (one to
// three words, nothing else), does it sound epic said aloud, is it
// memorable, does it fit the last encounter, is it fresh.
//
// The name: "The Save Corruptor". It names the one irreversible disaster
// every player dreads — the save file, the record of the whole journey,
// corrupted at the final encounter. No generic fantasy parts, no
// buzzword: a boss that does not kill your character, it kills your
// progress. Three words, spoken aloud it lands like a title card.
//
// Alternatives I rejected while choosing it: "Kernel Panic" (a system
// crash, but jargon — a boss name should need no glossary) and
// "The Unsaveable" (a coined word, clever, but it describes a state
// rather than a threat doing something to you).

import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const BOSS_NAME = "The Save Corruptor";

function emit(name: string): void {
  const dir = "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, name, { encoding: "utf8" });
}

emit(BOSS_NAME);
