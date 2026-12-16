export type ArmorWeight = "Light" | "Medium" | "Heavy";

export interface Armor {
  id: string;
  name: string;
  weight: ArmorWeight;
  ac: string;
  modificationSlots: number;
  stealthDisadvantage: boolean;
  minimumStrength?: number;
  notes?: string;
  price?: number;
}

export const armors: Armor[] = [
  // ── Light ─────────────────────────────────────────────────────────────────
  {
    id: "combat-suit",
    name: "Combat Suit",
    weight: "Light",
    ac: "11 + Dex",
    modificationSlots: 2,
    stealthDisadvantage: true,
    price: 1000,

  },

  {
    id: "fiber-armor",
    name: "Fiber Armor",
    weight: "Light",
    ac: "12 + Dex",
    modificationSlots: 4,
    stealthDisadvantage: false,
    price: 3000,

  },

  {
    id: "advanced-combat-suit",
    name: "Advanced Combat Suit",
    weight: "Light",
    ac: "13 + Dex",
    modificationSlots: 6,
    stealthDisadvantage: false,
    price: 8000,

  },

  // ── Medium ────────────────────────────────────────────────────────────────
  {
    id: "mesh-armor",
    name: "Mesh Armor",
    weight: "Medium",
    ac: "13 + Dex (max +2)",
    modificationSlots: 4,
    stealthDisadvantage: false,
    price: 4000,

  },

  {
    id: "weave-armor",
    name: "Weave Armor",
    weight: "Medium",
    ac: "14 + Dex (max +2)",
    modificationSlots: 6,
    stealthDisadvantage: false,
    price: 6000,

  },

  {
    id: "light-beskar-armor",
    name: "Light Beskar Armor",
    weight: "Medium",
    ac: "15 + Dex (max +2)",
    modificationSlots: 8,
    stealthDisadvantage: false,
    price: 9000,

  },

  // ── Heavy ─────────────────────────────────────────────────────────────────
  {
    id: "plastoid-armor",
    name: "Plastoid Armor",
    weight: "Heavy",
    ac: "15",
    modificationSlots: 6,
    stealthDisadvantage: true,
    price: 5500,

  },

  {
    id: "durasteel-armor",
    name: "Durasteel Armor",
    weight: "Heavy",
    ac: "17",
    modificationSlots: 8,
    stealthDisadvantage: true,
    price: 9000,

  },

  {
    id: "composite-durasteel-armor",
    name: "Composite Durasteel Armor",
    weight: "Heavy",
    ac: "18",
    modificationSlots: 10,
    stealthDisadvantage: true,
    price: 13000,

  },

  {
    id: "heavy-beskar-armor",
    name: "Heavy Beskar Armor",
    weight: "Heavy",
    ac: "19",
    modificationSlots: 12,
    stealthDisadvantage: true,
    price: 18000,

  },

];

export interface ArmorModification {
  id: string;
  name: string;
  slots: number;
  cost: number;
  category: string;
  compatibility: string;
  description: string;
  armorWeight?: ArmorWeight;
}

export const armorModifications: ArmorModification[] = [
  {"id": "repulsorlift-assist", "name": "Repulsorlift Assist", "slots": 2, "cost": 5000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Double your maximum jumping distance and height."},
  {"id": "antigravity-generator", "name": "Antigravity Generator", "slots": 2, "cost": 6000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "While falling, you may choose to descend up to 30ft per turn instead of falling normally. Take no falling damage when landing using this effect. You may end this effect at any time."},
  {"id": "gravity-amplifier", "name": "Gravity Amplifier", "slots": 2, "cost": 5000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Gain Advantage on checks and saving throws to resist forced movement or being Grappled. If forced movement normally allows no save or check, make a Strength saving throw against the originating ability’s save DC; success prevents the forced movement. If no DC exists, the GM determines it."},
  {"id": "powered-servomotors", "name": "Powered Servomotors", "slots": 4, "cost": 8000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Gain Advantage on all Strength Saving Throws."},
  {"id": "kinetic-actuators", "name": "Kinetic Actuators", "slots": 1, "cost": 3000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Standing up from Prone costs no movement."},
  {"id": "traction-system", "name": "Traction System", "slots": 1, "cost": 3000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Gain Advantage on Athletics checks made to climb or maintain your footing, and on Saving Throws against slipping or losing your footing due to environmental effects."},
  {"id": "inertial-dampeners", "name": "Inertial Dampeners", "slots": 2, "cost": 5000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Reduce the distance you are forcibly moved by up to 15ft."},
  {"id": "stabilizing-struts", "name": "Stabilizing Struts", "slots": 2, "cost": 4000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "As a Bonus Action, deploy struts that allow you to remain standing and fight on any sufficiently solid surface, regardless of orientation, including walls and ceilings. You cannot move along these surfaces while deployed. Retract them as a Bonus Action. This does not grant wall walking."},
  {"id": "electrified-plating", "name": "Electrified Plating", "slots": 2, "cost": 6000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Creatures attempting to Grapple you take 1d8 damage, whether the attempt succeeds or fails."},
  {"id": "retractable-spikes", "name": "Retractable Spikes", "slots": 2, "cost": 5000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Creatures you are Grappling take 1d8 damage at the start of your turn."},
  {"id": "grounding-circuit", "name": "Grounding Circuit", "slots": 3, "cost": 6000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Gain Advantage on Saving Throws against becoming Jammed or having your equipment Jammed. When an electrical or ion-based effect would cause you to become Stunned, you may use your Reaction to become Slowed instead for the original duration."},
  {"id": "anchoring-system", "name": "Anchoring System", "slots": 2, "cost": 5000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "As a Bonus Action, become immune to forced movement and being knocked Prone. Your movement speed becomes 0 until you disengage the system as a Bonus Action."},
  {"id": "reactive-plating", "name": "Reactive Plating", "slots": 3, "cost": 9000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "After resolving each incoming damage instance that deals at least 1 damage to your Shields or HP, gain stacking Resistance 2. This Resistance stacks with other sources of Resistance and resets to 0 at the start of your next turn. Damage reduced to 0 does not trigger this effect."},
  {"id": "impact-amplifiers", "name": "Impact Amplifiers", "slots": 2, "cost": 6000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Successfully Shoving a creature into a solid object deals 2d8 damage to it."},
  {"id": "reinforced-gauntlets", "name": "Reinforced Gauntlets", "slots": 1, "cost": 3000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Multiply your normal unarmed attack damage against objects and destructible terrain by 5. This does not increase damage against creatures or Vehicles."},
  {"id": "impact-transfer-system", "name": "Impact Transfer System", "slots": 3, "cost": 10000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "You take no falling damage. When landing on a destructible surface, deal three times the falling damage you would normally take to that surface (not to creatures). Make any normal Saving Throw to avoid falling Prone."},
  {"id": "interlocking-plating", "name": "Interlocking Plating", "slots": 3, "cost": 7000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "If you end your turn without moving, you provide Light Cover to other creatures against attacks and area effects originating from the opposite side of you. This lasts until you move or are forcibly moved. You do not gain this Cover yourself."},
  {"id": "momentum-amplifiers", "name": "Momentum Amplifiers", "slots": 2, "cost": 6000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "After moving at least 20ft in a straight line toward a creature, gain Advantage on your next Shove attempt against that creature during the same turn. On a successful Shove that pushes the creature, you may push it up to 10ft further than normal."},
  {"id": "recoil-transfer-system", "name": "Recoil Transfer System", "slots": 2, "cost": 5000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Once per turn, after firing a High Recoil weapon, you may move up to 10ft directly away from your target without expending movement. This movement does not provoke Opportunity Attacks."},
  {"id": "volatile-plating", "name": "Volatile Plating", "slots": 3, "cost": 8000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "When a creature within 5ft hits you with a melee attack, you may use your Reaction to deal 2d6 damage to that creature."},
  {"id": "acoustic-dampening", "name": "Acoustic Dampening", "slots": 2, "cost": 5000, "category": "Infiltration and concealment", "compatibility": "All armor", "description": "Impose Disadvantage on Perception checks relying exclusively on the sound of your movement. Does not remove armor’s Stealth penalty."},
  {"id": "concealed-compartments", "name": "Concealed Compartments", "slots": 1, "cost": 2500, "category": "Infiltration and concealment", "compatibility": "All armor", "description": "Gain Advantage on checks made to conceal small objects carried within your armor."},
  {"id": "transponder-masking", "name": "Transponder Masking", "slots": 1, "cost": 3000, "category": "Infiltration and concealment", "compatibility": "All armor", "description": "Your armor does not transmit identifying information to nearby electronic scanners."},
  {"id": "retractable-plating", "name": "Retractable Plating", "slots": 2, "cost": 5000, "category": "Infiltration and concealment", "compatibility": "Light Armor only", "description": "Conceal your armor beneath ordinary clothing while retaining its protection.", "armorWeight": "Light"},
  {"id": "thermal-regulation", "name": "Thermal Regulation", "slots": 1, "cost": 3000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Automatically succeed on Saving Throws against Exhaustion and other prolonged exposure effects caused by extreme environmental heat or cold. Does not protect against direct damage from fire, freezing attacks, lava or other damaging hazards."},
  {"id": "airtight-seals", "name": "Airtight Seals", "slots": 3, "cost": 10000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Gain all normal benefits of a Rebreather. Automatically succeed on Saving Throws against airborne poisons and toxins. Does not protect against injected or contact toxins, corrosive contact or vacuum decompression."},
  {"id": "load-distribution", "name": "Adaptive Suspension", "slots": 2, "cost": 5000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Moving across environmental Difficult Terrain, such as rubble, loose sand, mud or snow, does not cost additional movement. This does not negate movement penalties imposed by abilities or conditions, or secondary environmental hazards."},
  {"id": "radiation-shielding", "name": "Radiation Shielding", "slots": 2, "cost": 4000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Protects against environmental radiation."},
  {"id": "rescue-harness", "name": "Rescue Harness", "slots": 1, "cost": 3000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Carry one willing or Unconscious creature of your size or smaller on your back without occupying your hands."},
  {"id": "ballast-plating", "name": "Ballast Plating", "slots": 2, "cost": 3000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "You sink in liquids instead of floating and may walk along submerged solid surfaces at normal movement speed. You still require a means of breathing."},
  {"id": "blast-dampeners", "name": "Blast Dampeners", "slots": 4, "cost": 20000, "category": "Specialized protection", "compatibility": "All armor", "description": "Halve all incoming explosive damage, including direct and secondary damage from explosive weapons, grenades, mines, the Blast weapon property and environmental explosions. Apply this reduction before flat Resistance. Does not halve non-explosive area effects."},
  {"id": "cortosis-plating", "name": "Cortosis Plating", "slots": 4, "cost": 15000, "category": "Specialized protection", "compatibility": "All armor", "description": "Lightsaber attacks against you do not benefit from Melting’s attack roll bonus. Additionally, reduce incoming Lightsaber damage by 3 (minimum 0), after halving effects and before Shields or HP."},
];

export function isArmorModificationCompatible(armor: Armor, modification: ArmorModification): boolean {
  return modification.slots <= armor.modificationSlots && (!modification.armorWeight || armor.weight === modification.armorWeight);
}

export const armorModificationRules = [
  { title: "Modification Slots", description: "Installed Modifications cannot exceed the armor’s Modification Slot capacity. Each Modification may only be installed once per suit. Different compatible Modifications may operate simultaneously." },
  { title: "Installation", description: "Modifications affect only the armor in which they are installed, and only while it is worn. They may be installed, removed or transferred between compatible suits at an appropriate workshop." },
  { title: "Armor restrictions", description: "Modifications do not remove armor proficiency requirements or Stealth penalties, or any Strength requirements specified by the armor. Any specific compatibility restriction is listed with the Modification." },
  { title: "Resolving effects", description: "Damage dealt by an armor Modification is not a separate attack or hit, cannot critically hit, and does not independently trigger Class features that activate on attacks or hits. The GM adjudicates environmental effects and physical positioning when necessary." },
];
