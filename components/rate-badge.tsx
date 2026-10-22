export function RateBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="not-prose -mt-2 mb-2 flex w-fit items-center rounded-full border border-green-800 bg-green-950 px-2 py-px text-xs text-green-200">
      {children}
    </span>
  );
}
