# Thermal Afterglow — Pluck Bureau example

Runnable example for [`@sizls/pluck-bureau-thermal-afterglow`](https://www.npmjs.com/package/@sizls/pluck-bureau-thermal-afterglow).

> Post-thermal residue attestor — heat-signature integrity.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/thermal-afterglow?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck bureau thermal-afterglow demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-thermal-afterglow/src/plugin.ts)
for the exact reference.

## See also

- [Pluck Bureau docs](https://docs.pluck.run/docs/bureau/thermal-afterglow)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-thermal-afterglow)
- [Browse all 48 examples](https://github.com/sizls/pluck-bureau-examples)
