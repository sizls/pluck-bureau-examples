// Stingray — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau stingray demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createStingraySystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/stingray?file=index.ts

import { stingrayPlugin } from "@sizls/pluck-bureau-stingray";

console.log("stingray/example: Stingray — running canonical demo...");
console.log("stingray/example: tagline = " + stingrayPlugin.tagline);
console.log();

const exitCode = await stingrayPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("stingray/example: dispatch exited with code", exitCode);
process.exit(exitCode);
