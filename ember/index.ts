// Ember — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau ember demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createEmberSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/ember?file=index.ts

import { emberPlugin } from "@sizls/pluck-bureau-ember";

console.log("ember/example: Ember — running canonical demo...");
console.log("ember/example: tagline = " + emberPlugin.tagline);
console.log();

const exitCode = await emberPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("ember/example: dispatch exited with code", exitCode);
process.exit(exitCode);
