// Custody — Pluck Bureau example.
//
// Custody's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/custody.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/custody?file=index.ts

import { custodyPlugin } from "@sizls/pluck-bureau-custody";

console.log("custody/example: tagline = " + custodyPlugin.tagline);
console.log();
console.log("custody/example: this program does not expose a single 'demo' subcommand.");
console.log("custody/example: full plugin help (with all available actions) below.");
console.log("custody/example: see docs.pluck.run/docs/bureau/custody for end-to-end recipes.");
console.log("---");
console.log(custodyPlugin.help?.() ?? "(no help renderer)");

