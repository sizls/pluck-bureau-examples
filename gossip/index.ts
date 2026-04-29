// Gossip — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau gossip demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createGossipSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/gossip?file=index.ts

import { gossipPlugin } from "@sizls/pluck-bureau-gossip";

console.log("gossip/example: Gossip — running canonical demo...");
console.log("gossip/example: tagline = " + gossipPlugin.tagline);
console.log();

const exitCode = await gossipPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("gossip/example: dispatch exited with code", exitCode);
process.exit(exitCode);
