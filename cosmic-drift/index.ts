// Cosmic Drift — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau cosmic-drift demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createCosmicDriftSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/cosmic-drift?file=index.ts

import { cosmicDriftPlugin } from "@sizls/pluck-bureau-cosmic-drift";

console.log("cosmic-drift/example: Cosmic Drift — running canonical demo...");
console.log("cosmic-drift/example: tagline = " + cosmicDriftPlugin.tagline);
console.log();

const exitCode = await cosmicDriftPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("cosmic-drift/example: dispatch exited with code", exitCode);
process.exit(exitCode);
