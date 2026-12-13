export interface WeaponProperty {
  name: string;
  description: string;
}

export const weaponProperties: WeaponProperty[] = [
  {
    name: "Versatile",
    description: "This weapon may be used with one or two hands. Its two-handed damage die is listed in parentheses.",
  },
  {
    name: "Melting",
    description: "Deals double damage to terrain and objects and grants +1 to attack rolls.",
  },
  {
    name: "Finesse",
    description: "This weapon uses Dexterity instead of Strength as its primary attribute.",
  },
  {
    name: "Double Strike",
    description: "This weapon may attack two different targets as part of the same attack, but cannot target the same creature twice.",
  },
  {
    name: "Luminous",
    description: "This weapon sheds dim light in a 15ft radius.",
  },
  {
    name: "Heavy",
    description: "This weapon requires at least 13 Strength to use proficiently.",
  },
  {
    name: "Reach",
    description: "Increase this weapon's melee range by 5ft.",
  },
  {
    name: "Two-Handed",
    description: "This weapon requires both hands to use.",
  },
  {
    name: "Light",
    description: "This weapon may be used as an offhand weapon.",
  },
  {
    name: "Clumsy",
    description: "Attacks made with this weapon have Disadvantage against targets within its minimum range.",
  },
  {
    name: "Disintegrator",
    description: "A creature killed by this weapon is disintegrated.",
  },
  {
    name: "High Recoil",
    description: "This weapon uses Strength instead of Dexterity as its primary attribute. When an attack with this weapon misses a target benefiting from physical Cover, deal normal weapon damage to the object providing that Cover instead. This does not count as hitting the target, trigger additional hit effects, or cause Blast splash damage. A weapon with Spread Shot instead deals its normal weapon damage once to each destructible Cover object within its cone. Modifiers to damage against terrain and objects apply normally. Resolve the resulting damage using Environmental Destruction thresholds, not accumulated terrain HP.",
  },
  {
    name: "Blast",
    description: "When this weapon hits, all other creatures within the listed radius (including the wielder) take half the primary attack’s damage before any target-specific reduction, rounded down. Apply each secondary target’s own damage reductions. Total Cover from the point of impact blocks the blast. A secondary target with Light or Heavy Cover from that point may make a Dexterity saving throw against DC 8 + the attacker’s Proficiency Bonus + the weapon’s attack ability modifier, with its normal Cover bonus; on success it takes no blast damage. Uncovered secondary targets take the blast damage automatically.",
  },
  {
    name: "Spread Shot",
    description: "This weapon does not make normal weapon attacks. Instead, all creatures in the listed cone make a Dexterity saving throw against DC 8 + the wielder’s Proficiency Bonus + the weapon’s applicable attack ability modifier (e.g. Strength for High Recoil). Failure deals normal weapon damage; success negates damage.",
  },
  {
    name: "Vibrocutter",
    description: "This weapon scores a Critical Hit on a roll of 19 or 20.",
  },
  {
    name: "Electrified",
    description: "When this weapon scores a Critical Hit, the target is Stunned until the start of your next turn.",
  },
  {
    name: "Electrowave",
    description: "When you attack, also make an attack against each target in the listed distance directly behind the primary target. This weapon is also Electrified.",
  },
  {
    name: "Loading",
    description: "After firing this weapon, reloading it requires a Bonus Action.",
  },
  {
    name: "Stun Rounds",
    description: "This weapon may make nonlethal attacks at half its normal range. These attacks deal normal damage, but a creature reduced to 0 HP is rendered Unconscious rather than killed.",
  },
];

export type WeaponCategory = "lightsaber" | "blaster" | "vibroweapon";

export interface Weapon {
  id: string;
  name: string;
  category: WeaponCategory;
  damage: string;
  range?: string;
  properties: string[];
  modificationSlots: number;
  notes?: string;
  price?: number;
}

export const weapons: Weapon[] = [
  // ── Lightsabers ──────────────────────────────────────────────────────────
  {
    id: "lightsaber",
    name: "Lightsaber",
    category: "lightsaber",
    damage: "1d8 (1d10 Versatile)",
    properties: ["Versatile", "Melting", "Finesse", "Luminous"],
    price: 9000,
    modificationSlots: 4,

  },

  {
    id: "saberstaff",
    name: "Saberstaff",
    category: "lightsaber",
    damage: "1d6",
    properties: ["Melting", "Finesse", "Luminous", "Double Strike"],
    price: 11000,
    modificationSlots: 4,

  },

  {
    id: "lightpike",
    name: "Lightpike",
    category: "lightsaber",
    damage: "1d10",
    properties: ["Melting", "Finesse", "Luminous", "Heavy", "Reach", "Two-Handed"],
    price: 10000,
    modificationSlots: 4,

  },

  {
    id: "shoto",
    name: "Shoto",
    category: "lightsaber",
    damage: "1d6",
    properties: ["Melting", "Finesse", "Luminous", "Light"],
    price: 7500,
    modificationSlots: 2,

  },

  {
    id: "crossguard-saber",
    name: "Crossguard Saber",
    category: "lightsaber",
    damage: "1d12",
    properties: ["Melting", "Luminous", "Heavy", "Two-Handed"],
    price: 12000,
    modificationSlots: 4,

  },

  // ── Blasters ─────────────────────────────────────────────────────────────
  {
      id: "blaster-pistol",
    name: "Blaster Pistol",
    category: "blaster",
    damage: "1d4",
    range: "30/60 ft",
    properties: ["Light", "Stun Rounds"],
    price: 3500,
    modificationSlots: 2,
  },
  {
    id: "shatter-pistol",
    name: "Shatter Pistol",
    category: "blaster",
    damage: "1d6",
    range: "15/30 ft",
    properties: ["Light"],
    price: 4000,
    modificationSlots: 2,
  },
  {
    id: "blaster-rifle",
    name: "Blaster Rifle",
    category: "blaster",
    damage: "1d8",
    range: "150/600 ft",
    properties: ["Stun Rounds"],
    price: 6000,
    modificationSlots: 4,
  },

  {
    id: "disruptor-rifle",
    name: "Disruptor Rifle",
    category: "blaster",
    damage: "1d12",
    range: "25/900 ft",
    properties: ["Clumsy", "Disintegrator"],
    notes: "Heavy long-range precision weapon.",
    price: 11000,
    modificationSlots: 4,

  },

    {
    id: "shard-cannon",
    name: "Shard Cannon",
    category: "blaster",
    damage: "1d10",
    range: "20/50 ft",
    properties: [],
    notes: "Shotgun-style weapon.",
    price: 5500,
    modificationSlots: 4,

  },

  {
    id: "blaster-cannon",
    name: "Blaster Cannon",
    category: "blaster",
    damage: "1d10",
    range: "150/600 ft",
    properties: ["High Recoil"],
    notes: "Medium machine gun equivalent.",
    price: 13000,
    modificationSlots: 6,

  },

  {
    id: "auto-grenade-launcher",
    name: "Automatic Grenade Launcher",
    category: "blaster",
    damage: "1d8",
    range: "60/100 ft",
    properties: ["Blast (5 ft)", "High Recoil"],
    price: 12000,
    modificationSlots: 6,

  },

  {
    id: "micro-grenade-launcher",
    name: "Micro-Grenade Launcher",
    category: "blaster",
    damage: "1d6",
    range: "50/80 ft",
    properties: ["Blast (5 ft)"],
    price: 7500,
    modificationSlots: 4,

  },

  {
    id: "sonic-cannon",
    name: "Sonic Cannon",
    category: "blaster",
    damage: "1d12",
    range: "20 ft",
    properties: ["High Recoil", "Spread Shot (20 ft)"],
    notes: "Giga-shotgun. Forces a saving throw rather than an attack roll.",
    price: 15000,
    modificationSlots: 6,

  },

  {
    id: "bowcaster",
    name: "Bowcaster",
    category: "blaster",
    damage: "2d8",
    range: "60/100 ft",
    properties: ["High Recoil", "Loading"],
    price: 14000,
    modificationSlots: 6,
  },
  // ── Vibroweapons ─────────────────────────────────────────────────────────
  {
    id: "vibroknife",
    name: "Vibroknife",
    category: "vibroweapon",
    damage: "1d6",
    properties: ["Finesse", "Light", "Vibrocutter"],
    price: 800,
    modificationSlots: 2,

  },

  {
    id: "vibroaxe",
    name: "Vibroaxe",
    category: "vibroweapon",
    damage: "1d12",
    properties: ["Heavy", "Two-Handed", "Vibrocutter"],
    price: 1800,
    modificationSlots: 4,

  },

  {
    id: "vibrosword",
    name: "Vibrosword",
    category: "vibroweapon",
    damage: "1d8 (1d10 Versatile)",
    properties: ["Versatile", "Vibrocutter"],
    price: 2200,
    modificationSlots: 4,

  },

  {
    id: "vibropike",
    name: "Vibropike",
    category: "vibroweapon",
    damage: "1d10",
    properties: ["Heavy", "Reach", "Two-Handed", "Vibrocutter"],
    price: 2500,
    modificationSlots: 4,

  },

  {
    id: "electrostaff",
    name: "Electrostaff",
    category: "vibroweapon",
    damage: "1d8",
    properties: ["Reach", "Electrified"],
    price: 3000,
    modificationSlots: 4,

  },

  {
    id: "electrohammer",
    name: "Electrohammer",
    category: "vibroweapon",
    damage: "1d10",
    properties: ["Electrowave (5 ft)"],
    price: 3800,
    modificationSlots: 4,

  },

  {
    id: "electrodagger",
    name: "Electrodagger",
    category: "vibroweapon",
    damage: "1d4",
    properties: ["Finesse", "Light", "Electrified"],
    price: 1200,
    modificationSlots: 2,

  },

  {
    id: "electrobaton",
    name: "Electrobaton",
    category: "vibroweapon",
    damage: "1d6",
    properties: ["Finesse", "Light", "Electrified"],
    price: 1500,
    modificationSlots: 2,

  },

];

export interface WeaponModification {
  id: string;
  name: string;
  slots: number;
  cost: number;
  category: string;
  compatibility: string;
  description: string;
  weaponCategory?: WeaponCategory;
  requiresAny?: string[];
  excludes?: string[];
}

export const weaponModifications: WeaponModification[] = [
  {"id": "demolition-bolts", "name": "Demolition Bolts", "slots": 2, "cost": 6000, "category": "Blaster ammunition and emitters", "compatibility": "Blasters", "description": "Double damage dealt to terrain and objects, including Cover damaged on a miss through High Recoil, when comparing damage to the structural damage threshold.", "weaponCategory": "blaster"},
  {"id": "explosive-bolts", "name": "Explosive Bolts", "slots": 2, "cost": 8000, "category": "Blaster ammunition and emitters", "compatibility": "Blasters without Blast or Spread Shot", "description": "On a hit, all other creatures within 5ft of the target take 1d4 damage, including allies. If this weapon has Loading, they instead take its normal weapon damage.", "excludes": ["Blast", "Spread Shot"], "weaponCategory": "blaster"},
  {"id": "ion-converter", "name": "Ion Converter", "slots": 2, "cost": 6000, "category": "Blaster ammunition and emitters", "compatibility": "Blasters", "description": "Deal an additional 1d6 damage against Droids and Shields. Bonus damage against Shields does not carry over to HP unless the target is a Droid.", "weaponCategory": "blaster"},
  {"id": "stun-converter", "name": "Stun Converter", "slots": 1, "cost": 2000, "category": "Blaster ammunition and emitters", "compatibility": "Blasters without Stun Rounds, Blast, Spread Shot or Disintegrator", "description": "Grants the Stun Rounds property.", "excludes": ["Stun Rounds", "Blast", "Spread Shot", "Disintegrator"], "weaponCategory": "blaster"},
  {"id": "concussive-bolts", "name": "Concussive Bolts", "slots": 2, "cost": 5000, "category": "Blaster ammunition and emitters", "compatibility": "Blasters that make attack rolls", "description": "On a Critical Hit, push the target 10ft away from you.", "excludes": ["Spread Shot"], "weaponCategory": "blaster"},
  {"id": "incendiary-bolts", "name": "Incendiary Bolts", "slots": 1, "cost": 3000, "category": "Blaster ammunition and emitters", "compatibility": "Blasters", "description": "Ignite flammable objects and surfaces struck by this weapon. The GM determines resulting environmental hazards.", "weaponCategory": "blaster"},
  {"id": "disruptive-bolts", "name": "Disruptive Bolts", "slots": 3, "cost": 10000, "category": "Blaster ammunition and emitters", "compatibility": "Blasters that make attack rolls", "description": "On a Critical Hit against a Droid, it becomes Jammed until the start of your next turn.", "excludes": ["Spread Shot"], "weaponCategory": "blaster"},
  {"id": "extended-barrel", "name": "Extended Barrel", "slots": 1, "cost": 3000, "category": "Blaster hardware", "compatibility": "Blasters without Spread Shot", "description": "Increase normal and maximum range by 50%. This does not change the minimum range imposed by Clumsy or the area of Spread Shot.", "excludes": ["Spread Shot"], "weaponCategory": "blaster"},
  {"id": "suppressor", "name": "Suppressor", "slots": 1, "cost": 4000, "category": "Blaster hardware", "compatibility": "Blasters", "description": "Impose Disadvantage on auditory Perception checks made to detect this weapon being fired.", "weaponCategory": "blaster"},
  {"id": "expanded-dispersal", "name": "Expanded Dispersal", "slots": 3, "cost": 8000, "category": "Blaster hardware", "compatibility": "Blasters with Blast or Spread Shot", "description": "Increase the radius of Blast or length of Spread Shot by 5ft.", "requiresAny": ["Blast", "Spread Shot"], "weaponCategory": "blaster"},
  {"id": "fragmentation-emitter", "name": "Fragmentation Emitter", "slots": 1, "cost": 4000, "category": "Blaster hardware", "compatibility": "Blasters with Blast", "description": "Blast damage also affects destructible objects within its radius.", "requiresAny": ["Blast"], "weaponCategory": "blaster"},
  {"id": "repulsor-discharge", "name": "Repulsor Discharge", "slots": 2, "cost": 7000, "category": "Blaster hardware", "compatibility": "Blasters with Spread Shot", "description": "Creatures that fail their saving throw against Spread Shot are pushed 5ft away from you.", "requiresAny": ["Spread Shot"], "weaponCategory": "blaster"},
  {"id": "heavy-payload", "name": "Heavy Payload", "slots": 2, "cost": 7000, "category": "Blaster hardware", "compatibility": "Blasters with Loading", "description": "Deal an additional 1d8 damage against vehicles.", "requiresAny": ["Loading"], "weaponCategory": "blaster"},
  {"id": "containment-emitter", "name": "Containment Emitter", "slots": 1, "cost": 3000, "category": "Blaster hardware", "compatibility": "Blasters with Stun Rounds (native or from Stun Converter)", "description": "Double the normal duration of Unconsciousness inflicted through Stun Rounds.", "weaponCategory": "blaster"},
  {"id": "excavation-emitter", "name": "Excavation Emitter", "slots": 2, "cost": 6000, "category": "Lightsaber modifications", "compatibility": "Lightsabers with Melting", "description": "Increase Melting’s damage multiplier against terrain and objects from ×2 to ×3.", "requiresAny": ["Melting"], "weaponCategory": "lightsaber"},
  {"id": "phasing-emitter", "name": "Phasing Emitter", "slots": 2, "cost": 8000, "category": "Lightsaber modifications", "compatibility": "Lightsabers", "description": "As a Bonus Action, increase this Lightsaber’s melee reach by 5ft until the start of your next turn.", "weaponCategory": "lightsaber"},
  {"id": "concealed-emitter", "name": "Concealed Emitter", "slots": 1, "cost": 3000, "category": "Lightsaber modifications", "compatibility": "Lightsabers with Luminous", "description": "Reduce the radius of dim light emitted by Luminous from 15ft to 5ft.", "requiresAny": ["Luminous"], "weaponCategory": "lightsaber"},
  {"id": "magnetic-hilt", "name": "Magnetic Hilt", "slots": 1, "cost": 2000, "category": "Lightsaber modifications", "compatibility": "Lightsabers", "description": "Recall this Lightsaber into your hand from within 15ft as a Bonus Action, provided its path is unobstructed.", "weaponCategory": "lightsaber"},
  {"id": "unstable-crystal", "name": "Unstable Crystal", "slots": 2, "cost": 7000, "category": "Lightsaber modifications", "compatibility": "Lightsabers", "description": "On a Critical Hit, you may deal 1d6 damage to all other creatures within 5ft of the target, including allies.", "weaponCategory": "lightsaber"},
  {"id": "inhibiting-crystal", "name": "Inhibiting Crystal", "slots": 2, "cost": 8000, "category": "Lightsaber modifications", "compatibility": "Lightsabers", "description": "Creatures damaged by this Lightsaber regain half as much HP until the start of your next turn.", "weaponCategory": "lightsaber"},
  {"id": "bifurcating-emitter", "name": "Bifurcating Emitter", "slots": 2, "cost": 8000, "category": "Lightsaber modifications", "compatibility": "Lightsabers with Double Strike", "description": "When Double Strike hits both targets, both take an additional 1d4 damage.", "requiresAny": ["Double Strike"], "weaponCategory": "lightsaber"},
  {"id": "cortosis-weave", "name": "Cortosis Weave", "slots": 2, "cost": 8000, "category": "Vibroweapon and electroweapon modifications", "compatibility": "Vibroweapons and electroweapons", "description": "Deflecting attacks made with this weapon cannot trigger an immediate retaliatory attack.", "weaponCategory": "vibroweapon"},
  {"id": "weighted-construction", "name": "Weighted Construction", "slots": 2, "cost": 5000, "category": "Vibroweapon and electroweapon modifications", "compatibility": "Vibroweapons and electroweapons", "description": "On a Critical Hit, knock the target Prone if it is no larger than you.", "weaponCategory": "vibroweapon"},
  {"id": "extended-shaft", "name": "Extended Shaft", "slots": 2, "cost": 5000, "category": "Vibroweapon and electroweapon modifications", "compatibility": "Two-Handed vibroweapons and electroweapons without Reach", "description": "Grants the Reach property.", "requiresAny": ["Two-Handed"], "excludes": ["Reach"], "weaponCategory": "vibroweapon"},
  {"id": "powered-motor", "name": "Powered Motor", "slots": 2, "cost": 6000, "category": "Vibroweapon and electroweapon modifications", "compatibility": "Vibroweapons and electroweapons", "description": "Double damage dealt to terrain and objects.", "weaponCategory": "vibroweapon"},
  {"id": "ionized-edge", "name": "Ionized Edge", "slots": 2, "cost": 5000, "category": "Vibroweapon and electroweapon modifications", "compatibility": "Vibroweapons and electroweapons", "description": "Deal an additional 1d6 damage against Droids and Shields. Bonus damage against Shields does not carry over to HP unless the target is a Droid.", "weaponCategory": "vibroweapon"},
  {"id": "extended-discharge", "name": "Extended Discharge", "slots": 3, "cost": 8000, "category": "Vibroweapon and electroweapon modifications", "compatibility": "Vibroweapons and electroweapons with Electrowave", "description": "Increase the distance affected by Electrowave by 5ft.", "requiresAny": ["Electrowave"], "weaponCategory": "vibroweapon"},
  {"id": "concealed-construction", "name": "Concealed Construction", "slots": 1, "cost": 2500, "category": "General modifications", "compatibility": "All weapons", "description": "Gain Advantage on checks made to conceal this weapon during searches."},
  {"id": "biometric-lock", "name": "Biometric Lock", "slots": 1, "cost": 2000, "category": "General modifications", "compatibility": "All weapons", "description": "Unauthorized creatures cannot operate this weapon without bypassing its security."},
  {"id": "retention-mechanism", "name": "Retention Mechanism", "slots": 1, "cost": 2000, "category": "General modifications", "compatibility": "All weapons", "description": "Gain Advantage on checks and saving throws made to resist being disarmed."},
  {"id": "interception-matrix", "name": "Interception Matrix", "slots": 2, "cost": 6000, "category": "General modifications", "compatibility": "Weapons with Reach (native or granted by a compatible Modification)", "description": "Successful Opportunity Attacks with this weapon reduce the target’s movement speed by 10ft for the remainder of its turn."},
  {"id": "shield-dispersal", "name": "Shield Dispersal", "slots": 2, "cost": 7000, "category": "General modifications", "compatibility": "All weapons", "description": "When an attack depletes a target’s Shields, deal additional damage to its HP equal to the lesser of the excess damage and the number of Shields destroyed by that attack."},
];

export const weaponModificationRules = [
  { title: "Modification Slots", description: "Pistols and compact melee weapons generally have 2 slots, standard weapons 4, and High Recoil weapons 6. Use the capacity listed for each weapon. Installed Modifications cannot exceed its capacity. Each Modification may only be installed once on a weapon; compatible different Modifications may operate together." },
  { title: "Installation", description: "Modifications affect only the weapon in which they are installed. They may be installed, removed, or transferred between compatible weapons at an appropriate workshop." },
  { title: "Normal weapon damage", description: "Normal weapon damage includes the weapon’s base damage dice and applicable Ability Score modifier, without additional damage from Critical Hits or Class features. Additional damage dealt to creatures other than the original target through a Modification is not an additional attack or hit, cannot critically hit, and does not trigger Class features that activate on attacks or hits." },
  { title: "Stun Rounds", description: "Damage-dealing ammunition Modifications do not apply while using Stun Rounds." },
];

export function isWeaponModificationCompatible(weapon: Weapon, modification: WeaponModification): boolean {
  if (modification.slots > weapon.modificationSlots) return false;
  if (modification.weaponCategory && weapon.category !== modification.weaponCategory) return false;
  const has = (property: string) => weapon.properties.some(p => p === property || p.startsWith(property + " ("));
  if (modification.excludes?.some(has)) return false;
  if (modification.requiresAny && !modification.requiresAny.some(has)) return false;
  if (modification.id === "containment-emitter") return has("Stun Rounds") || (weapon.modificationSlots >= 2 && !["Blast", "Spread Shot", "Disintegrator"].some(has));
  if (modification.id === "interception-matrix") return has("Reach") || (weapon.modificationSlots >= 4 && ((weapon.category === "vibroweapon" && has("Two-Handed"))));
  return true;
}
