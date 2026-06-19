# Oath — Pluck example

Runnable example for [`@sizls/pluck-oath`](https://www.npmjs.com/package/@sizls/pluck-oath).

> Vendor-signed disclosure ledger — `pluck-oath.json` build, sign, fetch, verify.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-examples/tree/main/oath?file=index.ts
```

## What it does

The script generates a fresh operator key, runs the canonical in-memory
demo flow for the program, prints structured output (signed proofs,
dossier counts, envelope hashes), and exits cleanly.

The flow mirrors what `pluck oath demo` (or the program's
documented public surface, for the imperative-only programs) does
under the hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-oath/src/plugin.ts)
for the exact reference.

## See also

- [Pluck docs](https://docs.pluck.run/docs/programs/oath)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-Pluck-oath)
- [Browse all 48 examples](https://github.com/sizls/pluck-examples)
