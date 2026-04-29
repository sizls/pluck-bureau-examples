// Graviton Ghost — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau graviton-ghost demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createGravitonGhostSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/graviton-ghost?file=index.ts

import { gravitonGhostPlugin } from "@sizls/pluck-bureau-graviton-ghost";

console.log("graviton-ghost/example: Graviton Ghost — running canonical demo...");
console.log("graviton-ghost/example: tagline = " + gravitonGhostPlugin.tagline);
console.log();

const exitCode = await gravitonGhostPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("graviton-ghost/example: dispatch exited with code", exitCode);
process.exit(exitCode);
