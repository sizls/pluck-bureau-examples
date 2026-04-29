// Embodied Ledger — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau embodied-ledger demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createEmbodiedLedgerSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/embodied-ledger?file=index.ts

import { embodiedLedgerPlugin } from "@sizls/pluck-bureau-embodied-ledger";

console.log("embodied-ledger/example: Embodied Ledger — running canonical demo...");
console.log("embodied-ledger/example: tagline = " + embodiedLedgerPlugin.tagline);
console.log();

const exitCode = await embodiedLedgerPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("embodied-ledger/example: dispatch exited with code", exitCode);
process.exit(exitCode);
