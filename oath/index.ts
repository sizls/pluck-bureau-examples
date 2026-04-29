// Oath — Pluck Bureau example.
//
// Oath's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/oath.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/oath?file=index.ts

import { oathPlugin } from "@sizls/pluck-bureau-oath";

console.log("oath/example: tagline = " + oathPlugin.tagline);
console.log();
console.log("oath/example: this program does not expose a single 'demo' subcommand.");
console.log("oath/example: full plugin help (with all available actions) below.");
console.log("oath/example: see docs.pluck.run/docs/bureau/oath for end-to-end recipes.");
console.log("---");
console.log(oathPlugin.help?.() ?? "(no help renderer)");

