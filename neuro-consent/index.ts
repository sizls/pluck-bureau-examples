// Neuro Consent — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau neuro-consent demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createNeuroConsentSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/neuro-consent?file=index.ts

import { neuroConsentPlugin } from "@sizls/pluck-bureau-neuro-consent";

console.log("neuro-consent/example: Neuro Consent — running canonical demo...");
console.log("neuro-consent/example: tagline = " + neuroConsentPlugin.tagline);
console.log();

const exitCode = await neuroConsentPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("neuro-consent/example: dispatch exited with code", exitCode);
process.exit(exitCode);
