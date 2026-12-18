import { weapons, armors, speeders, ships, weaponModifications, armorModifications, speederModules, shipModules, shipWeaponMounts, speederTravel, speederLodgingCapacity, isWeaponModificationCompatible, isArmorModificationCompatible } from "./gameData";
import type { ShipWeaponMount, Weapon } from "./gameData";

export type EquipmentKind = "weapon" | "armor" | "speeder" | "ship";
export interface Selection { id: string; mount?: ShipWeaponMount }
export interface Configuration { kind: EquipmentKind; baseId: string; additions: Selection[]; included: Selection[]; freeMount: ShipWeaponMount; owned: boolean }
export const catalogs = { weapon: weapons, armor: armors, speeder: speeders, ship: ships };
export const upgrades = { weapon: weaponModifications, armor: armorModifications, speeder: speederModules, ship: shipModules };
export const kinds: { id: EquipmentKind; name: string; href: string }[] = [
  { id: "weapon", name: "Weapons", href: "/weapons" }, { id: "armor", name: "Armor", href: "/armor" },
  { id: "speeder", name: "Speeders", href: "/speeders" }, { id: "ship", name: "Starships", href: "/ships" },
];
export const isOffensiveWeapon = (id: string) => ["light-missile-pod", "turbolaser-battery", "ion-cannon", "concussion-missile-battery"].includes(id);
export const includedChoices = (baseId: string): string[][] => baseId === "corvette"
  ? [["turbolaser-battery", "ion-cannon"], ["deflector-shields"]]
  : baseId === "frigate" ? [
    ["turbolaser-battery", "ion-cannon", "concussion-missile-battery", "fighter-bay", "sensor-suite"],
    ["turbolaser-battery", "ion-cannon", "concussion-missile-battery", "fighter-bay", "sensor-suite"],
    ["deflector-shields", "defensive-ecm", "offensive-ecm"],
  ] : [];
export function newConfiguration(kind: EquipmentKind, baseId = catalogs[kind][0].id): Configuration {
  return { kind, baseId, additions: [], included: kind === "ship" ? includedChoices(baseId).map((ids, i) => ({ id: baseId === "frigate" && i === 1 ? ids[1] : ids[0], mount: "frontal" })) : [], freeMount: "frontal", owned: false };
}
// Filter by the selected base, not by currently remaining slots or installed parts.
// A compatible upgrade can still be temporarily unavailable (e.g. a prerequisite).
export function isUpgradeCompatibleWithBase(c: Configuration, id: string): boolean {
  const base = catalogs[c.kind].find(b => b.id === c.baseId);
  const mod = upgrades[c.kind].find(m => m.id === id);
  if (!base || !mod) return false;
  const capacity = "modificationSlots" in base ? base.modificationSlots : base.moduleSlots;
  if (mod.slots > capacity) return false;
  if (c.kind === "weapon") return isWeaponModificationCompatible(weapons.find(w => w.id === c.baseId)!, weaponModifications.find(m => m.id === id)!);
  if (c.kind === "armor") return isArmorModificationCompatible(armors.find(a => a.id === c.baseId)!, armorModifications.find(m => m.id === id)!);
  if (c.kind === "ship") {
    if (c.baseId === "fighter" && id === "fighter-bay") return false;
    if (["heavy-freighter", "frigate"].includes(c.baseId) && id === "cloaking-module") return false;
  }
  return true;
}

export function filterUpgrades(c: Configuration, compatibleOnly = true, category = "", search = "") {
  const query = search.trim().toLowerCase();
  return upgrades[c.kind].filter(m => {
    const group = "category" in m ? m.category : "";
    return (!compatibleOnly || isUpgradeCompatibleWithBase(c, m.id)) &&
      (!category || group === category) &&
      `${m.name} ${m.description} ${group} ${"compatibility" in m ? m.compatibility : ""}`.toLowerCase().includes(query);
  });
}

const mountSlots = (mount?: ShipWeaponMount) => shipWeaponMounts.find(m => m.id === mount)?.extraSlots ?? 0;
export const mountName = (mount?: ShipWeaponMount) => shipWeaponMounts.find(m => m.id === (mount ?? "frontal"))?.name ?? "Frontal";
const hasProperty = (w: Weapon, p: string) => w.properties.some(s => s === p || s.startsWith(p + " ("));
const money = (n: number) => n.toLocaleString("en-US") + " cr";

export function calculateConfiguration(c: Configuration) {
  const base = catalogs[c.kind].find(b => b.id === c.baseId)!;
  const rows = c.additions.map((s, index) => ({ selection: s, index, included: false, mod: upgrades[c.kind].find(m => m.id === s.id)! }));
  const included = c.kind === "ship" ? c.included.map((s, index) => ({ selection: s, index, included: true, mod: shipModules.find(m => m.id === s.id)! })) : [];
  const all = [...included, ...rows];
  const count = (id: string) => all.filter(r => r.mod.id === id).length;
  const errors: string[] = [];
  const capacity = "modificationSlots" in base ? base.modificationSlots : base.moduleSlots;
  const used = all.reduce((sum, r) => sum + (r.included ? 0 : r.mod.slots) + (c.kind === "ship" && isOffensiveWeapon(r.mod.id) ? mountSlots(r.selection.mount) : 0), c.kind === "ship" ? mountSlots(c.freeMount) : 0);
  if (used > capacity) errors.push("Slot capacity exceeded.");
  const basePrice = "cost" in base ? base.cost : base.price;
  const parts = rows.reduce((sum, r) => sum + r.mod.cost, 0);
  const installation = c.kind === "ship" ? parts * 0.2 : 0;
  const total = basePrice === undefined ? undefined : basePrice + parts + installation;
  const due = c.owned ? parts + installation : total;
  const stats: [string, string | number][] = [];
  const notes: string[] = [];
  let weaponCount: number | undefined;
  if (c.kind === "weapon") {
    const w = weapons.find(x => x.id === c.baseId)!;
    const props = [...w.properties];
    if (count("stun-converter")) props.push("Stun Rounds");
    if (count("extended-shaft")) props.push("Reach");
    const effective = { ...w, properties: props };
    for (const r of rows) {
      const m = weaponModifications.find(x => x.id === r.mod.id)!;
      if (count(m.id) > 1) errors.push(`${m.name} may only be installed once.`);
      if (!isWeaponModificationCompatible(w, m)) errors.push(`${m.name} is incompatible with ${w.name}.`);
      if (m.id === "containment-emitter" && !hasProperty(effective, "Stun Rounds")) errors.push("Containment Emitter requires Stun Rounds or Stun Converter.");
      if (m.id === "interception-matrix" && !hasProperty(effective, "Reach")) errors.push("Interception Matrix requires Reach or Extended Shaft.");
    }
    let range = w.range;
    if (range && count("extended-barrel")) {
      // Clumsy range is listed as minimum/maximum, not normal/maximum.
      range = range.replace(/\d+/g, (n, offset: number) => hasProperty(w, "Clumsy") && offset === 0 ? n : String(Number(n) * 1.5));
    }
    const adjusted = props.map(p => (count("expanded-dispersal") && /^(Blast|Spread Shot) \(/.test(p)) || (count("extended-discharge") && p.startsWith("Electrowave (")) ? p.replace(/\d+/, n => String(Number(n) + 5)) : p);
    if (range && count("expanded-dispersal") && hasProperty(w, "Spread Shot")) range = range.replace(/\d+/, n => String(Number(n) + 5));
    stats.push(["Damage", w.damage], ["Range", range ?? (hasProperty(effective, "Reach") ? "10ft reach" : "Melee")], ["Properties", adjusted.join(", ") || "None"]);
    if (w.notes) notes.push(w.notes);
    notes.push("Damage dice shown before situational modifiers, Ability Score modifiers and Class features. Read the installed effects; damage-dealing ammunition modifications do not apply while using Stun Rounds.");
  } else if (c.kind === "armor") {
    const a = armors.find(x => x.id === c.baseId)!;
    for (const r of rows) {
      const m = armorModifications.find(x => x.id === r.mod.id)!;
      if (count(m.id) > 1) errors.push(`${m.name} may only be installed once.`);
      if (!isArmorModificationCompatible(a, m)) errors.push(`${m.name} is incompatible with ${a.name}.`);
    }
    stats.push(["AC", a.ac], ["Weight", a.weight], ["Stealth disadvantage", a.stealthDisadvantage ? "Yes" : "No"]);
    if (a.notes) notes.push(a.notes);
    notes.push("Armor proficiency, Strength requirements and Stealth penalties are unchanged. AC is shown as the rules formula, without character-specific effects.");
  } else if (c.kind === "speeder") {
    const v = speeders.find(x => x.id === c.baseId)!;
    for (const m of speederModules) if (!m.repeatable && count(m.id) > 1) errors.push(`${m.name} may only be installed once.`);
    stats.push(["HP", v.hp + 10 * count("reinforced-chassis")], ["AC", v.ac + count("armor-plating")], ["Tactical movement", `${v.movement + 20 * count("enhanced-engine")}ft`], ["Occupants (including pilot)", v.occupants + 2 * count("passenger-compartment")], ["Extra Supplies", `${2 * count("cargo-bay")} party-days`], ["Deployed lodging capacity", count("deployable-lodging") ? speederLodgingCapacity : 0], ["Extra vertical thrust", `${5 * count("enhanced-repulsors")}ft`], ["Travel", `${speederTravel.roughTerrain} mph rough / ${speederTravel.roads} mph roads`]);
    notes.push("Travel speeds are base values; consult Environmental Hazards for travel penalties and Piloting checks.");
  } else {
    const s = ships.find(x => x.id === c.baseId)!;
    const choices = includedChoices(s.id);
    if (c.included.length !== choices.length || c.included.some((r, i) => !choices[i]?.includes(r.id))) errors.push("Select the chassis’s included modules.");
    weaponCount = 1 + all.filter(r => isOffensiveWeapon(r.mod.id)).length;
    if (weaponCount > s.maxWeapons) errors.push("Maximum weapons exceeded (including the free Light Turbolaser Battery).");
    if (s.id === "fighter" && count("fighter-bay")) errors.push("Fighters cannot carry Fighter Bays.");
    if (["heavy-freighter", "frigate"].includes(s.id) && count("cloaking-module")) errors.push("This chassis is too large for a Cloaking Module.");
    if (count("defensive-ecm") > 2) errors.push("At most two Defensive ECM modules may be installed.");
    stats.push(["HP", s.hp + 15 * count("reinforced-hull")], ["AC", s.ac + 2 * count("defensive-ecm")], ["Shields", 20 * count("deflector-shields")], ["Movement", `${s.movement + 10 * count("extra-engines")}nmi`], ["Turning", `${s.turning}°`], ["Weapons", `${weaponCount}/${s.maxWeapons}`], ["Critical Damage Threshold", s.criticalThreshold], ["Crew", s.crew], ["STR / DEX / CON / INT", `${s.stats.str} / ${s.stats.dex} / ${s.stats.con} / ${s.stats.int ?? "—"}`], ["Fighter bays", count("fighter-bay")], ["Cargo", `${10 * count("cargo-bay")} tons or ${10 * count("cargo-bay")} people`], ["Hidden cargo", `${5 * count("smuggler-compartment")} tons or ${5 * count("smuggler-compartment")} people`], ["Extra Supplies", 30 * count("hydroponics-bay")]);
    notes.push("Planning convention: included chassis modules do not consume the listed customization slots; turret upgrades do. Only offensive weapons count toward Max Weapons. Point-Defense Batteries consume Module Slots, not weapon capacity, and require no mounting. Frigate ECM Suite is shown as a choice of Defensive or Offensive ECM (confirm which with the GM). Module effects without an explicit stacking rule are listed rather than assumed to stack.");
    notes.push("New purchased modules incur a 20% installation charge and require one week of downtime per installation/replacement under the ship rules. Included modules and mountings add no purchase or installation price; turret mountings only cost slots.");
  }
  const distinctErrors = [...new Set(errors)];
  const summary = [base.name, ...stats.map(([k,v]) => `${k}: ${v}`), `Slots: ${used}/${capacity}`, `Base: ${basePrice === undefined ? "Unpriced" : money(basePrice)}${c.owned ? " (already owned)" : ""}`, `Added parts: ${money(parts)}`, `Installation: ${money(installation)}`, `Total configured cost: ${total === undefined ? "Unknown" : money(total)}`, `Cost to purchase: ${due === undefined ? "Unknown" : money(due)}`, ...(c.kind === "ship" ? [`Included: Light Turbolaser Battery — ${mountName(c.freeMount)} (1d4, 25nmi, DEX-based)`] : []), ...all.map(r => `${r.included ? "Included: " : ""}${r.mod.name}${c.kind === "ship" && isOffensiveWeapon(r.mod.id) ? ` (${mountName(r.selection.mount)})` : ""} — ${r.included ? "included" : money(r.mod.cost)}; ${r.mod.description}`), ...notes, ...distinctErrors.map(e => `INVALID: ${e}`)].join("\n");
  return { base, rows, included, used, capacity, basePrice, parts, installation, total, due, stats, notes, errors: distinctErrors, summary };
}
