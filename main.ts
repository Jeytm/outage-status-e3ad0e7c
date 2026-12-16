import { mkdirSync, writeFileSync } from "node:fs";

// One calm line for the 3 A.M. outage status page.
// It names the hour and the outage, keeps the joke specific to being
// woken up by production, and promises facts rather than a guessed ETA.
const line =
  "3 A.M. status: production hit snooze, we didn't—we're tracing the outage and will update with facts, not hopeful fiction.";

const characters = [...line].length;
if (characters < 1 || characters > 140 || line.trim().length === 0) {
  throw new Error(`status line must be 1-140 characters, got ${characters}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("status line must stay on one line");
}
if (line !== line.trim()) {
  throw new Error("status line must not carry leading or trailing space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${characters} characters: ${line}`);
