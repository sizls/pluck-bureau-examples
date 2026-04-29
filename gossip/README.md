# Gossip — Pluck Bureau example

Runnable example for [`@sizls/pluck-bureau-gossip`](https://www.npmjs.com/package/@sizls/pluck-bureau-gossip).

> Anonymous quorum gossip — k-of-n witness signatures.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/gossip?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck bureau gossip demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-gossip/src/plugin.ts)
for the exact reference.

## See also

- [Pluck Bureau docs](https://docs.pluck.run/docs/bureau/gossip)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-gossip)
- [Browse all 48 examples](https://github.com/sizls/pluck-bureau-examples)
