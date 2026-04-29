// Election Day Watch — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau election-day-watch demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createElectionDayWatchSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/election-day-watch?file=index.ts

import { electionDayWatchPlugin } from "@sizls/pluck-bureau-election-day-watch";

console.log("election-day-watch/example: Election Day Watch — running canonical demo...");
console.log("election-day-watch/example: tagline = " + electionDayWatchPlugin.tagline);
console.log();

const exitCode = await electionDayWatchPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("election-day-watch/example: dispatch exited with code", exitCode);
process.exit(exitCode);
