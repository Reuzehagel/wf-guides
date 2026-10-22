# Guide Best Practices

Readability and structure principles for writing guides that players actually want to use. Read `guide-rules.md` first for formatting rules — this file covers the *why* behind good guide writing.

## Answer First, Explain Later

Players arrive at a guide with a question: "where do I farm X?" or "how do I do Y?" Get them to the answer before the supporting material.

- Lead with methods/solutions, not background knowledge
- Reference material (buff stacking, mechanics breakdowns) goes *after* the core methods, or in its own clearly labeled section
- If supplementary info must come first (e.g. it's essential context), keep it short and link to a deeper section below

## Front-Load the Numbers

Every farming method should open with its efficiency stats on the very first line, before any description:

```
~100,000/min. ~2.5 min runs.
```

Players scan for numbers. Put them where the eye lands first — the opening line of each method, not buried in a bullet list.

## Keep a Consistent Pattern

Once you establish a structure for describing methods, repeat it for every method. Readers learn the pattern once and can then scan all entries quickly.

A good method entry pattern:

1. **Rate and duration** — first line
2. **Brief description** — what you actually do (1-2 sentences)
3. **Bullet list** — requirements, affected-by, tips, caveats

If a field doesn't apply to a specific method, omit it — but don't rearrange the order.

## Match Detail Depth to Complexity

Complex methods deserve more bullets. Simple methods deserve fewer. But don't leave any method so thin that a reader can't figure out what to actually *do*.

Minimum bar: after reading a method entry, a player should know:
- What mission/activity to run
- Roughly what gear they need (or that gear doesn't matter)
- How long a run takes

If a method needs a full build guide to execute, link to it — don't try to cram it inline.

## Be Authoritative or Be Silent

A guide is a trust contract. Don't include methods you can't vouch for.

- Never write "this may not work" or "use at your own risk" — verify the method or remove it
- If a method is situationally unreliable, explain *when* it fails, not just *that* it might
- Vague qualifiers like "decently strong PC" or "moderate investment" say nothing — be specific about what's required, or describe the constraint honestly without false precision (e.g. "performance-heavy — may stutter on low-end hardware")

## Signal Who Each Section Is For

When a guide covers multiple progression stages, help readers self-sort quickly:

- Add a brief orientation line near the top: *"Methods are listed from most to least efficient. Early-game players: jump to Early Game."*
- Each tier section should make it immediately obvious what's expected — quest completions, MR requirements, gear checks — so readers can skip what doesn't apply to them

## Surface Decision Points

When multiple methods compete at the same tier, don't make the reader compare them alone. Add a brief comparison that helps them choose:

- What's the tradeoff? (investment vs. returns, consistency vs. ceiling)
- When would you pick one over the other?

Give this comparison visual weight — don't bury it as a loose paragraph between sections. Use bold text, a callout, or place it clearly within the tier section it belongs to.

## One Idea Per Bullet

Each bullet in a method's detail list should cover one thing. Don't mix metadata ("Affected by: Booster") with gameplay tips ("Use Revenant for survivability") in the same list without distinction.

If a method needs both reference info and actionable tips, either:
- Separate them into distinct groups
- Keep tips consistent across all methods (if one method gets loadout advice, they all should)

## Write for Scanning

Players don't read guides top-to-bottom. They scan headings, skim for numbers, and read the section that matches their situation.

- Headings should be descriptive enough to scan without reading the body
- Bold key terms and names on first mention within a section
- Keep paragraphs short — 2-4 sentences max
- Use bullet lists over prose whenever listing distinct items
