# Affinity Guide Design

## Overview

Comprehensive affinity farming guide covering leveling methods for all gear types, affinity distribution mechanics, and booster/buff info. Based on migrating the old Discord guide (`docs/old-guides/affinity.md`) into the site's Fumadocs format.

## Structure: Approach C — Quick-Reference Table First

The affinity guide differs from other farming guides (credits, endo) because it's not one resource with tiered farms — it's many gear types each with a best method. A lookup table up front serves this shape.

## File

`content/docs/farming/affinity.mdx` (already exists as a stub)

## Sections

### Frontmatter & GuideInfo

```yaml
title: Affinity Farming
description: How to level Warframes, weapons, and companions efficiently.
```

```mdx
<GuideInfo
  overview="Affinity (XP) is used to level Warframes, weapons, companions, and Archwing gear. Leveling to rank 30 unlocks full mod capacity."
  requirements={["Varies by method — see sections below"]}
/>
```

No `rewards` prop — affinity is XP, not a drop.

### `## What to Level Where`

Orientation line: *"Find your gear type, then jump to the method section for details."*

| Gear Type | Best Method | Alternative |
|---|---|---|
| Warframes | Plains of Eidolon (Night) | Adaro/Telesto, Sanctuary Onslaught |
| Weapons | Elite Sanctuary Onslaught | SP Elara |
| Frames + Weapons together | SP Elara | — |
| Companions | Plains of Eidolon / ESO | — |
| Focus | Eidolon Hunts | Adaro/Telesto, ESO nuking |
| Amps | Elite Sanctuary Onslaught | — |
| Archguns | SP Elara (Deployer) | Salacia, Neptune |
| Archwing + Archmelee | Salacia, Neptune | — |
| Necramechs | Thermia Fractures | Multiple alternatives |

### `## Methods`

Each method is a `###` heading. Consistent pattern: brief description, requirements as bullets, procedure, tips. Ordered by versatility/popularity.

#### `### SP Elara`

- Survival on Jupiter (Steel Path). Mostly AFK — On Call Crewmate with AoE weapon does the killing.
- Requirements: Steel Path unlocked, Command Intrinsic Rank 9, OCC with Kuva Zarr preferred
- Procedure: hack console, stand at top of ramp, place crewmate, check in every 1-2 min to prevent AFK timeout
- Tip: set region to Asia for easier matchmaking. Stagger crewmate drops with squadmates.
- Video embed from old guide

#### `### (Elite) Sanctuary Onslaught`

- One heading, bold subheadings for **For Warframes (SO)** and **For Weapons (ESO)**
- Warframe leveling: infuse Thermal Sunder on slot 1, spam it (ability kills = 100% affinity to frame)
- Weapon leveling: leech in ESO, stay in affinity range, optionally bring grouping frame (Vauban)
- Requirements: "The New Strange" quest (Europa Junction + Stolen Dreams)
- Etiquette note about bringing support subsumes

#### `### Adaro / Telesto`

- Exterminate with Savage Silence to freeze alert levels for stealth multiplier
- Requirements: Silence subsume + Savage Silence augment, good AoE weapon (Kuva Bramma preferred)
- Procedure: cast Silence, kill within range, never shoot outside range
- Tips: operator for alerted enemies, ignore unalerted stragglers, optional Hush mod
- Adaro vs Telesto: Adaro unless Corpus occupies Sedna

#### `### Plains of Eidolon`

- Warframe-specific. Fly camp-to-camp on Archwing, stealth-kill Eximus.
- Night preferred (no drones, more Eximus). Still faster than Adaro in daytime if skilled.
- Requirements: Archwing Launcher, Nataruk/Dread/Paris that can one-shot Eximus
- Procedure: find camp, wait 3-5s, shoot Eximus, dismount Archwing immediately

#### `### Salacia, Neptune`

- Brief entry — go-to for Archwing + Archmelee leveling. Mobile Defense node.

#### `### Necramech Leveling`

- Bullet list of options (no single dominant method): Thermia Fractures, Veil Proxima RJ Survival, Level 4 Alert Orb Vallis, Orb Vallis Base Takeover, SP Sanctum Survival

### `## Boosters & Buffs`

Three items, bold-labeled:

- **Affinity Booster** — x2 all affinity earned. From the in-game Market for Platinum.
- **Affinity Blessing** — from MR30+ player at any Relay.
- **Smeeta Kavat** — Charm has 10% chance to triple all affinity earned.

### `## Affinity Distribution`

Mechanics reference. Bold-labeled rules grouped by source.

**Warframe & Weapons:**
- Weapon kills: 50% frame, 50% weapon
- Ability kills: 100% frame
- Shared affinity (teammate kills): 25% frame, 75% split equally across equipped weapons
- Exalted weapons: duplicate frame's affinity (100% each), except Garuda Talons
- Parazon kills: 50% frame, 50% to previously-equipped weapon

**Companions:**
- Companion weapon kills: 50% companion, 50% weapon
- Companion ability kills: 100% companion
- Owner/teammate kills: 50% companion, 50% companion weapon (100% companion if no weapon)

**Operator / Amp:**
- Ability/amp kills: 100% to amp
- Shared affinity: 37.5% to amp, 62.5% lost
- Lingering warframe abilities don't give operator affinity

No spoiler wrapping for Operator — site audience is expected to know.

### `## See Also`

- SP Elara video (Discord CDN link from old guide)
- Plains of Eidolon video (YouTube: mfJriqG-JMQ)
- Kuva Bramma Adaro build (Overframe link from old guide)
- Mirage ESO build (Overframe link from old guide)

## TOC Shape

The `##` headings that appear in the sidebar TOC:

1. What to Level Where
2. Methods
3. Boosters & Buffs
4. Affinity Distribution
5. See Also

Five `##` headings — within the 3-6 target. Methods contains 6 `###` subheadings which nest in the TOC.

## Notes

- No tier headings (Early/Mid/Endgame) — doesn't fit this guide's shape since methods aren't tiered by progression stage but by gear type
- Discord CDN video link for SP Elara may expire — worth noting for future maintenance
- Overframe build links may go stale — external link risk accepted per See Also pattern
