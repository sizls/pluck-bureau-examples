# Market Honest — Pluck Bureau example

Runnable example for [`@sizls/pluck-bureau-market-honest`](https://www.npmjs.com/package/@sizls/pluck-bureau-market-honest).

> Market-claim attestor — advertised-vs-delivered proofs.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/market-honest?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck bureau market-honest demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-market-honest/src/plugin.ts)
for the exact reference.

## See also

- [Pluck Bureau docs](https://docs.pluck.run/docs/bureau/market-honest)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-market-honest)
- [Browse all 48 examples](https://github.com/sizls/pluck-bureau-examples)
