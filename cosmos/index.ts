// Cosmos — Pluck example.
//
// Mirrors the canonical `pluck cosmos demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createCosmosSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-examples/tree/main/cosmos?file=index.ts

import { cosmosPlugin } from "@sizls/pluck-cosmos";

console.log("cosmos/example: Cosmos — running canonical demo...");
console.log("cosmos/example: tagline = " + cosmosPlugin.tagline);
console.log();

const exitCode = await cosmosPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("cosmos/example: dispatch exited with code", exitCode);
process.exit(exitCode);
