// Nuclei — Pluck Bureau example.
//
// Nuclei's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/nuclei.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/nuclei?file=index.ts

import { nucleiPlugin } from "@sizls/pluck-bureau-nuclei";

console.log("nuclei/example: tagline = " + nucleiPlugin.tagline);
console.log();
console.log("nuclei/example: this program does not expose a single 'demo' subcommand.");
console.log("nuclei/example: full plugin help (with all available actions) below.");
console.log("nuclei/example: see docs.pluck.run/docs/bureau/nuclei for end-to-end recipes.");
console.log("---");
console.log(nucleiPlugin.help?.() ?? "(no help renderer)");

