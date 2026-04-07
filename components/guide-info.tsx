interface GuideInfoProps {
  overview?: string;
  requirements?: string[];
  rewards?: string;
}

export function GuideInfo({ overview, requirements, rewards }: GuideInfoProps) {
  return (
    <div className="my-6 rounded-lg border border-fd-border bg-fd-card p-5 text-fd-card-foreground">
      {overview && (
        <div className="mb-4">
          <p className="text-sm leading-relaxed">{overview}</p>
        </div>
      )}
      {requirements && requirements.length > 0 && (
        <div className="mb-4">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-fd-muted-foreground">
            Requirements
          </h4>
          <ul className="space-y-1">
            {requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-0.5 text-fd-primary">✓</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {rewards && (
        <div>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-fd-muted-foreground">
            Rewards
          </h4>
          <p className="text-sm">{rewards}</p>
        </div>
      )}
    </div>
  );
}
