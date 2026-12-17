/*
 * Apex Loadout weapon data
 * ----------------------
 * Base values come from community stat sheets, with the Season 31 "Cipher"
 * patch-note changes applied (Hemlok, L-STAR, Wingman, Mozambique -> Care Package).
 * Damage = base body / head damage per bullet (shotguns: all pellets hit).
 * ranges = the distances the weapon covers well: "close", "mid", "long"
 *          Default by class: SMG / Shotgun / Pistol = close, AR / LMG = mid,
 *          Marksman / Sniper = mid + long. A few weapons differ (Hemlok, L-STAR, Wingman).
 * tier   = rough strength rating used as a small bonus by the recommender
 * reserveMags (Energy weapons only) = spare ammo built into the gun, counted
 *          in magazines' worth (SMGs get 2). Since Season 30 there is no Energy
 *          ammo to loot: each Energy gun refills its own spare ammo, one
 *          magazine's worth every 18 seconds while idle.
 */

const SEASON_LABEL = "Season 31 · Cipher";
const ENERGY_REGEN_SECONDS = 18;


const CLASSES = {
  AR:       { label: "Assault Rifle",  short: "AR" },
  SMG:      { label: "SMG",            short: "SMG" },
  LMG:      { label: "LMG",            short: "LMG" },
  MARKSMAN: { label: "Marksman",       short: "Marksman" },
  SNIPER:   { label: "Sniper",         short: "Sniper" },
  SHOTGUN:  { label: "Shotgun",        short: "Shotgun" },
  PISTOL:   { label: "Pistol",         short: "Pistol" }
};

const AMMO = {
  light:   { label: "Light",   color: "#e9a23b" },
  heavy:   { label: "Heavy",   color: "#3fb8a2" },
  energy:  { label: "Energy",  color: "#b6d334" },
  shotgun: { label: "Shotgun", color: "#e0533d" },
  sniper:  { label: "Sniper",  color: "#7b7ff0" },
  arrows:  { label: "Arrows",  color: "#a7a7a7" }
};

const RANGE_LABEL = { close: "Close", mid: "Mid", long: "Long" };
const RANGE_ORDER = ["close", "mid", "long"];

const OPTICS = {
  close:   ["1x Holo", "1x HCOG 'Classic'", "1x-2x Variable Holo"],
  mid:     ["1x HCOG 'Classic'", "2x HCOG 'Bruiser'", "1x-2x Variable Holo"],
  long:    ["3x HCOG 'Ranger'", "2x-4x Variable AOG"],
  sniper:  ["4x-8x Variable Sniper", "6x Sniper", "3x HCOG 'Ranger'"],
  shotgun: ["1x Holo", "1x HCOG 'Classic'"]
};

/* How many backpack stacks of ammo we suggest carrying, by class
   (Energy weapons and the Bocek need none) */
const CARRY_STACKS = {
  AR: 4, LMG: 4, SMG: 3, PISTOL: 2, MARKSMAN: 2, SNIPER: 2, SHOTGUN: 1
};

const WEAPONS = [
  /* ---------------- Assault Rifles ---------------- */
  {
    id: "r301", name: "R-301 Carbine", cls: "AR", ammo: "light",
    body: 14, head: 18, mag: 21, modes: "Auto / Single", ranges: ["mid"], tier: "S",
    pros: ["Very low, predictable recoil", "Accurate from close to mid range", "Easy to use for beginners"],
    cons: ["Low damage per bullet", "Small magazine without attachments"],
    optics: OPTICS.mid,
    tip: "Tap-fire in Single mode at long distance, then switch back to Auto when the enemy gets close."
  },
  {
    id: "flatline", name: "VK-47 Flatline", cls: "AR", ammo: "heavy",
    body: 19, head: 25, mag: 19, modes: "Auto / Single", ranges: ["mid"], tier: "A",
    pros: ["High damage per bullet", "Reliable hip-fire up close", "Strong all-round choice"],
    cons: ["Side-to-side recoil is harder to control"],
    optics: OPTICS.mid,
    tip: "Pull down and slightly right during long sprays to keep the recoil centered."
  },
  {
    id: "havoc", name: "HAVOC Rifle", cls: "AR", ammo: "energy", reserveMags: 3,
    body: 19, head: 25, mag: 18, modes: "Auto", ranges: ["mid"], tier: "B",
    pros: ["High damage per bullet", "Very high fire rate", "Very short time to kill (TTK)"],
    cons: ["Very strong recoil", "Short charge-up delay before firing", "Only 3 magazines' worth of spare ammo, which refills slowly"],
    optics: OPTICS.mid,
    tip: "Start shooting a split second early to hide the charge-up delay."
  },
  {
    id: "hemlok", name: "Hemlok Burst AR", cls: "AR", ammo: "heavy",
    body: 21, head: 29, mag: 18, modes: "Burst (3) / Single", ranges: ["mid", "long"], tier: "S",
    pros: ["High burst damage", "Strong at mid to long range"],
    cons: ["Burst fire can feel awkward if you are not used to it", "Weaker in close-range chaos"],
    optics: ["2x HCOG 'Bruiser'", "1x HCOG 'Classic'", "2x-4x Variable AOG"],
    tip: "Season 31 restored Burst and Single fire. Hold the trigger to keep firing bursts."
  },
  {
    id: "nemesis", name: "Nemesis Burst AR", cls: "AR", ammo: "energy", reserveMags: 3,
    body: 17, head: 22, mag: 20, modes: "Burst (4)", ranges: ["mid"], tier: "S",
    pros: ["Burst speed rises as you deal damage", "Very consistent at mid range"],
    cons: ["Only 3 magazines' worth of spare ammo, which refills slowly"],
    optics: OPTICS.mid,
    tip: "Land a few hits early in a fight so the weapon charges up for the rest of it."
  },

  /* ---------------- SMGs ---------------- */
  {
    id: "r99", name: "R-99 SMG", cls: "SMG", ammo: "light",
    body: 13, head: 16, mag: 17, modes: "Auto", ranges: ["close"], tier: "B",
    pros: ["Extremely high fire rate", "Melts enemies up close"],
    cons: ["Hard to use once the enemy is even a little farther away", "Empties the magazine very fast", "Uses a lot of ammo"],
    optics: OPTICS.close,
    tip: "Get an extended magazine as soon as possible. It matters more on this gun than any other."
  },
  {
    id: "alternator", name: "Alternator SMG", cls: "SMG", ammo: "light",
    body: 18, head: 23, mag: 19, modes: "Auto", ranges: ["close"], tier: "B",
    pros: ["Almost no recoil", "Good damage per bullet for an SMG"],
    cons: ["Slow fire rate for an SMG"],
    optics: OPTICS.close,
    tip: "Great first weapon after landing because it is easy to control without attachments."
  },
  {
    id: "volt", name: "Volt SMG", cls: "SMG", ammo: "energy", reserveMags: 2,
    body: 16, head: 20, mag: 19, modes: "Auto", ranges: ["close"], tier: "A",
    pros: ["Fast bullets, easy to hit moving targets", "Stable recoil"],
    cons: ["Only 2 magazines' worth of spare ammo: long fights can drain it"],
    optics: OPTICS.close,
    tip: "The Volt reaches a bit further than other SMGs, so it can cover close and mid fights."
  },
  {
    id: "car", name: "C.A.R. SMG", cls: "SMG", ammo: "light", ammoAlt: "heavy",
    body: 14, head: 18, mag: 19, modes: "Auto", ranges: ["close"], tier: "S",
    pros: ["Uses Light OR Heavy ammo", "Takes Light or Heavy magazines, so attachments are easy to find", "High fire rate with easy recoil"],
    cons: ["Hard to use once the enemy is even a little farther away", "Slow bullet speed makes mid-range fights hard"],
    optics: OPTICS.close,
    tip: "Pair it with any Light or Heavy weapon. It will share ammo with your other gun."
  },
  {
    id: "prowler", name: "Prowler Burst PDW", cls: "SMG", ammo: "heavy",
    body: 16, head: 20, mag: 20, modes: "Burst (5)", ranges: ["close", "mid"], tier: "A",
    pros: ["Huge burst damage up close", "Consistent even at mid range", "Rewards accurate players"],
    cons: ["Recoil was increased in Season 31", "Burst-only fire can feel awkward for beginners"],
    optics: OPTICS.close,
    tip: "Hold the trigger to keep bursting, and track the target between bursts."
  },

  /* ---------------- LMGs ---------------- */
  {
    id: "spitfire", name: "M600 Spitfire", cls: "LMG", ammo: "light",
    body: 21, head: 26, mag: 35, modes: "Auto", ranges: ["mid"], tier: "B",
    pros: ["Huge magazine", "Good damage per bullet", "Can fight several enemies without reloading"],
    cons: ["Very slow reload", "Movement slows down a lot while aiming down sights"],
    optics: OPTICS.mid,
    tip: "Reload between fights, not during them. The long reload is the main weakness."
  },
  {
    id: "devotion", name: "Devotion LMG", cls: "LMG", ammo: "energy", reserveMags: 3,
    body: 16, head: 20, mag: 36, modes: "Auto", ranges: ["mid"], tier: "B",
    pros: ["Very high fire rate once spun up", "Large magazine"],
    cons: ["Needs time to spin up", "Bad for quick reaction fights", "Movement slows down a lot while aiming down sights", "Only 3 magazines' worth of spare ammo, which refills slowly"],
    optics: OPTICS.mid,
    tip: "Its huge magazine drains its 3 magazines' worth of spare ammo fast. Wait between fights to let it refill."
  },
  {
    id: "rampage", name: "Rampage LMG", cls: "LMG", ammo: "heavy",
    body: 30, head: 38, mag: 28, modes: "Auto", ranges: ["mid"], tier: "B",
    pros: ["Highest damage per bullet among automatic weapons", "Can break doors"],
    cons: ["Slow fire rate", "Needs a Thermite Grenade to charge it so it fires faster", "Movement slows down a lot while aiming down sights"],
    optics: OPTICS.mid,
    tip: "Charge it with a Thermite Grenade before a fight. Once revved up it fires much faster."
  },
  {
    id: "lstar", name: "L-STAR EMG", cls: "LMG", ammo: "energy", reserveMags: 4,
    body: 19, head: 24, mag: 22, magNote: "shots until overheat", modes: "Auto", ranges: ["close", "mid"], tier: "A",
    pros: ["No reload: the gun overheats instead", "Large, easy-to-hit projectiles"],
    cons: ["Uses a lot of ammo: its 4 magazines' worth of spare ammo drains fast and refills slowly"],
    optics: OPTICS.close,
    tip: "Shoot in controlled bursts to avoid overheating in the middle of a fight."
  },

  /* ---------------- Marksman ---------------- */
  {
    id: "g7", name: "G7 Scout", cls: "MARKSMAN", ammo: "light",
    body: 35, head: 56, mag: 10, modes: "Single", ranges: ["mid", "long"], tier: "C",
    pros: ["Fast semi-auto shots", "Easy bullet drop"],
    cons: ["Weak up close", "Lower damage than snipers"],
    optics: OPTICS.long,
    tip: "Use it to chip enemies from far away before your team pushes."
  },
  {
    id: "tripletake", name: "Triple Take", cls: "MARKSMAN", ammo: "energy", reserveMags: 2,
    body: 69, head: 111, dmgNote: "all 3 bullets", mag: 12, modes: "Single", ranges: ["mid", "long"], tier: "B",
    pros: ["Wide shot is forgiving at range", "High damage when all bullets hit"],
    cons: ["Slow fire rate", "Spread makes very long shots harder", "Only 2 magazines' worth of spare ammo"],
    optics: OPTICS.long,
    tip: "Aim at the center of the body so all three bullets can land."
  },
  {
    id: "bocek", name: "Bocek Compound Bow", cls: "MARKSMAN", ammo: "arrows",
    body: 55, head: 88, mag: 40, magNote: "arrow stack", modes: "Single", ranges: ["mid", "long"], tier: "C",
    pros: ["Silent, high-damage shots", "No ammo to carry: 40 arrows come built in, and arrows can be picked back up"],
    cons: ["Must draw the bow to deal full damage", "Hard to use for beginners", "Once the arrows run out late in the match, they are almost impossible to restock"],
    optics: OPTICS.long,
    tip: "Draw fully before releasing. A half-drawn arrow does much less damage."
  },

  /* ---------------- Snipers ---------------- */
  {
    id: "longbow", name: "Longbow DMR", cls: "SNIPER", ammo: "sniper",
    body: 55, head: 108, mag: 6, modes: "Single", ranges: ["mid", "long"], tier: "B",
    pros: ["Fastest-firing sniper", "Strong headshot damage"],
    cons: ["Useless in close fights", "Slow bullet speed", "Sniper ammo is hard to find late in the match"],
    optics: OPTICS.sniper,
    tip: "Always carry a close-range weapon with it. Enemies will push you."
  },
  {
    id: "sentinel", name: "Sentinel", cls: "SNIPER", ammo: "sniper",
    body: 70, head: 126, dmgNote: "88 / 158 when charged", mag: 4, modes: "Single (bolt-action)", ranges: ["mid", "long"], tier: "B",
    pros: ["Very high damage per shot", "Can be charged with shield cells for extra damage"],
    cons: ["Slow bolt-action", "Small magazine", "Sniper ammo is hard to find late in the match"],
    optics: OPTICS.sniper,
    tip: "Charge it before a fight so your first shot breaks shields."
  },
  {
    id: "chargerifle", name: "Charge Rifle", cls: "SNIPER", ammo: "sniper",
    body: 90, head: 160, dmgNote: "75-110 body, grows with distance", mag: 4, modes: "Single (charged beam)", ranges: ["mid", "long"], tier: "C",
    pros: ["No bullet drop: the beam hits instantly", "More damage at longer distance"],
    cons: ["Must hold the beam on target", "Very weak up close", "Sniper ammo is hard to find late in the match"],
    optics: OPTICS.sniper,
    tip: "Keep your crosshair on the enemy for the whole charge. Moving targets are hard."
  },

  /* ---------------- Shotguns ---------------- */
  {
    id: "eva8", name: "EVA-8 Auto", cls: "SHOTGUN", ammo: "shotgun",
    body: 48, head: 48, dmgNote: "all pellets", mag: 8, modes: "Auto", ranges: ["close"], tier: "B",
    pros: ["Automatic fire is forgiving", "Large magazine for a shotgun"],
    cons: ["Low damage per shot", "Very short range"],
    optics: OPTICS.shotgun,
    tip: "Keep shooting. The EVA wins by consistent hits, not single big shots."
  },
  {
    id: "peacekeeper", name: "Peacekeeper", cls: "SHOTGUN", ammo: "shotgun",
    body: 99, head: 135, dmgNote: "all pellets", mag: 5, modes: "Single (pump)", ranges: ["close"], tier: "C",
    pros: ["Huge damage per shot", "Fire rate increased in Season 31"],
    cons: ["Missing a shot is very punishing", "Slow between shots", "Very short range"],
    optics: OPTICS.shotgun,
    tip: "Follow each shot by switching to your other gun to finish the enemy faster."
  },
  {
    id: "mastiff", name: "Mastiff Shotgun", cls: "SHOTGUN", ammo: "shotgun",
    body: 90, head: 90, dmgNote: "all pellets", mag: 5, modes: "Single", ranges: ["close"], tier: "C",
    pros: ["Wide horizontal spread is easy to land", "High damage per shot"],
    cons: ["Very short range"],
    optics: OPTICS.shotgun,
    tip: "Aim at the center of the body. The horizontal spread covers the rest."
  },

  /* ---------------- Pistols ---------------- */
  {
    id: "p2020", name: "P2020", cls: "PISTOL", ammo: "light",
    body: 24, head: 30, mag: 8, modes: "Single / Akimbo", ranges: ["close"], tier: "B",
    pros: ["Very strong when used Akimbo (two P2020s)"],
    cons: ["A single P2020 has almost no strengths", "In Akimbo mode, bullet spread makes it useless outside very close range", "Small magazine"],
    optics: OPTICS.close,
    tip: "Pick up a second P2020 to use it Akimbo. Up close it becomes a very strong weapon."
  },
  {
    id: "re45", name: "RE-45 Auto", cls: "PISTOL", ammo: "energy", reserveMags: 2,
    body: 14, head: 18, mag: 18, modes: "Burst (very fast)", ranges: ["close"], tier: "B",
    pros: ["Bursts fire so fast that it feels fully automatic", "Fast to draw and aim"],
    cons: ["Needs a short wind-up before it fires at full speed", "The magazine is too small without an Extended Mag", "Low damage", "Only 2 magazines' worth of spare ammo"],
    optics: OPTICS.close,
    tip: "Treat it like a small SMG for the first few minutes of a match."
  },
  {
    id: "wingman", name: "Wingman", cls: "PISTOL", ammo: "heavy",
    body: 45, head: null, mag: 5, modes: "Single / Akimbo burst", ranges: ["close", "mid"], tier: "B",
    pros: ["High damage per shot", "Good at both close and mid range", "Picking up a second Wingman enables Akimbo mode"],
    cons: ["Hard to aim for beginners", "Base damage lowered from 50 to 45 in Season 31, so it can no longer kill a player with a level 1 shield in 3 shots"],
    optics: ["1x HCOG 'Classic'", "1x Holo"],
    tip: "Season 31 moved the Wingman to Heavy ammo. Find a second one to dual-wield it."
  }
];

/* Curated "classic" combos: our own guide's picks, not official data */
const CLASSIC_COMBOS = [
  ["r301", "peacekeeper"],
  ["r301", "eva8"],
  ["flatline", "r99"],
  ["flatline", "car"],
  ["car", "hemlok"],
  ["nemesis", "volt"],
  ["longbow", "volt"],
  ["havoc", "alternator"],
  ["spitfire", "mastiff"]
];

/*
 * Weapon images: images/weapons/<id>.webp (e.g. r301.webp).
 * Every weapon is listed, so every weapon looks for its image.
 * Remove an id here if that weapon has no image file (avoids a 404 error);
 * it then shows a colored placeholder instead.
 */
const WEAPON_IMAGES = WEAPONS.map(w => w.id);   // all 26 images are in images/weapons/<id>.webp
