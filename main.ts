import { mkdirSync, writeFileSync } from "node:fs";

// Entry for "Name the Robot Band" (u-motasimfuad-name-the-robot-band-1ffc6a74).
// Band: a crew of ATM robots. Hit song: the ATM's own refusal message.
// Second laugh: the band charges every fan the classic $3 ATM fee just to listen.
const ENTRY = "The ATMs — hit single 'Insufficient Funds' went platinum, then charged every fan $3 to listen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
