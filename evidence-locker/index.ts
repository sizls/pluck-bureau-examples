// Evidence Locker — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau evidence-locker demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createEvidenceLockerSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/evidence-locker?file=index.ts

import { evidenceLockerPlugin } from "@sizls/pluck-bureau-evidence-locker";

console.log("evidence-locker/example: Evidence Locker — running canonical demo...");
console.log("evidence-locker/example: tagline = " + evidenceLockerPlugin.tagline);
console.log();

const exitCode = await evidenceLockerPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("evidence-locker/example: dispatch exited with code", exitCode);
process.exit(exitCode);
