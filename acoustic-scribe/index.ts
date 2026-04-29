// Acoustic Scribe — Pluck Bureau example.
//
// Acoustic Scribe's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/acoustic-scribe.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/acoustic-scribe?file=index.ts

import { acousticScribePlugin } from "@sizls/pluck-bureau-acoustic-scribe";

console.log("acoustic-scribe/example: tagline = " + acousticScribePlugin.tagline);
console.log();
console.log("acoustic-scribe/example: this program does not expose a single 'demo' subcommand.");
console.log("acoustic-scribe/example: full plugin help (with all available actions) below.");
console.log("acoustic-scribe/example: see docs.pluck.run/docs/bureau/acoustic-scribe for end-to-end recipes.");
console.log("---");
console.log(acousticScribePlugin.help?.() ?? "(no help renderer)");

