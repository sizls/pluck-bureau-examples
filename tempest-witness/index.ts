// Tempest Witness — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau tempest-witness demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createTempestWitnessSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/tempest-witness?file=index.ts

import { tempestWitnessPlugin } from "@sizls/pluck-bureau-tempest-witness";

console.log("tempest-witness/example: Tempest Witness — running canonical demo...");
console.log("tempest-witness/example: tagline = " + tempestWitnessPlugin.tagline);
console.log();

const exitCode = await tempestWitnessPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("tempest-witness/example: dispatch exited with code", exitCode);
process.exit(exitCode);
