// Press Pipe — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau press-pipe demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createPressPipeSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/press-pipe?file=index.ts

import { pressPipePlugin } from "@sizls/pluck-bureau-press-pipe";

console.log("press-pipe/example: Press Pipe — running canonical demo...");
console.log("press-pipe/example: tagline = " + pressPipePlugin.tagline);
console.log();

const exitCode = await pressPipePlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("press-pipe/example: dispatch exited with code", exitCode);
process.exit(exitCode);
