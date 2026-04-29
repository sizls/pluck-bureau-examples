// Turbine — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau turbine demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createTurbineSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/turbine?file=index.ts

import { turbinePlugin } from "@sizls/pluck-bureau-turbine";

console.log("turbine/example: Turbine — running canonical demo...");
console.log("turbine/example: tagline = " + turbinePlugin.tagline);
console.log();

const exitCode = await turbinePlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("turbine/example: dispatch exited with code", exitCode);
process.exit(exitCode);
