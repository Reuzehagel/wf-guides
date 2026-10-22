# Warframe Guides — Content Architecture Design

**Date:** 2026-04-07
**Status:** Approved

---

## Overview

A Fumadocs-based site (`wf-guides`) for Warframe guides covering farming, progression, enemies, economy, and in-game activities. The goal is a predictable authoring pattern that works across wildly different guide types — from "how to farm Neurodes" to "how to build for Steel Path."

---

## Audience

All skill levels — new players and veterans alike. Guides should briefly explain _what_ something is before explaining _how_ to do it. No assumptions about prior knowledge beyond what the guide itself covers.

---

## Navigation Structure

Activity-based categories rendered as **collapsible sidebar sections** in Fumadocs. No separate category landing pages — clicking a category expands it inline, clicking a guide goes directly to the guide.

**Categories and initial guides:**

```
Farming
  Credits, Endo, Kuva, Affinity, Resources

Progression
  Focus / Operator / Amps, Incarnons

Enemies
  Liches, Sisters, Technocyte

Economy
  Syndicates

Activities
  Mining, Fishing
```

---

## Folder Structure

```
content/docs/
├── index.mdx                  # Hub/landing page
├── meta.json                  # Top-level sidebar order
├── farming/
│   ├── meta.json
│   ├── credits.mdx
│   ├── endo.mdx
│   ├── kuva.mdx
│   ├── affinity.mdx
│   └── resources.mdx
├── progression/
│   ├── meta.json
│   ├── focus-operator-amps.mdx
│   └── incarnons.mdx
├── enemies/
│   ├── meta.json
│   ├── liches.mdx
│   ├── sisters.mdx
│   └── technocyte.mdx
├── economy/
│   ├── meta.json
│   └── syndicates.mdx
└── activities/
    ├── meta.json
    ├── mining.mdx
    └── fishing.mdx
```

Each `meta.json` defines the display name and page order for that section.

---

## Guide Structure

### Frontmatter

Minimal — Fumadocs uses these for page header, sidebar label, and OG images automatically.

```yaml
---
title: Endo Farming
description: How to efficiently farm Endo at every stage of the game.
---
```

No `category` field needed — folder structure handles categorization.

### GuideInfo Component

Every guide opens with a `<GuideInfo>` component that renders a consistent info block. All props are optional.

```mdx
<GuideInfo
  overview="Endo is used to rank up mods. You'll need it constantly throughout the game."
  requirements={[
    "Completed The War Within",
    "Steel Path access (for Arbitrations)",
  ]}
  rewards="500–10,000 Endo per run depending on method"
/>
```

Renders as a styled card containing:

- **Overview** — 1–3 sentence plain-language explanation of what this thing is
- **Requirements** — checklist of things that gate access to the methods in this guide
- **Rewards** — drop rates or outcomes (farms only; omit for non-farm guides)

### Body

Free-form MDX below the `<GuideInfo>` block. No required sections — write what the guide actually needs.

---

## Method Tiers

When a farm or activity has meaningfully different approaches at different game stages, use plain headings:

```mdx
## Early Game

## Mid Game

## Endgame
```

Only add tiers that exist. A single-method guide skips tier headings entirely and goes straight to content.

---

## Style Conventions

**Heading vocabulary** (use these names when the section exists):

- `## Early Game` / `## Mid Game` / `## Endgame` — method tiers
- `## Tips & Gotchas` — efficiency tricks, common mistakes, things players miss
- `## See Also` — external links and related guides on this site

**Rules:**

- Always open with `<GuideInfo>` before any body content
- Drop rates and numerical data go in tables, not prose
- External links belong in `## See Also` at the bottom, not inline mid-paragraph
- Requirements should only list things that genuinely gate the method — not nice-to-haves
- If a section has nothing meaningful to say, omit it — no padding

---

## Media

- **Images:** Store in `public/images/<guide-slug>/` when added
- **YouTube:** Add a `<YouTube id="..." />` MDX component when the need arises — not needed at launch
- Both are optional and can be added to any guide as needed

---

## Custom Components to Build

| Component     | Purpose                                                 |
| ------------- | ------------------------------------------------------- |
| `<GuideInfo>` | Consistent top block — overview, requirements, rewards  |
| `<YouTube>`   | Embed YouTube videos (defer until first guide needs it) |

`<GuideInfo>` must be built before the first guide is written. `<YouTube>` is deferred.

---

## Site Configuration

Update these placeholders in `lib/shared.ts` before launch:

- `appName` — change from "My App" to the site name
- `gitConfig.user` / `gitConfig.repo` — point to the actual repo

---

## What This Does Not Cover

- Authentication, user accounts, or saved progress
- Comments or community features
- Automated drop rate fetching from external APIs
- Build recommendations (out of scope — link to Overframe instead)
