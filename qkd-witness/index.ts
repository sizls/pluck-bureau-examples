// QKD Witness — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau qkd-witness demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createQkdWitnessSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/qkd-witness?file=index.ts

import { qkdWitnessPlugin } from "@sizls/pluck-bureau-qkd-witness";

console.log("qkd-witness/example: QKD Witness — running canonical demo...");
console.log("qkd-witness/example: tagline = " + qkdWitnessPlugin.tagline);
console.log();

const exitCode = await qkdWitnessPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("qkd-witness/example: dispatch exited with code", exitCode);
process.exit(exitCode);
