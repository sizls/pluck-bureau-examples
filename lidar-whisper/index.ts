// Lidar Whisper — Pluck Bureau example.
//
// Mirrors the canonical `pluck bureau lidar-whisper demo` flow by invoking
// the plugin's exported `dispatch` directly. The plugin generates a
// fresh operator key, builds a Directive system via `createLidarWhisperSystem`,
// runs the in-memory demo, and prints structured output.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/lidar-whisper?file=index.ts

import { lidarWhisperPlugin } from "@sizls/pluck-bureau-lidar-whisper";

console.log("lidar-whisper/example: Lidar Whisper — running canonical demo...");
console.log("lidar-whisper/example: tagline = " + lidarWhisperPlugin.tagline);
console.log();

const exitCode = await lidarWhisperPlugin.dispatch({
  positionals: ["demo"],
  flags: {},
});

console.log();
console.log("lidar-whisper/example: dispatch exited with code", exitCode);
process.exit(exitCode);
