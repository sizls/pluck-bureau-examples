// Magneto Air — Pluck example.
//
// Mirrors the canonical `pluck magneto-air demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createMagnetoAirSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-examples/tree/main/magneto-air?file=index.ts

import { magnetoAirPlugin } from "@sizls/pluck-magneto-air";

console.log("magneto-air/example: Magneto Air — running canonical demo...");
console.log("magneto-air/example: tagline = " + magnetoAirPlugin.tagline);
console.log();

const exitCode = await magnetoAirPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("magneto-air/example: dispatch exited with code", exitCode);
process.exit(exitCode);
