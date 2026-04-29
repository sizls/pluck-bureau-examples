// Avap — Pluck Bureau example.
//
// Avap's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/avap.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/avap?file=index.ts

import { avapPlugin } from "@sizls/pluck-bureau-avap";

console.log("avap/example: tagline = " + avapPlugin.tagline);
console.log();
console.log("avap/example: this program does not expose a single 'demo' subcommand.");
console.log("avap/example: full plugin help (with all available actions) below.");
console.log("avap/example: see docs.pluck.run/docs/bureau/avap for end-to-end recipes.");
console.log("---");
console.log(avapPlugin.help?.() ?? "(no help renderer)");

