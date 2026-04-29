// Cherenkov Witness — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau cherenkov-witness demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createCherenkovWitnessSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/cherenkov-witness?file=index.ts

import { cherenkovWitnessPlugin } from "@sizls/pluck-bureau-cherenkov-witness";

console.log("cherenkov-witness/example: Cherenkov Witness — running canonical demo...");
console.log("cherenkov-witness/example: tagline = " + cherenkovWitnessPlugin.tagline);
console.log();

const exitCode = await cherenkovWitnessPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("cherenkov-witness/example: dispatch exited with code", exitCode);
process.exit(exitCode);
