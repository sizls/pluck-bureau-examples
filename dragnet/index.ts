// Dragnet — Pluck Bureau example.
//
// Dragnet's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/dragnet.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/dragnet?file=index.ts

import { dragnetPlugin } from "@sizls/pluck-bureau-dragnet";

console.log("dragnet/example: tagline = " + dragnetPlugin.tagline);
console.log();
console.log("dragnet/example: this program does not expose a single 'demo' subcommand.");
console.log("dragnet/example: full plugin help (with all available actions) below.");
console.log("dragnet/example: see docs.pluck.run/docs/bureau/dragnet for end-to-end recipes.");
console.log("---");
console.log(dragnetPlugin.help?.() ?? "(no help renderer)");

