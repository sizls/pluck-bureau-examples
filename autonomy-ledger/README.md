# Autonomy-Ledger — Pluck Bureau example

Runnable example for [`@sizls/pluck-bureau-autonomy-ledger`](https://www.npmjs.com/package/@sizls/pluck-bureau-autonomy-ledger).

> Every autonomous decision under signed chain-of-custody. Black box becomes glass box. One CLI command ships an FRE-902 court-admissible cassette per autonomous-platform per mission.

## Run

```bash
npm install
npm start
```

## Run in StackBlitz (no local install)

Open this URL in your browser:

```
https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/autonomy-ledger?file=index.ts
```

## What it does

The script generates a fresh operator key, builds a Directive-backed
Autonomy-Ledger system via `createAutonomyLedgerSystem`, registers a
single platform claim (a Waymo Jaguar I-Pace, VIN-WAYMOJWX-001),
feeds in four substrate-program red dots (EMBODIED-LEDGER + CELESTE
+ IGNITION + KNOB) that co-fire within the 5-minute cross-program
window for the same platform, takes a 1-of-1 peer GOSSIP cosign over
the dossier root, and prints the finalized dossier digest + platform
id + incident count + cosign count.

This mirrors what `pluck bureau autonomy-ledger demo` does under the
hood — see the
[source plugin](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-autonomy-ledger/src/plugin.ts)
for the full reference.

## See also

- [Pluck Bureau docs](https://docs.pluck.run/docs/bureau/autonomy-ledger)
- [Source package](https://github.com/sizls/pluck/tree/main/packages/pluck-bureau-autonomy-ledger)
- [Browse all examples](https://github.com/sizls/pluck-bureau-examples)
