// Raven — Pluck example.
//
// Raven's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/programs/raven.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-examples/tree/main/raven?file=index.ts

import { ravenPlugin } from "@sizls/pluck-raven";

console.log("raven/example: tagline = " + ravenPlugin.tagline);
console.log();
console.log("raven/example: this program does not expose a single 'demo' subcommand.");
console.log("raven/example: full plugin help (with all available actions) below.");
console.log("raven/example: see docs.pluck.run/docs/programs/raven for end-to-end recipes.");
console.log("---");
console.log(ravenPlugin.help?.() ?? "(no help renderer)");

