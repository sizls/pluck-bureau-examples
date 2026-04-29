// Thermal Afterglow — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau thermal-afterglow demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createThermalAfterglowSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/thermal-afterglow?file=index.ts

import { thermalAfterglowPlugin } from "@sizls/pluck-bureau-thermal-afterglow";

console.log("thermal-afterglow/example: Thermal Afterglow — running canonical demo...");
console.log("thermal-afterglow/example: tagline = " + thermalAfterglowPlugin.tagline);
console.log();

const exitCode = await thermalAfterglowPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("thermal-afterglow/example: dispatch exited with code", exitCode);
process.exit(exitCode);
