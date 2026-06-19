# Ember — Pluck example

Runnable example for [`@sizls/pluck-ember`](https://www.npmjs.com/package/@sizls/pluck-ember).

> Battery thermal-runaway attestor — early-warning proofs.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-examples/tree/main/ember?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck ember demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-ember/src/plugin.ts)
for the exact reference.

## See also

- [Pluck docs](https://docs.pluck.run/docs/programs/ember)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-ember)
- [Browse all 48 examples](https://github.com/sizls/pluck-examples)
