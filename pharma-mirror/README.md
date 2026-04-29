# Pharma-Mirror — Pluck Bureau example

Runnable example for [`@sizls/pluck-bureau-pharma-mirror`](https://www.npmjs.com/package/@sizls/pluck-bureau-pharma-mirror).

> Every pill, every trial, every patient under signed chain-of-custody. Theranos-shape frauds become cryptographic contradictions — one CLI command ships an FDA-grade cassette per pharma lot per audit window.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/pharma-mirror?file=index.ts
```

## What it does

The script generates a fresh operator key, builds a Directive-backed
Pharma-Mirror system via `createPharmaMirrorSystem`, registers a
single lot claim (`lotId = sha256(NDC + lot-number)` for a 250,000-unit
Pfizer Kalamazoo batch), feeds in two substrate-program red dots
(COUNTERFEIT-KILL + TRIAL-SEAL) that co-fire within the 24-hour
cross-program window for the same lot, takes a 1-of-1 peer GOSSIP
cosign over the divergences-only Merkle root, and prints the
finalized dossier digest + lot id + divergence count + cosign count.

This mirrors what `pluck bureau pharma-mirror demo` does under the hood —
see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-pharma-mirror/src/plugin.ts)
for the full reference.

## See also

- [Pluck Bureau docs](https://docs.pluck.run/docs/bureau/pharma-mirror)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-pharma-mirror)
- [Browse all examples](https://github.com/sizls/pluck-bureau-examples)
