# LoadoutLab: Apex Legends Weapon Guide & Loadout Builder

LoadoutLab is a web service for Apex Legends players. It helps them understand every floor weapon and build a balanced two-gun loadout.
It was made for Assignment 3 of **Introduction to AI Programming (2026 Fall)** by **이휘성 (20260510)**.

- **Live site:** `https://YOUR-PROJECT.vercel.app` ← replace after deploying
- **Data reference:** Season 31 · Cipher

## Why

Apex Legends has 26 floor weapons, 7 weapon classes and 6 ammo types. New players often do not know which guns to pick up or which two guns work well together.
Common mistakes are carrying two snipers, or carrying two guns that use different ammo and running out of both.
LoadoutLab explains each weapon in one place. It also recommends partner weapons and gives a reason for every recommendation.

## Main features

| Page | Feature |
|---|---|
| **Armory** (`index.html`, the landing page) | Weapon cards showing class, ammo, damage, covered ranges, a strength and a weakness. Filter by class, ammo or range, search by name, sort by damage or name |
| **Weapon Detail** (`weapon.html?id=...`) | Damage, magazine size and fire mode. Strengths and weaknesses, recommended optics, how much ammo to carry, a pro tip, the 3 best partner weapons, and previous/next navigation |
| **Loadout Builder** (`loadout.html`) | Two weapon slots. Pick one weapon to see the top 3 partners with reasons (★ marks them in the list). Pick two weapons to get a grade (S/A/B/C), the reasons behind it, range-coverage bars and an ammo plan. The page also has Clear and Copy share link buttons, and it remembers your last loadout |
| **About** (`about.html`) | Service introduction, how it works, top picks this season |

### How the recommendation works

The recommender is **rule-based**. No AI runs on the site, and every rule is in `js/common.js`:

1. **Range coverage:** every weapon covers one or more distances. SMGs, shotguns and pistols cover Close. ARs and LMGs cover Mid. Marksman rifles and snipers cover Mid + Long. A few exceptions are set by hand: Hemlok covers Mid + Long, L-STAR covers Close + Mid, and Wingman covers Close + Mid. Two guns that together cover close + mid (or close + mid + long) score highest, because most fights happen at close and mid range. A loadout with no close-range gun loses points.
2. **Ammo:** an Energy gun next to a loot-ammo gun gets the biggest bonus, because Energy guns refill their own spare ammo and you only carry one ammo type. Same or different loot ammo score the same. Two Energy guns get a warning, because both can run dry in a long fight.
3. **Class:** two guns in the same role (two snipers, two shotguns or two pistols) lose points.
4. **Classic combos:** a short list of well-known pairs gets a bonus.
5. **Tier:** each weapon's strength rating adds a small bonus.

The total score maps to a grade: S ≥ 6, A ≥ 4.5, B ≥ 3, and C below that.

## Tech stack

- HTML, CSS and vanilla JavaScript. No framework, no build step, no backend.
- `localStorage` remembers the last loadout. URL parameters (`?a=r301&b=peacekeeper`) make loadouts shareable.
- Deployed on Vercel as a static site.

## Project structure

```
loadoutlab/
├── index.html          Armory (landing page): weapon list + filters
├── weapon.html         Weapon detail (reads ?id=)
├── loadout.html        Loadout builder
├── about.html          About: service introduction, how it works, top picks
├── favicon.svg
├── css/style.css       All styles (dark theme, responsive)
├── js/data.js          Weapon data (stats, pros/cons, optics, tips)
├── js/common.js        Shared helpers + recommender rules
├── js/armory.js        Armory page logic
├── js/weapon.js        Weapon detail page logic
├── js/loadout.js       Loadout builder logic
└── images/weapons/     Optional weapon images (see README.txt inside)
```

## Run locally

No installation is needed. You can open `index.html` directly in a browser. If you would rather use a local server:

```bash
# Python 3
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy (Vercel)

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import the repository.
3. Set Framework Preset to **Other**. Leave the build command empty and keep the output directory as the root. Then click **Deploy**.

## Image credits

Weapon images: **SOURCE-NAME (URL)**, © Electronic Arts Inc. / Respawn Entertainment. They are used for a non-commercial school project only.

## Disclaimer

LoadoutLab is an unofficial, non-commercial student project. It is not affiliated with Electronic Arts or Respawn Entertainment.
Apex Legends and the weapon names are © Electronic Arts Inc.
Stats are reference values compiled from community stat sheets with Season 31 patch-note changes applied, so they may differ from the live game.
