import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 text-center px-4">
      <h1 className="text-4xl font-bold mb-4">WF Guides</h1>
      <p className="text-fd-muted-foreground text-lg mb-8 max-w-md">
        Community guides for Warframe — farming, progression, enemies, and more.
      </p>
      <Link
        href="/docs"
        className="rounded-md bg-fd-primary px-6 py-2.5 text-sm font-medium text-fd-primary-foreground hover:bg-fd-primary/90 transition-colors"
      >
        Browse Guides
      </Link>
    </div>
  );
}
