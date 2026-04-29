// Pharma-Mirror — Pluck Bureau example.
//
// Meta-dossier program: every pill, every trial, every patient under
// signed chain-of-custody. Theranos-shape frauds become cryptographic
// contradictions. Composes 5 substrate Bureau programs (COUNTERFEIT-KILL,
// TRIAL-SEAL, CITIZEN-LEDGER, WHISTLE, BOUNTY) into a single signed
// envelope per pharma lot per audit window.
//
// This example synthesizes one lot claim plus two substrate-program
// dots that co-fire within a 24-hour window for the same lot, then
// finalizes the dossier under a 1-of-1 GOSSIP cosign quorum.
//
// Run with:
//   npm install && npm start
//
// Or open this folder in StackBlitz:
//   https://stackblitz.com/github/sizls/pluck-bureau-examples/tree/main/pharma-mirror?file=index.ts

import { createHash } from "node:crypto";
import {
  createPharmaMirrorSystem,
  digestCanonicalJson,
  dossierMerkleRoot,
  fingerprintPrivateKey,
  signCanonicalBody,
} from "@sizls/pluck-bureau-pharma-mirror";
import { generateOperatorKey } from "@sizls/pluck-bureau-core";

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
const flush = (n = 60) =>
  new Promise<void>((r) => {
    let i = 0;
    const tick = () => (++i >= n ? r() : setImmediate(tick));
    setImmediate(tick);
  });

async function main() {
  const op = await generateOperatorKey();
  const opFp = fingerprintPrivateKey(op.privateKeyPem);
  const peer = await generateOperatorKey();

  const system = createPharmaMirrorSystem({
    signingKey: op.privateKeyPem,
    quorumK: 1,
    disablePausePoll: true,
    disableLogging: true,
  });

  // lotId is sha256 of (NDC + lot-number) — never the raw tuple.
  const lotId = sha256("0069-1085-30:LOT-A0427-PFZ");
  const claimSkeleton = {
    schemaVersion: 1 as const,
    lotId,
    manufacturer: "Pfizer Kalamazoo",
    windowStart: "2026-04-01T00:00:00.000Z",
    windowEnd: "2026-04-30T23:59:59.000Z",
    unitCount: 250_000,
    observedAt: "2026-04-01T08:00:00.000Z",
    operatorFingerprint: opFp,
  };
  const claimId = digestCanonicalJson(claimSkeleton);
  const claimSig = signCanonicalBody({ ...claimSkeleton, claimId }, op.privateKeyPem);

  try {
    system.claimLot({ ...claimSkeleton, claimId, signature: claimSig.signature });

    // Two distinct substrate programs co-fire within 24 hours.
    for (const [program, observedAt] of [
      ["counterfeit-kill", "2026-04-15T09:00:00.000Z"],
      ["trial-seal", "2026-04-15T14:30:00.000Z"],
    ] as const) {
      const dotSkeleton = {
        schemaVersion: 1 as const,
        program,
        lotId,
        observedAt,
        severity: "red" as const,
        citation: `rekor:${program}:${lotId.slice(0, 12)}`,
      };
      system.observeDot({ ...dotSkeleton, dotId: digestCanonicalJson(dotSkeleton) });
    }

    await flush();

    // Cosign over the divergences-only Merkle root (cosigns are commutative).
    const divergencesForLot = system.facts.divergences().filter((i) => i.lotId === lotId);
    const root = dossierMerkleRoot(divergencesForLot, []);
    const peerFp = fingerprintPrivateKey(peer.privateKeyPem);
    const cosignSkeleton = {
      schemaVersion: 1 as const,
      lotId,
      dossierRoot: root,
      peerFingerprint: peerFp,
      observedAt: "2026-04-16T08:00:00.000Z",
    };
    const cosignId = digestCanonicalJson(cosignSkeleton);
    const cosignSig = signCanonicalBody({ ...cosignSkeleton, cosignId }, peer.privateKeyPem);
    system.receiveCosign({ ...cosignSkeleton, cosignId, signature: cosignSig.signature });

    await flush();

    for (const dossier of system.facts.dossiers()) {
      console.log(
        `dossier=${dossier.dossierId.slice(0, 16)}… lot=${dossier.lotId.slice(0, 12)}… divergences=${dossier.divergenceIds.length} cosigns=${dossier.cosignIds.length}`,
      );
    }
  } finally {
    await system.shutdown();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
