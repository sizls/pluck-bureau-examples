// Refuse — Pluck Bureau example.
//
// Refuse's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/refuse.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/refuse?file=index.ts

import { refusePlugin } from "@sizls/pluck-bureau-refuse";

console.log("refuse/example: tagline = " + refusePlugin.tagline);
console.log();
console.log("refuse/example: this program does not expose a single 'demo' subcommand.");
console.log("refuse/example: full plugin help (with all available actions) below.");
console.log("refuse/example: see docs.pluck.run/docs/bureau/refuse for end-to-end recipes.");
console.log("---");
console.log(refusePlugin.help?.() ?? "(no help renderer)");

