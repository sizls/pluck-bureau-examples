# Raven — Pluck example

Runnable example for [`@sizls/pluck-raven`](https://www.npmjs.com/package/@sizls/pluck-raven).

> Passive RF spectrum chain-of-custody — IQ → Welch-PSD → Merkle forest → Rekor.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-examples/tree/main/raven?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck raven demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-raven/src/plugin.ts)
for the exact reference.

## See also

- [Pluck docs](https://docs.pluck.run/docs/programs/raven)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-raven)
- [Browse all 48 examples](https://github.com/sizls/pluck-examples)
