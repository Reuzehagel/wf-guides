interface GuideInfoProps {
  overview?: string;
  requirements?: string[];
  rewards?: string;
}

export function GuideInfo({ overview, requirements, rewards }: GuideInfoProps) {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-lg border border-fd-border font-sans text-fd-foreground">
      <div className="flex items-center gap-2 border-b border-fd-border bg-fd-muted px-3 py-2">
        <div className="h-3.5 w-0.5 flex-shrink-0 rounded-sm bg-fd-primary" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-fd-muted-foreground">
          Guide Info
        </span>
      </div>

      {overview && (
        <div className="border-b border-fd-border bg-fd-card px-3 py-2.5">
          <p className="text-sm leading-relaxed text-fd-muted-foreground">{overview}</p>
        </div>
      )}

      {(requirements?.length || rewards) && (
        <div className="grid grid-cols-2 bg-fd-card/50">
          {requirements && requirements.length > 0 && (
            <div className="border-r border-fd-border px-3 py-2.5">
              <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-widest text-fd-muted-foreground/60">
                Requirements
              </p>
              <ul className="flex list-none flex-col gap-1 p-0 m-0">
                {requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-2 text-[11px] text-fd-foreground/80">
                    <span className="inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-fd-primary" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {rewards && (
            <div className="flex flex-col gap-1.5 px-3 py-2.5">
              <p className="text-[9px] font-semibold uppercase tracking-widest text-fd-muted-foreground/60">
                Rewards
              </p>
              <span className="inline-flex w-fit items-center rounded-full border border-green-800 bg-green-950 px-2.5 py-0.5 text-[10px] text-green-200">
                {rewards}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
