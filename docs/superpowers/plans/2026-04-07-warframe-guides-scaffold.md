# Warframe Guides Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold the full content architecture for wf-guides — site config, `<GuideInfo>` component, folder structure, meta.json nav files, and stub guide pages for all initial guides.

**Architecture:** Fumadocs MDX site with activity-based collapsible sidebar sections. Each guide opens with a `<GuideInfo>` component (consistent top block), followed by free-form MDX body. Navigation is driven by folder structure and `meta.json` files — no category landing pages.

**Tech Stack:** Next.js 16, Fumadocs 16.7, Fumadocs MDX 14.2, TypeScript, Tailwind CSS 4

---

## File Map

**Create:**
- `components/guide-info.tsx` — GuideInfo React component
- `content/docs/meta.json` — top-level sidebar order
- `content/docs/farming/meta.json` — Farming section nav
- `content/docs/farming/credits.mdx`
- `content/docs/farming/endo.mdx`
- `content/docs/farming/kuva.mdx`
- `content/docs/farming/affinity.mdx`
- `content/docs/farming/resources.mdx`
- `content/docs/progression/meta.json`
- `content/docs/progression/focus-operator-amps.mdx`
- `content/docs/progression/incarnons.mdx`
- `content/docs/enemies/meta.json`
- `content/docs/enemies/liches.mdx`
- `content/docs/enemies/sisters.mdx`
- `content/docs/enemies/technocyte.mdx`
- `content/docs/economy/meta.json`
- `content/docs/economy/syndicates.mdx`
- `content/docs/activities/meta.json`
- `content/docs/activities/mining.mdx`
- `content/docs/activities/fishing.mdx`

**Modify:**
- `lib/shared.ts` — update appName and gitConfig
- `components/mdx.tsx` — register GuideInfo
- `content/docs/index.mdx` — replace placeholder with hub page
- `app/(home)/page.tsx` — replace placeholder with site landing page

---

## Task 1: Update Site Configuration

**Files:**
- Modify: `lib/shared.ts`

- [ ] **Step 1: Add .superpowers/ to .gitignore**

Add this line to `.gitignore` (after the `# misc` section):

```
# brainstorming visual companion sessions
.superpowers/
```

- [ ] **Step 2: Update shared.ts**

Replace the entire file contents:

```typescript
export const appName = 'WF Guides';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

// Update user/repo to match your actual GitHub repo if/when you push it
export const gitConfig = {
  user: 'Reuzehagel',
  repo: 'wf-guides',
  branch: 'main',
};
```

- [ ] **Step 3: Commit**

```bash
git add .gitignore lib/shared.ts
git commit -m "config: set site name, git config, and gitignore superpowers"
```

---

## Task 2: Build the GuideInfo Component

**Files:**
- Create: `components/guide-info.tsx`

- [ ] **Step 1: Create the component**

Create `components/guide-info.tsx`:

```tsx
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
```

- [ ] **Step 2: Register GuideInfo in MDX components**

Replace the entire contents of `components/mdx.tsx`:

```tsx
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { GuideInfo } from '@/components/guide-info';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    GuideInfo,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
```

- [ ] **Step 3: Verify the component renders**

Run the dev server and open any docs page to confirm no TypeScript or import errors:

```bash
npm run dev
```

Expected: Dev server starts without errors at `http://localhost:3000`.

- [ ] **Step 4: Commit**

```bash
git add components/guide-info.tsx components/mdx.tsx
git commit -m "feat: add GuideInfo MDX component"
```

---

## Task 3: Top-Level Navigation & Hub Page

**Files:**
- Create: `content/docs/meta.json`
- Modify: `content/docs/index.mdx`

- [ ] **Step 1: Create top-level meta.json**

Create `content/docs/meta.json`:

```json
{
  "title": "WF Guides",
  "pages": [
    "index",
    "farming",
    "progression",
    "enemies",
    "economy",
    "activities"
  ]
}
```

- [ ] **Step 2: Update the hub page**

Replace the entire contents of `content/docs/index.mdx`:

```mdx
---
title: WF Guides
description: Warframe guides for farming, progression, enemies, and more.
---

Community guides for Warframe — covering everything from basic resource farms to endgame progression.

## Categories

<Cards>
  <Card title="Farming" description="Credits, Endo, Kuva, Affinity, and resource farms" href="/docs/farming/credits" />
  <Card title="Progression" description="Focus, Operator, Amps, and Incarnons" href="/docs/progression/focus-operator-amps" />
  <Card title="Enemies" description="Liches, Sisters, and Technocyte Spreads" href="/docs/enemies/liches" />
  <Card title="Economy" description="Syndicate standing and rewards" href="/docs/economy/syndicates" />
  <Card title="Activities" description="Mining and Fishing across all tilesets" href="/docs/activities/mining" />
</Cards>
```

- [ ] **Step 3: Commit**

```bash
git add content/docs/meta.json content/docs/index.mdx
git commit -m "feat: add top-level nav and hub page"
```

---

## Task 4: Scaffold Farming Section

**Files:**
- Create: `content/docs/farming/meta.json`
- Create: `content/docs/farming/credits.mdx`
- Create: `content/docs/farming/endo.mdx`
- Create: `content/docs/farming/kuva.mdx`
- Create: `content/docs/farming/affinity.mdx`
- Create: `content/docs/farming/resources.mdx`

- [ ] **Step 1: Create farming meta.json**

Create `content/docs/farming/meta.json`:

```json
{
  "title": "Farming",
  "pages": ["credits", "endo", "kuva", "affinity", "resources"]
}
```

- [ ] **Step 2: Create credits.mdx**

Create `content/docs/farming/credits.mdx`:

```mdx
---
title: Credits Farming
description: How to efficiently farm Credits at every stage of the game.
---

<GuideInfo
  overview="Credits are the primary currency in Warframe, used for crafting blueprints, ranking up mods, trading, and more. You will always need more."
  requirements={["Any Warframe and loadout"]}
  rewards="50,000–1,000,000+ Credits per run depending on method"
/>

*This guide is a work in progress.*
```

- [ ] **Step 3: Create endo.mdx**

Create `content/docs/farming/endo.mdx`:

```mdx
---
title: Endo Farming
description: How to efficiently farm Endo at every stage of the game.
---

<GuideInfo
  overview="Endo is used exclusively to rank up mods. You will need enormous amounts of it throughout your Warframe career — there is no such thing as too much Endo."
  requirements={["Varies by method — see sections below"]}
  rewards="500–10,000+ Endo per run depending on method"
/>

*This guide is a work in progress.*
```

- [ ] **Step 4: Create kuva.mdx**

Create `content/docs/farming/kuva.mdx`:

```mdx
---
title: Kuva Farming
description: How to farm Kuva for Riven re-rolling and Kuva weapons.
---

<GuideInfo
  overview="Kuva is used to re-roll Riven mods and is required to claim Kuva Lich weapons. It is obtained primarily through Kuva Siphon and Flood missions on the Kuva Fortress."
  requirements={["The War Within quest completed", "Kuva Fortress nodes unlocked"]}
  rewards="550–1,800 Kuva per Siphon mission"
/>

*This guide is a work in progress.*
```

- [ ] **Step 5: Create affinity.mdx**

Create `content/docs/farming/affinity.mdx`:

```mdx
---
title: Affinity Farming
description: How to level Warframes, weapons, and companions efficiently.
---

<GuideInfo
  overview="Affinity (XP) is used to level Warframes, weapons, companions, and Archwing gear. Leveling to 30 is required to unlock a gear slot's full mod capacity."
  requirements={["An unranked item to level", "Ideally a levelled 'carry' weapon or Warframe"]}
/>

*This guide is a work in progress.*
```

- [ ] **Step 6: Create resources.mdx**

Create `content/docs/farming/resources.mdx`:

```mdx
---
title: Common Resource Farms
description: Where to farm the most commonly needed crafting resources.
---

<GuideInfo
  overview="Warframe's crafting system requires a wide variety of resources from across the solar system. This guide covers the fastest locations for the most commonly needed materials."
/>

*This guide is a work in progress.*
```

- [ ] **Step 7: Verify farming section in sidebar**

Run dev server and open `http://localhost:3000/docs` — confirm "Farming" appears as a collapsible sidebar section with all five guides listed.

```bash
npm run dev
```

- [ ] **Step 8: Commit**

```bash
git add content/docs/farming/
git commit -m "feat: scaffold farming section with stub guides"
```

---

## Task 5: Scaffold Progression Section

**Files:**
- Create: `content/docs/progression/meta.json`
- Create: `content/docs/progression/focus-operator-amps.mdx`
- Create: `content/docs/progression/incarnons.mdx`

- [ ] **Step 1: Create progression meta.json**

Create `content/docs/progression/meta.json`:

```json
{
  "title": "Progression",
  "pages": ["focus-operator-amps", "incarnons"]
}
```

- [ ] **Step 2: Create focus-operator-amps.mdx**

Create `content/docs/progression/focus-operator-amps.mdx`:

```mdx
---
title: Focus, Operator & Amps
description: How to unlock and build your Operator, earn Focus, and craft Amps.
---

<GuideInfo
  overview="The Operator is the human behind the Warframe, unlocked through The Second Dream quest. Focus is their XP system. Amps are their weapons, crafted via the Quills and Vox Solaris."
  requirements={["The Second Dream quest completed", "Plains of Eidolon / Orb Vallis access for Amp components"]}
/>

*This guide is a work in progress.*
```

- [ ] **Step 3: Create incarnons.mdx**

Create `content/docs/progression/incarnons.mdx`:

```mdx
---
title: Incarnons
description: How to unlock and evolve Incarnon weapons via the Duviri Paradox.
---

<GuideInfo
  overview="Incarnon weapons are evolved versions of classic Warframe weapons, unlocked through the Duviri Paradox. They gain a powerful alternate fire mode and evolution perks via Incarnon Genesis adapters."
  requirements={["The Duviri Paradox quest completed", "Steel Path access for weekly Incarnon circuit"]}
/>

*This guide is a work in progress.*
```

- [ ] **Step 4: Commit**

```bash
git add content/docs/progression/
git commit -m "feat: scaffold progression section with stub guides"
```

---

## Task 6: Scaffold Enemies Section

**Files:**
- Create: `content/docs/enemies/meta.json`
- Create: `content/docs/enemies/liches.mdx`
- Create: `content/docs/enemies/sisters.mdx`
- Create: `content/docs/enemies/technocyte.mdx`

- [ ] **Step 1: Create enemies meta.json**

Create `content/docs/enemies/meta.json`:

```json
{
  "title": "Enemies",
  "pages": ["liches", "sisters", "technocyte"]
}
```

- [ ] **Step 2: Create liches.mdx**

Create `content/docs/enemies/liches.mdx`:

```mdx
---
title: Kuva Liches
description: How to create, hunt, and vanquish or convert a Kuva Lich.
---

<GuideInfo
  overview="Kuva Liches are persistent enemy bosses that must be hunted across multiple missions. Vanquishing or converting them rewards a unique Kuva weapon with a randomly rolled elemental bonus."
  requirements={["The War Within quest completed", "Kuva Fortress nodes unlocked"]}
  rewards="Kuva weapon (25–60% elemental bonus), Ephemera (rare), Kuva"
/>

*This guide is a work in progress.*
```

- [ ] **Step 3: Create sisters.mdx**

Create `content/docs/enemies/sisters.mdx`:

```mdx
---
title: Sisters of Parvos
description: How to create, hunt, and vanquish or convert a Sister of Parvos.
---

<GuideInfo
  overview="Sisters of Parvos are the Corpus equivalent of Kuva Liches. Hunting and defeating them rewards a Tenet weapon — the Corpus counterpart to Kuva weapons."
  requirements={["Call of the Tempestarii quest completed", "Veil Proxima nodes unlocked (Railjack)"]}
  rewards="Tenet weapon (25–60% elemental bonus), Ephemera (rare)"
/>

*This guide is a work in progress.*
```

- [ ] **Step 4: Create technocyte.mdx**

Create `content/docs/enemies/technocyte.mdx`:

```mdx
---
title: Technocyte / Infestation
description: Infested missions, Deimos, and Helminth system guide.
---

<GuideInfo
  overview="The Technocyte plague powers the Infested faction and the Cambion Drift on Deimos. Deimos is the main hub for Helminth subsume materials, Son tokens, and Entrati standing."
  requirements={["Heart of Deimos quest completed"]}
/>

*This guide is a work in progress.*
```

- [ ] **Step 5: Commit**

```bash
git add content/docs/enemies/
git commit -m "feat: scaffold enemies section with stub guides"
```

---

## Task 7: Scaffold Economy & Activities Sections

**Files:**
- Create: `content/docs/economy/meta.json`
- Create: `content/docs/economy/syndicates.mdx`
- Create: `content/docs/activities/meta.json`
- Create: `content/docs/activities/mining.mdx`
- Create: `content/docs/activities/fishing.mdx`

- [ ] **Step 1: Create economy meta.json**

Create `content/docs/economy/meta.json`:

```json
{
  "title": "Economy",
  "pages": ["syndicates"]
}
```

- [ ] **Step 2: Create syndicates.mdx**

Create `content/docs/economy/syndicates.mdx`:

```mdx
---
title: Syndicate Standing
description: How to earn standing with the six main Syndicates and what you get.
---

<GuideInfo
  overview="Syndicates are factions you earn standing with by equipping their sigils and completing missions. Each Syndicate sells unique mods, weapons, and augments — some of which are among the best in the game."
  requirements={["Completed The Second Dream (for full standing cap)", "A Syndicate sigil equipped"]}
  rewards="Syndicate weapons, augment mods, Relic packs, Forma"
/>

*This guide is a work in progress.*
```

- [ ] **Step 3: Create activities meta.json**

Create `content/docs/activities/meta.json`:

```json
{
  "title": "Activities",
  "pages": ["mining", "fishing"]
}
```

- [ ] **Step 4: Create mining.mdx**

Create `content/docs/activities/mining.mdx`:

```mdx
---
title: Mining
description: How to mine gems and ore across Plains of Eidolon, Orb Vallis, and Cambion Drift.
---

<GuideInfo
  overview="Mining is a gathering activity available on the open-world tilesets. It provides gems and ores used in Operator Amp crafting, Kitgun parts, and open-world standing rewards."
  requirements={["Plains of Eidolon, Orb Vallis, or Cambion Drift unlocked", "Mining cutter tool (purchased from respective hub vendor)"]}
  rewards="Gems and ores for crafting; standing bundles for Ostron, Solaris United, or Entrati"
/>

*This guide is a work in progress.*
```

- [ ] **Step 5: Create fishing.mdx**

Create `content/docs/activities/fishing.mdx`:

```mdx
---
title: Fishing
description: How to fish across Plains of Eidolon, Orb Vallis, and Cambion Drift.
---

<GuideInfo
  overview="Fishing is a gathering activity on open-world tilesets. Fish parts are used in crafting unique open-world gear and earning standing with Ostron, Solaris United, and Entrati."
  requirements={["Plains of Eidolon, Orb Vallis, or Cambion Drift unlocked", "Fishing spear (purchased from respective hub vendor)"]}
  rewards="Fish parts for crafting; standing bundles"
/>

*This guide is a work in progress.*
```

- [ ] **Step 6: Commit**

```bash
git add content/docs/economy/ content/docs/activities/
git commit -m "feat: scaffold economy and activities sections with stub guides"
```

---

## Task 8: Update Home Page

**Files:**
- Modify: `app/(home)/page.tsx`

- [ ] **Step 1: Update the landing page**

Replace the entire contents of `app/(home)/page.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify the full site**

Run the dev server and check:
- `http://localhost:3000` — landing page shows "WF Guides" with Browse Guides button
- `http://localhost:3000/docs` — hub page shows all 5 category cards
- Sidebar shows all 5 collapsible sections, each with their guides listed
- Clicking any guide stub page loads without error and shows the GuideInfo block

```bash
npm run dev
```

- [ ] **Step 3: Commit**

```bash
git add app/(home)/page.tsx
git commit -m "feat: update home page for wf-guides"
```

---

## Done

At this point the site has:
- Correct site name and git config
- A `<GuideInfo>` component available in all MDX files
- All 5 sidebar sections with all 13 stub guides
- A landing page and hub page
- Every stub is ready to have its content filled in

To write a guide: open its `.mdx` file, fill in the `<GuideInfo>` props, replace the stub line with actual content.
