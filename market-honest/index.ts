// Market Honest — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau market-honest demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createMarketHonestSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/market-honest?file=index.ts

import { marketHonestPlugin } from "@sizls/pluck-bureau-market-honest";

console.log("market-honest/example: Market Honest — running canonical demo...");
console.log("market-honest/example: tagline = " + marketHonestPlugin.tagline);
console.log();

const exitCode = await marketHonestPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("market-honest/example: dispatch exited with code", exitCode);
process.exit(exitCode);
