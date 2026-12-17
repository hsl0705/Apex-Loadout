/* ===========================================================
 * Shared helpers + the loadout recommender (used on 3 pages)
 * =========================================================== */

function getWeapon(id) {
  return WEAPONS.find(w => w.id === id) || null;
}

/* Ammo types a weapon can use (the C.A.R. uses two) */
/* Energy guns have built-in, self-recharging spare ammo (no loot ammo) */
function isEnergy(w) {
  return w.ammo === "energy";
}

function ammoTypes(w) {
  return w.ammoAlt ? [w.ammo, w.ammoAlt] : [w.ammo];
}

function ammoLabel(w) {
  return ammoTypes(w).map(a => AMMO[a].label).join(" / ");
}

function ammoBadge(w) {
  return ammoTypes(w)
    .map(a => `<span class="ammo-badge" style="--ammo:${AMMO[a].color}"${a === "energy" ? ' title="Self-recharging spare ammo, no loot ammo"' : ""}>${AMMO[a].label}${a === "energy" ? " ⟳" : ""}</span>`)
    .join(" ");
}

/* "Close" or "Mid + Long" */
function rangeText(w) {
  return w.ranges.map(r => RANGE_LABEL[r]).join(" + ");
}

/* Small range pills, e.g. [Close] [Mid] [Long] with the covered ones lit */
function rangePills(w) {
  return `<span class="range-pills" title="Covers: ${rangeText(w)}">` +
    RANGE_ORDER.map(r => `<span class="range-pill ${w.ranges.includes(r) ? "on" : ""}">${RANGE_LABEL[r]}</span>`).join("") +
    `</span>`;
}

function damageText(w) {
  return w.dmgNote ? `${w.body} <small>(${w.dmgNote})</small>` : `${w.body}`;
}

/* Weapon picture: images/weapons/<id>.png if listed in WEAPON_IMAGES,
   otherwise (or if the file fails to load) a styled placeholder */
function weaponArt(w, size = "") {
  const color = AMMO[w.ammo].color;
  const img = WEAPON_IMAGES.includes(w.id)
    ? `<img src="images/weapons/${w.id}.webp" alt="${w.name}" loading="lazy" onerror="this.remove()">`
    : "";
  return `
    <div class="weapon-art ${size}" style="--ammo:${color}">
      ${img}
      <span class="weapon-art-fallback">${CLASSES[w.cls].short}</span>
    </div>`;
}

/* Recommended ammo to carry, based on magazine size and class */
function carryText(w) {
  if (w.ammo === "arrows") return "Nothing: the bow comes with 40 arrows built in. Pick your arrows back up after fights.";
  if (w.ammo === "shotgun") {
    return "One stack of Shotgun ammo is enough, so it takes very little backpack space.";
  }
  if (isEnergy(w)) {
    return `Nothing: it takes no backpack space. The gun holds ${w.reserveMags} magazines' worth of spare ammo ` +
      `(${w.reserveMags * w.mag} rounds), which refills on its own: one magazine's worth every ${ENERGY_REGEN_SECONDS} seconds when you stop shooting.`;
  }
  const n = CARRY_STACKS[w.cls];
  const words = ["", "One", "Two", "Three", "Four", "Five"];
  return `${words.at(n)} stacks of ${ammoLabel(w)} ammo are enough.`;
}

/* Highlight the current page in the navigation bar */
function markActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.dataset.page === page) a.classList.add("active");
  });
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      document.querySelector(".nav-links").classList.toggle("open");
    });
  }
}

/* ===========================================================
 * Recommender
 * Rule-based scoring. No AI is used at runtime: every reason
 * comes from a rule below, so the result is always explainable.
 * =========================================================== */

const TIER_BONUS = { S: 2, A: 1.5, B: 1, C: 0.5 };

/* Range rule: which distances do the two guns cover TOGETHER? */
function rangePairRule(a, b) {
  const together = RANGE_ORDER.filter(r => a.ranges.includes(r) || b.ranges.includes(r));
  const key = together.join("+");
  const pair = `${a.name} (${rangeText(a)}) + ${b.name} (${rangeText(b)})`;
  switch (key) {
    case "close+mid+long":
      return { score: 3.5, text: `${pair} → covers close, mid and long range` };
    case "close+mid":
      return { score: 3.5, text: `${pair} → covers close and mid fights, where most fights happen` };
    case "mid+long":
      return { score: 1.5, text: `${pair} → strong at a distance, but no close-range gun`, warn: true };
    case "mid":
      return { score: 1, text: `Both mid-range → flexible, but weak up close and at long range`, warn: true };
    case "close":
      return { score: 0, text: `Both close-range → very strong up close, weak at a distance`, warn: true };
  }
  return { score: 0, text: "" };
}

function ammoRule(a, b) {
  if (isEnergy(a) && isEnergy(b)) {
    return { score: 1, text: `Both are Energy guns → no ammo in your backpack, but in a long fight both can run dry and you must wait for the recharge`, warn: true };
  }
  if (isEnergy(a) || isEnergy(b)) {
    const e = isEnergy(a) ? a : b;
    return { score: 1.5, text: `${e.name} recharges its own spare ammo → only one ammo type to carry, more room for heals` };
  }
  const shared = ammoTypes(a).filter(x => ammoTypes(b).includes(x));
  if (shared.length) {
    const name = AMMO[shared[0]].label;
    return { score: 1, text: `Both use ${name} ammo → one ammo stack feeds both guns and saves backpack space` };
  }
  return { score: 1, text: `Different ammo types (${ammoLabel(a)} + ${ammoLabel(b)}) → no problem, just carry some of each` };
}

function classRule(a, b) {
  if (a.cls === b.cls && ["SNIPER", "SHOTGUN", "PISTOL"].includes(a.cls)) {
    return { score: -1.5, text: `Two ${CLASSES[a.cls].label}s → the same role twice`, warn: true };
  }
  return null;
}

function isClassicCombo(a, b) {
  return CLASSIC_COMBOS.some(([x, y]) => (x === a.id && y === b.id) || (x === b.id && y === a.id));
}

/* Score a pair of weapons and explain why */
function scorePair(a, b) {
  const reasons = [];
  let score = 0;

  const r = rangePairRule(a, b);
  score += r.score;
  reasons.push(r);

  const am = ammoRule(a, b);
  score += am.score;
  reasons.push(am);

  const c = classRule(a, b);
  if (c) { score += c.score; reasons.push(c); }

  if (isClassicCombo(a, b)) {
    score += 1.5;
    reasons.push({ score: 1.5, text: "Classic combo → a well-known, proven pairing" });
  }

  score += (TIER_BONUS[b.tier] + TIER_BONUS[a.tier]) / 2;

  return { score, reasons };
}

/* Best partners for one weapon, sorted by score */
function recommendPartners(weapon, count = 3) {
  return WEAPONS
    .filter(w => w.id !== weapon.id)
    .map(w => ({ weapon: w, ...scorePair(weapon, w) }))
    .sort((x, y) => y.score - x.score)
    .slice(0, count);
}

function gradeFor(score) {
  if (score >= 6) return { grade: "S", text: "Excellent loadout" };
  if (score >= 4.5) return { grade: "A", text: "Strong loadout" };
  if (score >= 3) return { grade: "B", text: "Workable loadout" };
  return { grade: "C", text: "Risky loadout" };
}

/* How well one weapon covers a distance (0-100), used for the coverage bars:
   a range it covers = 100, a range next to one it covers = 40, otherwise 10 */
function weaponCoverage(w, d) {
  if (w.ranges.includes(d)) return 100;
  const i = RANGE_ORDER.indexOf(d);
  const nextTo = w.ranges.some(r => Math.abs(RANGE_ORDER.indexOf(r) - i) === 1);
  return nextTo ? 40 : 10;
}

function coverage(a, b) {
  const out = {};
  for (const d of RANGE_ORDER) {
    out[d] = Math.max(weaponCoverage(a, d), weaponCoverage(b, d));
  }
  return out;
}

document.addEventListener("DOMContentLoaded", markActiveNav);
