// Policy Auction — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau policy-auction demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createPolicyAuctionSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/policy-auction?file=index.ts

import { policyAuctionPlugin } from "@sizls/pluck-bureau-policy-auction";

console.log("policy-auction/example: Policy Auction — running canonical demo...");
console.log("policy-auction/example: tagline = " + policyAuctionPlugin.tagline);
console.log();

const exitCode = await policyAuctionPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("policy-auction/example: dispatch exited with code", exitCode);
process.exit(exitCode);
