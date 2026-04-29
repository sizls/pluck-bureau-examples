// Counterfeit Kill — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau counterfeit-kill demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createCounterfeitKillSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/counterfeit-kill?file=index.ts

import { counterfeitKillPlugin } from "@sizls/pluck-bureau-counterfeit-kill";

console.log("counterfeit-kill/example: Counterfeit Kill — running canonical demo...");
console.log("counterfeit-kill/example: tagline = " + counterfeitKillPlugin.tagline);
console.log();

const exitCode = await counterfeitKillPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("counterfeit-kill/example: dispatch exited with code", exitCode);
process.exit(exitCode);
