# SCIF-Audit — Pluck Bureau example

Runnable example for [`@sizls/pluck-bureau-scif-audit`](https://www.npmjs.com/package/@sizls/pluck-bureau-scif-audit).

> Every air-gapped facility under co-signed observation. SCIF leak attempts get cryptographic indictments by morning.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/scif-audit?file=index.ts
```

## What it does

The script generates a fresh operator key, builds a Directive-backed
SCIF-Audit system via `createScifAuditSystem`, registers a single
SCIF audit window claim ("FM-9800-A, Fort Meade Bldg 9800"), feeds in
two substrate-program red dots (MAGNETO-AIR + TEMPEST-WITNESS) that
co-fire within the 15-minute cross-program window for the same SCIF,
takes a 1-of-1 peer GOSSIP cosign over the dossier root, and prints
the finalized dossier digest + leak count + cosign count.

This mirrors what `pluck bureau scif-audit demo` does under the hood —
see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-scif-audit/src/plugin.ts)
for the full reference.

## See also

- [Pluck Bureau docs](https://docs.pluck.run/docs/bureau/scif-audit)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-scif-audit)
- [Browse all examples](https://github.com/sizls/pluck-bureau-examples)
