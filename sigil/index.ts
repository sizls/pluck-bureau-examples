// Sigil — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau sigil demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createSigilSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/sigil?file=index.ts

import { sigilPlugin } from "@sizls/pluck-bureau-sigil";

console.log("sigil/example: Sigil — running canonical demo...");
console.log("sigil/example: tagline = " + sigilPlugin.tagline);
console.log();

const exitCode = await sigilPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("sigil/example: dispatch exited with code", exitCode);
process.exit(exitCode);
