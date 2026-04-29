// Rotate — Pluck Bureau example.
//
// Rotate's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/rotate.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/rotate?file=index.ts

import { rotatePlugin } from "@sizls/pluck-bureau-rotate";

console.log("rotate/example: tagline = " + rotatePlugin.tagline);
console.log();
console.log("rotate/example: this program does not expose a single 'demo' subcommand.");
console.log("rotate/example: full plugin help (with all available actions) below.");
console.log("rotate/example: see docs.pluck.run/docs/bureau/rotate for end-to-end recipes.");
console.log("---");
console.log(rotatePlugin.help?.() ?? "(no help renderer)");

