// Bounty — Pluck Bureau example.
//
// Bounty's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/bounty.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/bounty?file=index.ts

import { bountyPlugin } from "@sizls/pluck-bureau-bounty";

console.log("bounty/example: tagline = " + bountyPlugin.tagline);
console.log();
console.log("bounty/example: this program does not expose a single 'demo' subcommand.");
console.log("bounty/example: full plugin help (with all available actions) below.");
console.log("bounty/example: see docs.pluck.run/docs/bureau/bounty for end-to-end recipes.");
console.log("---");
console.log(bountyPlugin.help?.() ?? "(no help renderer)");

