// Icarus — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau icarus demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createIcarusSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/icarus?file=index.ts

import { icarusPlugin } from "@sizls/pluck-bureau-icarus";

console.log("icarus/example: Icarus — running canonical demo...");
console.log("icarus/example: tagline = " + icarusPlugin.tagline);
console.log();

const exitCode = await icarusPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("icarus/example: dispatch exited with code", exitCode);
process.exit(exitCode);
