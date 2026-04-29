// Meridian — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau meridian demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createMeridianSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/meridian?file=index.ts

import { meridianPlugin } from "@sizls/pluck-bureau-meridian";

console.log("meridian/example: Meridian — running canonical demo...");
console.log("meridian/example: tagline = " + meridianPlugin.tagline);
console.log();

const exitCode = await meridianPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("meridian/example: dispatch exited with code", exitCode);
process.exit(exitCode);
