/* Loadout Builder: two weapon slots + rule-based recommendations */

const STORAGE_KEY = "loadoutlab:last";
let slots = [null, null];        // weapon ids
let pickerClass = "all";

const resultEl = document.getElementById("result");

/* ---------- Saving / loading ---------- */

function loadInitial() {
  const params = new URLSearchParams(location.search);
  const a = getWeapon(params.get("a"));
  const b = getWeapon(params.get("b"));
  if (a || b) {
    slots = [a ? a.id : null, b && b.id !== (a && a.id) ? b.id : null];
    return;
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) slots = saved.map(id => (getWeapon(id) ? id : null)).slice(0, 2);
  } catch (e) { /* storage not available: start empty */ }
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(slots)); } catch (e) {}
  const params = new URLSearchParams();
  if (slots[0]) params.set("a", slots[0]);
  if (slots[1]) params.set("b", slots[1]);
  const qs = params.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

/* ---------- Actions ---------- */

function pick(id) {
  if (slots.includes(id)) {
    toast(`${getWeapon(id).name} is already in your loadout`);
    return;
  }
  const empty = slots.indexOf(null);
  if (empty === -1) {
    slots[1] = id;   // both full: replace the second weapon
    toast(`Replaced weapon 2 with ${getWeapon(id).name}`);
  } else {
    slots[empty] = id;
  }
  update();
}

function removeSlot(i) {
  slots[i] = null;
  update();
}

function clearAll() {
  slots = [null, null];
  update();
}

function copyLink() {
  const url = location.href;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => toast("Link copied!"), () => toast(url));
  } else {
    toast(url);
  }
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Rendering ---------- */

function selectedWeapons() {
  return slots.filter(Boolean).map(getWeapon);
}

function renderPicker() {
  const tabs = [["all", "All"], ...Object.entries(CLASSES).map(([k, v]) => [k, v.short])];
  document.getElementById("picker-tabs").innerHTML = tabs.map(([k, label]) =>
    `<button class="chip ${k === pickerClass ? "active" : ""}" data-cls="${k}">${label}</button>`).join("");

  const chosen = selectedWeapons();
  const recommendedIds = chosen.length === 1 ? recommendPartners(chosen[0], 3).map(p => p.weapon.id) : [];

  const list = WEAPONS.filter(w => pickerClass === "all" || w.cls === pickerClass);
  document.getElementById("picker-grid").innerHTML = list.map(w => {
    const inSlot = slots.includes(w.id);
    const rec = recommendedIds.includes(w.id);
    return `
      <button class="pick ${inSlot ? "in-slot" : ""} ${rec ? "recommended" : ""}" data-id="${w.id}"
              style="--ammo:${AMMO[w.ammo].color}" title="${CLASSES[w.cls].label} · ${ammoLabel(w)}">
        ${rec ? '<span class="star">★</span>' : ""}
        <span class="pick-name">${w.name}</span>
        <span class="pick-meta">${CLASSES[w.cls].short}</span>
      </button>`;
  }).join("");
}

function renderSlots() {
  slots.forEach((id, i) => {
    const el = document.getElementById(`slot-${i}`);
    const w = getWeapon(id);
    if (!w) {
      el.className = "slot empty";
      el.innerHTML = `<span class="slot-label">Weapon ${i + 1}</span><p class="muted">Empty slot<br>Pick a weapon above</p>`;
      return;
    }
    el.className = "slot filled";
    el.style.setProperty("--ammo", AMMO[w.ammo].color);
    el.innerHTML = `
      <span class="slot-label">Weapon ${i + 1}</span>
      <button class="slot-remove" data-slot="${i}" aria-label="Remove ${w.name}">✕</button>
      ${weaponArt(w, "small")}
      <h3><a href="weapon.html?id=${w.id}">${w.name}</a></h3>
      <div class="weapon-card-top center">
        <span class="class-tag">${CLASSES[w.cls].label}</span>${ammoBadge(w)}
      </div>
      <p>${rangePills(w)}</p>`;
  });
}

function reasonItem(r) {
  return `<li class="${r.warn ? "con" : "pro"}">${r.text}</li>`;
}

function renderResult() {
  const chosen = selectedWeapons();

  if (chosen.length === 0) {
    resultEl.innerHTML = `
      <div class="panel hint">
        <h2>Start with any weapon</h2>
        <p class="muted">Not sure? Try the R-301 Carbine. It works in almost every loadout.</p>
        <button class="btn btn-ghost" data-action="example">Try an example loadout</button>
      </div>`;
    return;
  }

  if (chosen.length === 1) {
    const w = chosen[0];
    const recs = recommendPartners(w, 3);
    resultEl.innerHTML = `
      <h2>Best partners for ${w.name}</h2>
      <div class="rec-grid">
        ${recs.map((p, i) => `
          <div class="rec-card">
            <span class="rec-rank">#${i + 1}</span>
            <h3>${p.weapon.name}</h3>
            <div class="weapon-card-top">
              <span class="class-tag">${CLASSES[p.weapon.cls].label}</span>${ammoBadge(p.weapon)}
            </div>
            <ul class="pc-list">${p.reasons.map(reasonItem).join("")}</ul>
            <button class="btn btn-primary btn-block" data-add="${p.weapon.id}">Add to loadout</button>
          </div>`).join("")}
      </div>`;
    return;
  }

  /* Two weapons: full analysis */
  const [a, b] = chosen;
  const { score, reasons } = scorePair(a, b);
  const g = gradeFor(score);
  const cov = coverage(a, b);

  const shared = ammoTypes(a).filter(x => ammoTypes(b).includes(x) && x !== "energy");
  const ammoPlan = shared.length
    ? `<p>Both guns use <b>${AMMO[shared[0]].label}</b> ammo, so one ammo type covers both.
         Carry about <b>${Math.max(CARRY_STACKS[a.cls], CARRY_STACKS[b.cls]) + 1} stacks</b> in total.</p>`
    : `<p><b>${a.name}:</b> ${carryText(a)}</p><p><b>${b.name}:</b> ${carryText(b)}</p>`;

  resultEl.innerHTML = `
    <div class="analysis">
      <div class="grade-box grade-${g.grade}">
        <span class="grade">${g.grade}</span>
        <span class="grade-text">${g.text}</span>
        <span class="muted small-text">Score ${score.toFixed(1)}</span>
      </div>

      <div class="panel">
        <h2>Why this grade</h2>
        <ul class="pc-list">${reasons.map(reasonItem).join("")}</ul>
      </div>

      <div class="panel">
        <h2>Range coverage</h2>
        ${["close", "mid", "long"].map(d => `
          <div class="bar-row">
            <span>${RANGE_LABEL[d]}</span>
            <div class="bar"><div class="bar-fill" style="width:${cov[d]}%"></div></div>
            <span class="bar-num">${cov[d]}%</span>
          </div>`).join("")}
      </div>

      <div class="panel">
        <h2>Ammo plan</h2>
        ${ammoPlan}
      </div>
    </div>

    <div class="action-row">
      <button class="btn btn-ghost" data-action="clear">Clear</button>
      <button class="btn btn-primary" data-action="copy">Copy share link</button>
    </div>`;
}

function update() {
  renderPicker();
  renderSlots();
  renderResult();
  save();
}

/* ---------- Events ---------- */

document.getElementById("picker-tabs").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  pickerClass = chip.dataset.cls;
  renderPicker();
});

document.getElementById("picker-grid").addEventListener("click", e => {
  const btn = e.target.closest(".pick");
  if (btn) pick(btn.dataset.id);
});

document.querySelector(".slots").addEventListener("click", e => {
  const btn = e.target.closest(".slot-remove");
  if (btn) removeSlot(Number(btn.dataset.slot));
});

resultEl.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) { pick(add.dataset.add); return; }
  const action = e.target.closest("[data-action]");
  if (!action) return;
  ({
    clear: clearAll,
    copy: copyLink,
    example: () => { slots = ["r301", "peacekeeper"]; update(); }
  })[action.dataset.action]();
});

loadInitial();
update();
