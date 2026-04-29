// Hive — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau hive demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createHiveSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/hive?file=index.ts

import { hivePlugin } from "@sizls/pluck-bureau-hive";

console.log("hive/example: Hive — running canonical demo...");
console.log("hive/example: tagline = " + hivePlugin.tagline);
console.log();

const exitCode = await hivePlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("hive/example: dispatch exited with code", exitCode);
process.exit(exitCode);
