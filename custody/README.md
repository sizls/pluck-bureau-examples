# Custody — Pluck example

Runnable example for [`@sizls/pluck-custody`](https://www.npmjs.com/package/@sizls/pluck-custody).

> Chain-of-custody bundles — FRE 902(13)/(14)-aligned event chains.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-examples/tree/main/custody?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck custody demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-custody/src/plugin.ts)
for the exact reference.

## See also

- [Pluck docs](https://docs.pluck.run/docs/programs/custody)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-custody)
- [Browse all 48 examples](https://github.com/sizls/pluck-examples)
