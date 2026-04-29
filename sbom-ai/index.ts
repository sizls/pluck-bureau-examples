// SBOM-AI — Pluck Bureau example.
//
// SBOM-AI's plugin does not expose a single 'demo' subcommand
// (it has multiple actions: capture / build / verify / etc.).
// This example imports the plugin and prints the full help text,
// which lists every available action with its documented flags.
// For end-to-end recipes that wire the helper API surface together,
// see https://docs.pluck.run/docs/bureau/sbom-ai.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/sbom-ai?file=index.ts

import { sbomAiPlugin } from "@sizls/pluck-bureau-sbom-ai";

console.log("sbom-ai/example: tagline = " + sbomAiPlugin.tagline);
console.log();
console.log("sbom-ai/example: this program does not expose a single 'demo' subcommand.");
console.log("sbom-ai/example: full plugin help (with all available actions) below.");
console.log("sbom-ai/example: see docs.pluck.run/docs/bureau/sbom-ai for end-to-end recipes.");
console.log("---");
console.log(sbomAiPlugin.help?.() ?? "(no help renderer)");

