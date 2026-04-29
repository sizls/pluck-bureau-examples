// Whistle — Pluck Bureau example.
//
// Whistle's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/whistle.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/whistle?file=index.ts

import { whistlePlugin } from "@sizls/pluck-bureau-whistle";

console.log("whistle/example: tagline = " + whistlePlugin.tagline);
console.log();
console.log("whistle/example: this program does not expose a single 'demo' subcommand.");
console.log("whistle/example: full plugin help (with all available actions) below.");
console.log("whistle/example: see docs.pluck.run/docs/bureau/whistle for end-to-end recipes.");
console.log("---");
console.log(whistlePlugin.help?.() ?? "(no help renderer)");

