import type { TimelineEntry } from "@/lib/data";

/** Experience or education entries: role, organisation, dates, place, highlights and tags. */
export function Timeline({ entries, compact = false }: { entries: TimelineEntry[]; compact?: boolean }) {
  return (
    <ul className={compact ? "space-y-4" : "space-y-8"}>
      {entries.map((e) => (
        <li key={`${e.title}-${e.organization}-${e.start}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-[19px]">
              {e.url ? (
                <a href={e.url} target="_blank" rel="noopener noreferrer">
                  {e.organization}
                </a>
              ) : (
                e.organization
              )}
              {e.end === "Present" && <span className="ui muted"> · Current</span>}
            </h3>
            <p className="ui muted">
              {e.start} – {e.end}
            </p>
          </div>
          <p className="ui muted mt-0.5">
            {e.title}
            {e.location ? ` · ${e.location}` : ""}
          </p>
          {!compact && e.highlights?.length ? (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          ) : null}
          {!compact && e.tags?.length ? <p className="ui muted mt-2">{e.tags.join(" · ")}</p> : null}
        </li>
      ))}
    </ul>
  );
}
