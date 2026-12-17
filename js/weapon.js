/* Weapon detail page: reads ?id=... from the URL and shows that weapon */

const root = document.getElementById("weapon-root");
const id = new URLSearchParams(location.search).get("id");
const w = getWeapon(id);

if (!w) {
  root.innerHTML = `
    <div class="not-found">
      <h1>Weapon not found</h1>
      <p class="muted">We could not find a weapon with that link.</p>
      <a class="btn btn-primary" href="index.html">Back to the Armory</a>
    </div>`;
} else {
  document.title = `${w.name} · Apex Loadout`;

  const index = WEAPONS.indexOf(w);
  const prev = WEAPONS[(index - 1 + WEAPONS.length) % WEAPONS.length];
  const next = WEAPONS[(index + 1) % WEAPONS.length];
  const partners = recommendPartners(w, 3);

  root.innerHTML = `
    <a class="back-link" href="index.html">← Armory</a>

    <section class="detail-hero">
      ${weaponArt(w, "large")}
      <div>
        <div class="weapon-card-top">
          <span class="class-tag">${CLASSES[w.cls].label}</span>
          ${ammoBadge(w)}
          <span class="tier-tag tier-${w.tier}">Tier ${w.tier}</span>
        </div>
        <h1>${w.name}</h1>
        <p class="muted range-line">Covers ${rangePills(w)} · ${SEASON_LABEL}</p>
        <div class="stat-boxes">
          <div class="stat-box"><span class="stat-num">${damageText(w)}</span><span class="stat-label">Body damage</span></div>
          <div class="stat-box"><span class="stat-num">${w.head ?? "—"}</span><span class="stat-label">Head damage</span></div>
          <div class="stat-box"><span class="stat-num">${w.mag}</span><span class="stat-label">${w.magNote ? "Magazine (" + w.magNote + ")" : "Base magazine"}</span></div>
          <div class="stat-box"><span class="stat-num small">${w.modes}</span><span class="stat-label">Fire mode</span></div>
        </div>
      </div>
    </section>

    <section class="detail-grid">
      <div class="panel">
        <h2>Strengths</h2>
        <ul class="pc-list">${w.pros.map(p => `<li class="pro">${p}</li>`).join("")}</ul>
      </div>
      <div class="panel">
        <h2>Weaknesses</h2>
        <ul class="pc-list">${w.cons.map(c => `<li class="con">${c}</li>`).join("")}</ul>
      </div>
      <div class="panel">
        <h2>Recommended optics</h2>
        <ol class="optic-list">${w.optics.map(o => `<li>${o}</li>`).join("")}</ol>
        <p class="muted small-text">Listed from most to least recommended.</p>
      </div>
      <div class="panel">
        <h2>Ammo to carry</h2>
        <p class="carry">${carryText(w)}</p>
        <p class="muted small-text">${isEnergy(w)
          ? "Energy guns do not use loot ammo, so your backpack stays free for your other gun's ammo and for heals."
          : "If your second gun uses the same ammo, carry more of it and less of anything else."}</p>
      </div>
    </section>

    <section class="panel tip-panel">
      <h2>Pro tip</h2>
      <p>${w.tip}</p>
    </section>

    <section class="section-tight">
      <div class="row-between">
        <h2>Best partners</h2>
        <a class="btn btn-primary" href="loadout.html?a=${w.id}">Build a loadout with this gun</a>
      </div>
      <div class="partner-list">
        ${partners.map(p => `
          <a class="partner" href="loadout.html?a=${w.id}&b=${p.weapon.id}">
            <div class="partner-name">
              <strong>${p.weapon.name}</strong>
              <span class="muted">${CLASSES[p.weapon.cls].label} · ${ammoLabel(p.weapon)}</span>
            </div>
            <ul class="pc-list partner-reason">
              ${p.reasons.slice(0, 2).map(r => `<li class="${r.warn ? "con" : "pro"}">${r.text}</li>`).join("")}
            </ul>
          </a>`).join("")}
      </div>
    </section>

    <nav class="prev-next">
      <a href="weapon.html?id=${prev.id}">← ${prev.name}</a>
      <a href="weapon.html?id=${next.id}">${next.name} →</a>
    </nav>
  `;
}
