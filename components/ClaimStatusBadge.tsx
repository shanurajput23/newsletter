export type ClaimStatus =
  | "VERIFIED"
  | "SUPPORTED"
  | "GOVERNMENT_CLAIM"
  | "CONTESTED"
  | "PARTIALLY_SUPPORTED"
  | "UNVERIFIED";

const STYLES: Record<ClaimStatus, { label: string; className: string }> = {
  VERIFIED: {
    label: "✓ Verified",
    className: "border-[#d9f4be] bg-[#d9f4be]/15 text-[#eaf9d7]",
  },
  SUPPORTED: {
    label: "✓ Supported",
    className: "border-[#d9f4be] bg-[#d9f4be]/15 text-[#eaf9d7]",
  },
  GOVERNMENT_CLAIM: {
    label: "🏛 Gov claim",
    className: "border-[#f5c97d] bg-[#f5c97d]/15 text-[#f9dca1]",
  },
  PARTIALLY_SUPPORTED: {
    label: "◐ Partial",
    className: "border-[#d7c4ff] bg-[#d7c4ff]/15 text-[#eadbff]",
  },
  CONTESTED: {
    label: "⚡ Contested",
    className: "border-[#ffb4c0] bg-[#ffb4c0]/15 text-[#ffd7df]",
  },
  UNVERIFIED: {
    label: "? Unverified",
    className: "border-[#b8b5b0] bg-white/5 text-[#e2e0dc]",
  },
};

export default function ClaimStatusBadge({ status }: { status: ClaimStatus }) {
  const s = STYLES[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border-2 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wide ${s.className}`}
    >
      {s.label}
    </span>
  );
}
