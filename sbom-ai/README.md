# SBOM-AI — Pluck example

Runnable example for [`@sizls/pluck-sbom-ai`](https://www.npmjs.com/package/@sizls/pluck-sbom-ai).

> Signed AI software bill of materials — probe-pack / model-card / MCP attestations.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-examples/tree/main/sbom-ai?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck sbom-ai demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-sbom-ai/src/plugin.ts)
for the exact reference.

## See also

- [Pluck docs](https://docs.pluck.run/docs/programs/sbom-ai)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-sbom-ai)
- [Browse all 48 examples](https://github.com/sizls/pluck-examples)
