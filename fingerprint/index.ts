// Fingerprint — Pluck Bureau example.
//
// Fingerprint's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/fingerprint.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/fingerprint?file=index.ts

import { fingerprintPlugin } from "@sizls/pluck-bureau-fingerprint";

console.log("fingerprint/example: tagline = " + fingerprintPlugin.tagline);
console.log();
console.log("fingerprint/example: this program does not expose a single 'demo' subcommand.");
console.log("fingerprint/example: full plugin help (with all available actions) below.");
console.log("fingerprint/example: see docs.pluck.run/docs/bureau/fingerprint for end-to-end recipes.");
console.log("---");
console.log(fingerprintPlugin.help?.() ?? "(no help renderer)");

