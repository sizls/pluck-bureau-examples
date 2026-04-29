// Citizen Ledger — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau citizen-ledger demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createCitizenLedgerSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/citizen-ledger?file=index.ts

import { citizenLedgerPlugin } from "@sizls/pluck-bureau-citizen-ledger";

console.log("citizen-ledger/example: Citizen Ledger — running canonical demo...");
console.log("citizen-ledger/example: tagline = " + citizenLedgerPlugin.tagline);
console.log();

const exitCode = await citizenLedgerPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("citizen-ledger/example: dispatch exited with code", exitCode);
process.exit(exitCode);
