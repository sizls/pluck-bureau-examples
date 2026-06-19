# Rotate — Pluck example

Runnable example for [`@sizls/pluck-rotate`](https://www.npmjs.com/package/@sizls/pluck-rotate).

> Key rotation + compromise-window proofs — freeze, revoke, re-witness, rebuild.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-examples/tree/main/rotate?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck trust rotate demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-rotate/src/plugin.ts)
for the exact reference.

## See also

- [Pluck docs](https://docs.pluck.run/docs/programs/rotate)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-rotate)
- [Browse all 48 examples](https://github.com/sizls/pluck-examples)
