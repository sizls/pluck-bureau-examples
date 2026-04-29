// Coordinated — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau coordinated demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createCoordinatedSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/coordinated?file=index.ts

import { coordinatedPlugin } from "@sizls/pluck-bureau-coordinated";

console.log("coordinated/example: Coordinated — running canonical demo...");
console.log("coordinated/example: tagline = " + coordinatedPlugin.tagline);
console.log();

const exitCode = await coordinatedPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("coordinated/example: dispatch exited with code", exitCode);
process.exit(exitCode);
