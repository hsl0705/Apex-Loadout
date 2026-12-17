/* Armory page: filter, search and sort the weapon cards */

const state = { cls: "all", ammo: "all", range: "all", query: "", sort: "default" };

const grid = document.getElementById("weapon-grid");
const countEl = document.getElementById("result-count");
const emptyEl = document.getElementById("empty");

/* Build the class chips and the ammo dropdown from the data */
function buildControls() {
  const chips = [["all", "All"], ...Object.entries(CLASSES).map(([k, v]) => [k, v.label])];
  document.getElementById("class-filter").innerHTML = chips.map(([key, label]) =>
    `<button class="chip ${key === state.cls ? "active" : ""}" data-cls="${key}" role="tab">${label}</button>`
  ).join("");

  const ammoSelect = document.getElementById("ammo-filter");
  Object.entries(AMMO).forEach(([key, a]) => {
    ammoSelect.insertAdjacentHTML("beforeend", `<option value="${key}">${a.label}</option>`);
  });
}

function filteredWeapons() {
  const q = state.query.trim().toLowerCase();
  let list = WEAPONS.filter(w =>
    (state.cls === "all" || w.cls === state.cls) &&
    (state.ammo === "all" || ammoTypes(w).includes(state.ammo)) &&
    (state.range === "all" || w.ranges.includes(state.range)) &&
    (q === "" || w.name.toLowerCase().includes(q))
  );
  if (state.sort === "damage") list = [...list].sort((a, b) => b.body - a.body);
  if (state.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function render() {
  const list = filteredWeapons();
  countEl.textContent = `${list.length} weapon${list.length === 1 ? "" : "s"}`;
  emptyEl.hidden = list.length > 0;

  grid.innerHTML = list.map(w => `
    <a class="weapon-card" href="weapon.html?id=${w.id}">
      ${weaponArt(w)}
      <div class="weapon-card-body">
        <div class="weapon-card-top">
          <span class="class-tag">${CLASSES[w.cls].label}</span>
          ${ammoBadge(w)}
        </div>
        <h3>${w.name}</h3>
        <div class="stat-line">
          <span><b>${w.body}</b> body dmg</span>
          ${rangePills(w)}
        </div>
        <ul class="pc-list">
          <li class="pro">${w.pros[0]}</li>
          <li class="con">${w.cons[0]}</li>
        </ul>
      </div>
    </a>`).join("");
}

/* Events */
document.getElementById("class-filter").addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  state.cls = btn.dataset.cls;
  document.querySelectorAll("#class-filter .chip").forEach(c => c.classList.toggle("active", c === btn));
  render();
});
document.getElementById("ammo-filter").addEventListener("change", e => { state.ammo = e.target.value; render(); });
document.getElementById("range-filter").addEventListener("change", e => { state.range = e.target.value; render(); });
document.getElementById("search").addEventListener("input", e => { state.query = e.target.value; render(); });
document.getElementById("sort").addEventListener("change", e => { state.sort = e.target.value; render(); });

buildControls();
render();
