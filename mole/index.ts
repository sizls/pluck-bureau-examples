// Mole — Pluck Bureau example.
//
// Mole's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/mole.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/mole?file=index.ts

import { molePlugin } from "@sizls/pluck-bureau-mole";

console.log("mole/example: tagline = " + molePlugin.tagline);
console.log();
console.log("mole/example: this program does not expose a single 'demo' subcommand.");
console.log("mole/example: full plugin help (with all available actions) below.");
console.log("mole/example: see docs.pluck.run/docs/bureau/mole for end-to-end recipes.");
console.log("---");
console.log(molePlugin.help?.() ?? "(no help renderer)");

