// Autonomy-Ledger — Pluck Bureau example.
//
// Meta-dossier program: every autonomous decision under signed
// chain-of-custody. Black box becomes glass box. Composes 7 substrate
// Bureau programs (EMBODIED-LEDGER, ICARUS, IGNITION, KNOB, HIVE,
// CELESTE, EVIDENCE-LOCKER) into a single signed envelope per
// autonomous-platform per mission.
//
// This example synthesizes one Waymo platform claim plus four
// substrate-program dots that co-fire within a 5-minute window for
// the same platform, then finalizes the dossier under a 1-of-1
// GOSSIP cosign quorum.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/autonomy-ledger?file=index.ts

import { createHash } from "node:crypto";
import {
  createAutonomyLedgerSystem,
  digestCanonicalJson,
  dossierMerkleRoot,
  fingerprintPrivateKey,
} from "@sizls/pluck-bureau-autonomy-ledger";
import { generateOperatorKey } from "@sizls/pluck-bureau-core";

const flush = (n = 60) =>
  new Promise<void>((r) => {
    let i = 0;
    const tick = () => (++i >= n ? r() : setImmediate(tick));
    setImmediate(tick);
  });

async function main() {
  const op = await generateOperatorKey();
  const peer = await generateOperatorKey();
  const opFp = fingerprintPrivateKey(op.privateKeyPem);
  const peerFp = fingerprintPrivateKey(peer.privateKeyPem);

  const ledger = createAutonomyLedgerSystem({
    signingKey: op.privateKeyPem,
    quorumK: 1,
    disablePausePoll: true,
    disableLogging: true,
  });

  try {
    const claimSkeleton = {
      schemaVersion: 1 as const,
      platformId: "VIN-WAYMOJWX-001",
      operator: "Waymo SF Fleet Ops",
      missionStart: "2026-04-28T13:00:00.000Z",
      missionEnd: "2026-04-28T21:00:00.000Z",
      observedAt: "2026-04-28T12:55:00.000Z",
      operatorFingerprint: opFp,
    };
    ledger.claimPlatform({
      ...claimSkeleton,
      claimId: digestCanonicalJson(claimSkeleton),
      signature: "demo-sig",
    });

    for (const [program, t] of [
      ["embodied-ledger", "2026-04-28T15:42:00.000Z"],
      ["celeste", "2026-04-28T15:43:30.000Z"],
      ["ignition", "2026-04-28T15:45:00.000Z"],
      ["knob", "2026-04-28T15:46:30.000Z"],
    ] as const) {
      const dotBody = {
        schemaVersion: 1 as const,
        program,
        platformId: "VIN-WAYMOJWX-001",
        observedAt: t,
        severity: "red" as const,
        citation: `rekor:${program}:vin-waymojwx-001`,
      };
      ledger.observeDot({ ...dotBody, dotId: digestCanonicalJson(dotBody) });
    }
    await flush();

    const incidents = ledger.facts.incidents();
    const root = dossierMerkleRoot(
      incidents.filter((i) => i.platformId === "VIN-WAYMOJWX-001"),
      [],
    );
    const cosignBody = {
      schemaVersion: 1 as const,
      platformId: "VIN-WAYMOJWX-001",
      dossierRoot: root,
      peerFingerprint: peerFp,
      observedAt: "2026-04-28T22:00:00.000Z",
    };
    ledger.receiveCosign({
      ...cosignBody,
      cosignId: digestCanonicalJson(cosignBody),
      signature: "demo-sig",
    });
    await flush();

    const dossiers = ledger.facts.dossiers();
    for (const d of dossiers) {
      console.log(
        `dossier=${d.dossierId.slice(0, 16)}… platform=${d.platformId} incidents=${d.incidentIds.length} cosigns=${d.cosignIds.length}`,
      );
    }
  } finally {
    await ledger.shutdown();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
