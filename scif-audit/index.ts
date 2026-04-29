// SCIF-Audit — Pluck Bureau example.
//
// Meta-dossier program: every air-gapped facility under co-signed
// observation. SCIF leak attempts get cryptographic indictments by
// morning. Composes 6 substrate Bureau programs (MAGNETO-AIR,
// TEMPEST-WITNESS, EMBER, THERMAL-AFTERGLOW, POWER-LEDGER, GOSSIP)
// into a single signed envelope per Sensitive Compartmented
// Information Facility per audit window.
//
// This example synthesizes one SCIF claim plus two substrate-program
// dots that co-fire within a 15-minute window for the same SCIF, then
// finalizes the dossier under a 1-of-1 GOSSIP cosign quorum.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/scif-audit?file=index.ts

import {
  createScifAuditSystem,
  digestCanonicalJson,
  dossierMerkleRoot,
  fingerprintPrivateKey,
} from "@sizls/pluck-bureau-scif-audit";
import { generateOperatorKey } from "@sizls/pluck-bureau-core";

const flush = (n = 60) => new Promise<void>((r) => { let i = 0; const tick = () => (++i >= n ? r() : setImmediate(tick)); setImmediate(tick); });

async function main() {
  const op = await generateOperatorKey();
  const peer = await generateOperatorKey();
  const opFp = fingerprintPrivateKey(op.privateKeyPem);

  const system = createScifAuditSystem({
    signingKey: op.privateKeyPem,
    quorumK: 1,
    disablePausePoll: true,
    disableLogging: true,
  });

  // 1. Register a SCIF audit window claim.
  const claimSkeleton = {
    schemaVersion: 1 as const,
    scifId: "FM-9800-A",
    facility: "Fort Meade Bldg 9800",
    windowStart: "2026-04-28T13:00:00.000Z",
    windowEnd: "2026-04-28T21:00:00.000Z",
    observedAt: "2026-04-28T12:55:00.000Z",
    operatorFingerprint: opFp,
  };
  system.claimScif({
    ...claimSkeleton,
    claimId: digestCanonicalJson(claimSkeleton),
    signature: "demo-sig",
  });

  // 2. Two distinct substrate programs co-fire within the 15-min window.
  for (const [program, observedAt] of [
    ["magneto-air", "2026-04-28T15:14:00.000Z"],
    ["tempest-witness", "2026-04-28T15:18:00.000Z"],
  ] as const) {
    const dotSkeleton = {
      schemaVersion: 1 as const,
      program, scifId: "FM-9800-A", observedAt,
      severity: "red" as const,
      citation: `rekor:${program}:fm9800a`,
    };
    system.observeDot({ ...dotSkeleton, dotId: digestCanonicalJson(dotSkeleton) });
  }
  await flush();

  // 3. Peer cosign over the leaks-only Merkle root.
  const dossierRoot = dossierMerkleRoot(system.facts.leaks(), []);
  const cosignSkeleton = {
    schemaVersion: 1 as const,
    scifId: "FM-9800-A",
    dossierRoot,
    peerFingerprint: fingerprintPrivateKey(peer.privateKeyPem),
    observedAt: "2026-04-28T20:30:00.000Z",
  };
  system.receiveCosign({
    ...cosignSkeleton,
    cosignId: digestCanonicalJson(cosignSkeleton),
    signature: "demo-peer-sig",
  });
  await flush();

  try {
    for (const dossier of system.facts.dossiers()) {
      console.log(`dossier=${dossier.dossierId.slice(0, 16)}… scif=${dossier.scifId} leaks=${dossier.leakIds.length} cosigns=${dossier.cosignIds.length}`);
    }
  } finally {
    await system.shutdown();
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
