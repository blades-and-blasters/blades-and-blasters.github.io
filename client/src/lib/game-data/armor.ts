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
  {"id": "antigravity-generator", "name": "Antigravity Generator", "slots": 2, "cost": 6000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Halve your effective weight, including worn and carried equipment. This does not remove armor requirements."},
  {"id": "gravity-amplifier", "name": "Gravity Amplifier", "slots": 2, "cost": 5000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Double your effective weight. Gain Advantage on checks and saving throws to resist forced movement or being Grappled. If forced movement normally allows no save or check, make a Strength saving throw against the originating ability’s save DC; success prevents the forced movement. If no DC exists, the GM determines it."},
  {"id": "powered-servomotors", "name": "Powered Servomotors", "slots": 3, "cost": 8000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Double your lifting, carrying, pushing and dragging capacity."},
  {"id": "kinetic-actuators", "name": "Kinetic Actuators", "slots": 2, "cost": 5000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Standing up from Prone costs no movement."},
  {"id": "traction-system", "name": "Traction System", "slots": 1, "cost": 3000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Gain Advantage on Athletics checks made to climb or maintain your footing."},
  {"id": "inertial-dampeners", "name": "Inertial Dampeners", "slots": 2, "cost": 5000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Reduce the distance you are forcibly moved by up to 10ft."},
  {"id": "compression-frame", "name": "Compression Frame", "slots": 3, "cost": 7000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Count as one size category smaller when determining which spaces you can squeeze through."},
  {"id": "stabilizing-struts", "name": "Stabilizing Struts", "slots": 2, "cost": 4000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "As a Bonus Action, deploy struts that allow you to remain standing on surfaces otherwise too steep to stand on. Retract them as a Bonus Action."},
  {"id": "electrified-plating", "name": "Electrified Plating", "slots": 2, "cost": 6000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Creatures attempting to Grapple you take 1d8 damage."},
  {"id": "retractable-spikes", "name": "Retractable Spikes", "slots": 2, "cost": 5000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Creatures you are Grappling take 1d6 damage at the start of your turn."},
  {"id": "grounding-circuit", "name": "Grounding Circuit", "slots": 2, "cost": 6000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "When you would become Stunned through Electrified or Electrowave, you may use your Reaction to attempt a DC 14 Constitution saving throw. On a success, you become Slowed instead for the original duration. On a failure, you become Stunned as normal."},
  {"id": "anchoring-system", "name": "Anchoring System", "slots": 2, "cost": 5000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "As a Bonus Action, become immune to forced movement and being knocked Prone. Your movement speed becomes 0 until you disengage the system as a Bonus Action."},
  {"id": "reactive-plating", "name": "Reactive Plating", "slots": 3, "cost": 9000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "When you take damage from Blast or Spread Shot, creatures directly behind you take half damage from the same attack."},
  {"id": "impact-amplifiers", "name": "Impact Amplifiers", "slots": 2, "cost": 6000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Successfully Shoving a creature into a solid object deals 1d8 damage to it."},
  {"id": "reinforced-gauntlets", "name": "Reinforced Gauntlets", "slots": 1, "cost": 3000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Double damage dealt to objects and terrain through unarmed attacks."},
  {"id": "impact-transfer-system", "name": "Impact Transfer System", "slots": 3, "cost": 7000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "When landing on a destructible surface after falling, the surface also takes your falling damage."},
  {"id": "interlocking-plating", "name": "Interlocking Plating", "slots": 3, "cost": 7000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "While Prone, provide Light Cover to creatures directly behind you."},
  {"id": "momentum-amplifiers", "name": "Momentum Amplifiers", "slots": 2, "cost": 6000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "After moving at least 20ft in a straight line towards a creature, a successful Shove against that creature pushes it an additional 5ft."},
  {"id": "recoil-transfer-system", "name": "Recoil Transfer System", "slots": 2, "cost": 5000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "Once per turn, after firing a High Recoil weapon, you may move 5ft directly away from the target without expending movement."},
  {"id": "volatile-plating", "name": "Volatile Plating", "slots": 2, "cost": 5000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "When you take damage from a melee Critical Hit, both you and the attacker take an additional 1d8 damage."},
  {"id": "acoustic-dampening", "name": "Acoustic Dampening", "slots": 2, "cost": 5000, "category": "Infiltration and concealment", "compatibility": "All armor", "description": "Impose Disadvantage on Perception checks relying exclusively on the sound of your movement. Does not remove armor’s Stealth penalty."},
  {"id": "concealed-compartments", "name": "Concealed Compartments", "slots": 1, "cost": 2500, "category": "Infiltration and concealment", "compatibility": "All armor", "description": "Gain Advantage on checks made to conceal small objects carried within your armor."},
  {"id": "transponder-masking", "name": "Transponder Masking", "slots": 1, "cost": 3000, "category": "Infiltration and concealment", "compatibility": "All armor", "description": "Your armor does not transmit identifying information to nearby electronic scanners."},
  {"id": "retractable-plating", "name": "Retractable Plating", "slots": 2, "cost": 5000, "category": "Infiltration and concealment", "compatibility": "Light Armor only", "description": "Conceal your armor beneath ordinary clothing while retaining its protection.", "armorWeight": "Light"},
  {"id": "thermal-regulation", "name": "Thermal Regulation", "slots": 1, "cost": 3000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Protects against naturally occurring extreme temperatures."},
  {"id": "load-distribution", "name": "Load Distribution", "slots": 1, "cost": 2500, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Carried equipment does not impede your climbing or swimming capabilities."},
  {"id": "radiation-shielding", "name": "Radiation Shielding", "slots": 2, "cost": 4000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Protects against environmental radiation."},
  {"id": "rescue-harness", "name": "Rescue Harness", "slots": 1, "cost": 3000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "Carry a willing or Unconscious creature on your back without occupying your hands. Normal weight and movement restrictions still apply."},
  {"id": "ballast-plating", "name": "Ballast Plating", "slots": 2, "cost": 3000, "category": "Environmental and operational systems", "compatibility": "All armor", "description": "You sink in liquids instead of floating and may walk along submerged solid surfaces at half speed. You still require a means of breathing."},
  {"id": "blast-dampeners", "name": "Blast Dampeners", "slots": 2, "cost": 5000, "category": "Specialized protection", "compatibility": "All armor", "description": "Halve secondary damage taken from Blast and Explosive Bolts."},
  {"id": "cortosis-plating", "name": "Cortosis Plating", "slots": 3, "cost": 9000, "category": "Specialized protection", "compatibility": "All armor", "description": "Lightsaber attacks against you do not benefit from Melting’s attack roll bonus."},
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
