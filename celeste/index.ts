// Celeste — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau celeste demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createCelesteSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/celeste?file=index.ts

import { celestePlugin } from "@sizls/pluck-bureau-celeste";

console.log("celeste/example: Celeste — running canonical demo...");
console.log("celeste/example: tagline = " + celestePlugin.tagline);
console.log();

const exitCode = await celestePlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("celeste/example: dispatch exited with code", exitCode);
process.exit(exitCode);
