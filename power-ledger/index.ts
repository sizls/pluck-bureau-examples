// Power Ledger — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau power-ledger demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createPowerLedgerSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/power-ledger?file=index.ts

import { powerLedgerPlugin } from "@sizls/pluck-bureau-power-ledger";

console.log("power-ledger/example: Power Ledger — running canonical demo...");
console.log("power-ledger/example: tagline = " + powerLedgerPlugin.tagline);
console.log();

const exitCode = await powerLedgerPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("power-ledger/example: dispatch exited with code", exitCode);
process.exit(exitCode);
