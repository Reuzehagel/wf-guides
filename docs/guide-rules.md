# Guide Writing Rules

Rules for writing and editing guide content in `content/docs/`.

Also read `guide-best-practices.md` (same directory) for readability and structure principles — it covers *why* good guides work and how to make content scannable, authoritative, and player-friendly.

## Frontmatter

Minimal — just `title` and `description`. No `category` field; folder structure handles categorization.

```yaml
---
title: Endo Farming
description: How to efficiently farm Endo at every stage of the game.
---
```

## GuideInfo Component

Every guide opens with `<GuideInfo>` before any body content. All props are optional — only include those that apply.

```mdx
<GuideInfo
  overview="Endo is used to rank up mods. You'll need it constantly throughout the game."
  requirements={["Completed The War Within", "Steel Path access (for Arbitrations)"]}
  rewards="500–10,000 Endo per run depending on method"
/>
```

- **overview** — 1-3 sentence plain-language explanation of what this thing is
- **requirements** — things that genuinely gate access to the methods in this guide. Do not list nice-to-haves or "any Warframe" — if nothing gates it, omit the prop entirely
- **rewards** — drop rates or outcomes (farms only; omit for non-farm guides)

## Method Tiers

When a farm or activity has meaningfully different approaches at different game stages, use these exact heading names:

```mdx
## Early Game

## Mid Game

## Endgame
```

Only add tiers that exist. A single-method guide skips tier headings entirely.

## Headings

`##` headings appear in the "On this page" TOC sidebar. `###` headings also appear nested under their parent `##`. Keep both levels clean and scannable.

**Rules:**

- Aim for **3–6 `##` headings** per guide. If you're above 6, consolidate — the TOC is getting busy.
- `###` headings are for individual methods/items within a `##` section. Keep them **short and descriptive** — no rates, numbers, or parentheticals in the heading text. Put those on the first line of the body instead.
- Use **bold text** (`**Name**`) instead of `###` when listing items that don't need their own TOC entry (e.g. individual buffs, mod names, small definitions).
- Never use `####` or deeper — if you need that level of nesting, restructure.

**Reserved `##` names** (use these exact names when the section exists):

- `## Early Game` / `## Mid Game` / `## Endgame` — method tiers
- `## Tips & Gotchas` — efficiency tricks, common mistakes, things players miss
- `## See Also` — external links and related guides on this site

Guide-specific `##` headings are allowed for topical content that doesn't fit under the reserved names (e.g. `## Boosters & Buff Stacking`). The body below `<GuideInfo>` is free-form MDX.

## Style Rules

- Drop rates and numerical data go in **tables**, not prose
- External links belong in `## See Also` at the bottom — not inline mid-paragraph. Reference them with plain text like "see the guide linked below"
- Requirements in `<GuideInfo>` should only list things that genuinely gate the method
- If a section has nothing meaningful to say, omit it — no padding
- No assumptions about prior knowledge beyond what the guide itself covers

## Media

- **Images:** store in `public/images/<guide-slug>/` when added
- **YouTube:** use the `<YouTube id="..." />` MDX component when needed
- Both are optional
