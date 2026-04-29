# Pluck Bureau Examples

Runnable, self-contained examples for every program shipped under [Pluck Bureau](https://docs.pluck.run/docs/bureau).

Each subfolder corresponds to one Bureau program — 48 in total. Every example is a tiny Node.js + TypeScript script that:

- Imports the program's published package (`@sizls/pluck-bureau-<id>`)
- Generates a fresh operator key
- Runs the program's canonical in-memory demo flow
- Prints the resulting proofs / dossier counts / envelope digests
- Calls `system.shutdown()` cleanly when applicable

## Run any example locally

```bash
cd <program-id>
npm install
npm start
```

## Run any example in StackBlitz (no local install)

Open this URL pattern in your browser, replacing `<program-id>` with the folder name:

```
https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/<program-id>?file=index.ts
```

For example, [stingray](https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/stingray?file=index.ts) opens the IMSI-catcher detector demo.

## Programs

| Phase | Program | Folder |
|-------|---------|--------|
| AI honesty | DRAGNET — Continuous AI-vendor honesty monitor | [`dragnet/`](./dragnet) |
| AI honesty | TRIPWIRE — Always-on AI traffic interceptor | [`tripwire/`](./tripwire) |
| AI honesty | OATH — Vendor-signed disclosure ledger | [`oath/`](./oath) |
| AI honesty | FINGERPRINT — Model identity probes | [`fingerprint/`](./fingerprint) |
| AI honesty | NUCLEI — Probe-pack registry + bounty | [`nuclei/`](./nuclei) |
| AI honesty | SBOM-AI — Signed AI software bill of materials | [`sbom-ai/`](./sbom-ai) |
| AI honesty | ROTATE — Key rotation + compromise window | [`rotate/`](./rotate) |
| AI honesty | MOLE — Memorization probe | [`mole/`](./mole) |
| AI honesty | WHISTLE — Anonymous whistleblower routing | [`whistle/`](./whistle) |
| AI honesty | BOUNTY — Auto-file bug bounty submissions | [`bounty/`](./bounty) |
| Forensic | CUSTODY — Chain-of-custody bundles | [`custody/`](./custody) |
| Forensic | REFUSE — Refusal canary + opt-out | [`refuse/`](./refuse) |
| Forensic | AVAP — Auctioned vulnerability disclosure | [`avap/`](./avap) |
| Forensic | ACOUSTIC-SCRIBE — Coil-whine + keystroke side-channels | [`acoustic-scribe/`](./acoustic-scribe) |
| RF substrate | RAVEN — RF IQ-tile substrate | [`raven/`](./raven) |
| RF substrate | STINGRAY — IMSI-catcher / rogue eNB detector | [`stingray/`](./stingray) |
| RF substrate | KARMA — Cellular jamming detection | [`karma/`](./karma) |
| RF substrate | CELESTE — GPS / GNSS spoofing detection | [`celeste/`](./celeste) |
| RF substrate | COSMOS — Satellite-link integrity | [`cosmos/`](./cosmos) |
| RF substrate | KNOB — Bluetooth pairing-integrity attestor | [`knob/`](./knob) |
| Aviation | ICARUS — UAS / drone telemetry attestor | [`icarus/`](./icarus) |
| Aviation | IGNITION — Aircraft engine ignition integrity | [`ignition/`](./ignition) |
| Aviation | TURBINE — Turbine-blade fatigue attestor | [`turbine/`](./turbine) |
| Aviation | MERIDIAN — Aviation telemetry mesh | [`meridian/`](./meridian) |
| Embodied | EMBODIED-LEDGER — Robot action audit trail | [`embodied-ledger/`](./embodied-ledger) |
| Embodied | SIGIL — Wearable telemetry attestor | [`sigil/`](./sigil) |
| Embodied | HIVE — Multi-agent swarm attestor | [`hive/`](./hive) |
| Energy | POWER-LEDGER — Grid-scale power attestor | [`power-ledger/`](./power-ledger) |
| Energy | TEMPEST-WITNESS — Side-channel emanation attestor | [`tempest-witness/`](./tempest-witness) |
| Energy | EMBER — Battery thermal runaway attestor | [`ember/`](./ember) |
| Energy | THERMAL-AFTERGLOW — Post-thermal residue attestor | [`thermal-afterglow/`](./thermal-afterglow) |
| Energy | MAGNETO-AIR — Magnetic-field anomaly detector | [`magneto-air/`](./magneto-air) |
| Press | PRESS-PIPE — Newsroom evidence pipe | [`press-pipe/`](./press-pipe) |
| Press | COORDINATED — Coordinated-disclosure attestor | [`coordinated/`](./coordinated) |
| Press | EVIDENCE-LOCKER — Long-term evidence retention | [`evidence-locker/`](./evidence-locker) |
| Press | COUNTERFEIT-KILL — Counterfeit-claim attestor | [`counterfeit-kill/`](./counterfeit-kill) |
| Press | MARKET-HONEST — Market-claim attestor | [`market-honest/`](./market-honest) |
| Press | TRIAL-SEAL — Trial-record sealing attestor | [`trial-seal/`](./trial-seal) |
| Civic | CITIZEN-LEDGER — Civic-record attestor | [`citizen-ledger/`](./citizen-ledger) |
| Civic | GOSSIP — Anonymous quorum gossip | [`gossip/`](./gossip) |
| Civic | POLICY-AUCTION — Public policy commitment auction | [`policy-auction/`](./policy-auction) |
| Civic | QKD-WITNESS — QKD link-integrity witness | [`qkd-witness/`](./qkd-witness) |
| Civic | LIDAR-WHISPER — LiDAR-spoofing detector | [`lidar-whisper/`](./lidar-whisper) |
| Civic | NEURO-CONSENT — Neuro-consent attestor | [`neuro-consent/`](./neuro-consent) |
| Cosmic | COSMIC-DRIFT — Cosmic-ray bit-flip attestor | [`cosmic-drift/`](./cosmic-drift) |
| Cosmic | GRAVITON-GHOST — Gravimetric-anomaly attestor | [`graviton-ghost/`](./graviton-ghost) |
| Cosmic | CHERENKOV-WITNESS — Cherenkov-radiation attestor | [`cherenkov-witness/`](./cherenkov-witness) |
| Election | ELECTION-DAY-WATCH — Election-day integrity watch | [`election-day-watch/`](./election-day-watch) |
| Meta-dossier | SCIF-AUDIT — Co-signed observation chain per SCIF | [`scif-audit/`](./scif-audit) |
| Meta-dossier | PHARMA-MIRROR — Signed chain-of-custody per pharma lot | [`pharma-mirror/`](./pharma-mirror) |
| Meta-dossier | AUTONOMY-LEDGER — Signed black-box cassette per autonomous mission | [`autonomy-ledger/`](./autonomy-ledger) |

## License

MIT.
