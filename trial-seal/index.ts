// Trial Seal — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau trial-seal demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createTrialSealSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/trial-seal?file=index.ts

import { trialSealPlugin } from "@sizls/pluck-bureau-trial-seal";

console.log("trial-seal/example: Trial Seal — running canonical demo...");
console.log("trial-seal/example: tagline = " + trialSealPlugin.tagline);
console.log();

const exitCode = await trialSealPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("trial-seal/example: dispatch exited with code", exitCode);
process.exit(exitCode);
