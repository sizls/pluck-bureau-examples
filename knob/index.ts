// Knob — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau knob demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createKnobSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/knob?file=index.ts

import { knobPlugin } from "@sizls/pluck-bureau-knob";

console.log("knob/example: Knob — running canonical demo...");
console.log("knob/example: tagline = " + knobPlugin.tagline);
console.log();

const exitCode = await knobPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("knob/example: dispatch exited with code", exitCode);
process.exit(exitCode);
