// Tripwire — Pluck Bureau example.
//
// Tripwire's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/tripwire.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/tripwire?file=index.ts

import { tripwirePlugin } from "@sizls/pluck-bureau-tripwire";

console.log("tripwire/example: tagline = " + tripwirePlugin.tagline);
console.log();
console.log("tripwire/example: this program does not expose a single 'demo' subcommand.");
console.log("tripwire/example: full plugin help (with all available actions) below.");
console.log("tripwire/example: see docs.pluck.run/docs/bureau/tripwire for end-to-end recipes.");
console.log("---");
console.log(tripwirePlugin.help?.() ?? "(no help renderer)");

