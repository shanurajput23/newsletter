export interface SourceInfo {
  sourceId: string; // e.g. SRC-000123
  organization: string;
  documentTitle: string;
  publicationDate?: string;
  url?: string;
  dataPeriod?: string;
  accessedAt: string;
}

/** The recurring citation footer every statistic-bearing block must render. */
export default function SourceCard({ source }: { source: SourceInfo }) {
  return (
    <div className="citation flex flex-wrap items-center gap-x-3 gap-y-1">
      <span>{source.organization}</span>
      <span className="opacity-40">·</span>
      <span>{source.documentTitle}</span>
      {source.dataPeriod && (
        <>
          <span className="opacity-40">·</span>
          <span>{source.dataPeriod}</span>
        </>
      )}
      <span className="opacity-40">·</span>
      <span>{source.sourceId}</span>
      {source.url && (
        <a href={source.url} target="_blank" rel="noreferrer" className="underline">
          view source
        </a>
      )}
    </div>
  );
}
