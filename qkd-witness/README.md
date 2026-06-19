# QKD Witness — Pluck example

Runnable example for [`@sizls/pluck-qkd-witness`](https://www.npmjs.com/package/@sizls/pluck-qkd-witness).

> Quantum-key-distribution link-integrity witness.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-examples/tree/main/qkd-witness?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck qkd-witness demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-qkd-witness/src/plugin.ts)
for the exact reference.

## See also

- [Pluck docs](https://docs.pluck.run/docs/programs/qkd-witness)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-qkd-witness)
- [Browse all 48 examples](https://github.com/sizls/pluck-examples)
