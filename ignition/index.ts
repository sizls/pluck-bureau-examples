// Ignition — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau ignition demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createIgnitionSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/ignition?file=index.ts

import { ignitionPlugin } from "@sizls/pluck-bureau-ignition";

console.log("ignition/example: Ignition — running canonical demo...");
console.log("ignition/example: tagline = " + ignitionPlugin.tagline);
console.log();

const exitCode = await ignitionPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("ignition/example: dispatch exited with code", exitCode);
process.exit(exitCode);
