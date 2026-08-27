import SourceCard, { SourceInfo } from "./SourceCard";

export interface BeforeAfterMetric {
  label: string;
  baseline: { value: string; period: string };
  latest: { value: string; period: string };
  changeNote?: string;
  isMockData?: boolean;
  source: SourceInfo;
}

export default function BeforeAfterCard({ metric }: { metric: BeforeAfterMetric }) {
  return (
    <div className="genz-card relative h-full overflow-hidden border-[#e8d8bf] bg-[linear-gradient(180deg,#fffdf9_0%,#f9f1e7_100%)] p-6 shadow-[0_16px_32px_rgba(27,26,23,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(27,26,23,0.08)]">
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#8a5a3d_0%,#d5b089_100%)]" />
      {metric.isMockData && (
        <span className="absolute top-3 right-3 genz-chip genz-chip-pink rounded-full px-2 py-0.5 text-[9px]">
          Mock data
        </span>
      )}
      <h3 className="mb-5 font-display text-lg font-black text-[#171511]">{metric.label}</h3>
      <div className="mb-4 flex items-end gap-4">
        <div>
          <div className="genz-label mb-1 text-[#5f5a53]">{metric.baseline.period}</div>
          <div className="text-2xl font-display font-bold text-[#5f5a53]">{metric.baseline.value}</div>
        </div>
        <div className="pb-2 font-display text-xl font-black text-[#5a3624]">→</div>
        <div>
          <div className="genz-label mb-1 text-[#5a3624]">{metric.latest.period}</div>
          <div className="text-3xl font-display font-black text-[#171511]">{metric.latest.value}</div>
        </div>
      </div>
      {metric.changeNote && <p className="mb-3 text-sm text-[#5f5a53]">{metric.changeNote}</p>}
      <div className="rounded-2xl border border-[#e8d8bf] bg-white/35 p-3">
        <SourceCard source={metric.source} />
      </div>
    </div>
  );
}
