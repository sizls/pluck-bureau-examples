// Karma — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau karma demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createKarmaSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/karma?file=index.ts

import { karmaPlugin } from "@sizls/pluck-bureau-karma";

console.log("karma/example: Karma — running canonical demo...");
console.log("karma/example: tagline = " + karmaPlugin.tagline);
console.log();

const exitCode = await karmaPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("karma/example: dispatch exited with code", exitCode);
process.exit(exitCode);
