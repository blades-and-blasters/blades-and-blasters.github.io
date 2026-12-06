export interface Condition {
  name: string;
  description: string;
}

export const conditions: Condition[] = [
  {
    name: "Confused",
    description: "On each of its turns, the target rolls a d10 to determine behavior: 1 — moves in a random direction; 2–6 — takes no action and uses all movement to move in a random direction; 7–8 — makes a melee attack against a randomly determined creature within reach, or does nothing if no creature is in reach; 9–10 — acts normally.",
  },
  {
    name: "Mindbroken",
    description: "The target's mind is damaged for 1d4 days. It has Disadvantage on Wisdom saving throws and cannot have its mind read.",
  },
  {
    name: "Frozen",
    description: "The target's movement speed becomes 0 and it cannot take Reactions until the start of its next turn.",
  },
  {
    name: "Slowed",
    description: "The target has −2 AC and cannot take Bonus Actions.",
  },
  {
    name: "Stunned",
    description: "The target cannot take Actions, Bonus Actions, Reactions, or movement. Attacks against it automatically hit.",
  },
  {
    name: "Frightened",
    description: "A Frightened creature has Disadvantage on ability checks and attack rolls while the source of its fear is within line of sight, and it cannot willingly move closer to the source of its fear.",
  },
  {
    name: "Jammed",
    description: "The affected target's electronic systems are disabled. A Jammed weapon cannot be used to attack: Blasters and Lightsabers cannot fire or strike, while Vibroweapons and Electroweapons deal half damage. A Jammed Droid, vehicle, Gadget, or electronic system cannot use electronic actions or abilities until the condition ends.",
  },
];

export const coreRules = [
  {
    title: "Environmental Destruction",
    description: "Destructible terrain has three conditions: Healthy, Damaged and Destroyed. Assign a structural damage threshold based on its construction: Fragile 5 (windows, furniture); Light 10 (wooden doors, crates); Standard 20 (barricades, metal doors); Reinforced 30 (durasteel walls, reinforced bulkheads); Fortified 50 (bunker walls, blast doors). Compare each attack or damaging effect separately to the threshold after applying environmental damage modifiers. Damage below the threshold has no structural effect; damage at least equal to the threshold advances one condition; damage at least twice the threshold advances two conditions, stopping at Destroyed. Damage does not accumulate between attacks or effects. Explosions from grenades, rockets and artillery damage destructible Cover within their area. Explosives deal double damage to physical Cover for the threshold comparison, unless the ability already includes that multiplier. Other environmental damage modifiers apply normally. Effects limited to particular targets, such as the secondary damage from Blast or Explosive Bolts, affect objects only if another feature allows it. Healthy terrain provides normal Cover and functionality; Damaged terrain may provide reduced Cover or compromised functionality; Destroyed terrain provides neither. Reassess Cover and line of sight whenever terrain changes. Specific abilities that explicitly change or destroy terrain override these rules. The GM may designate indestructible structures. Creatures, combat Vehicles and speeders retain their own HP and AC.",
  },
  {
    title: "Resource Regeneration Timing",
    description: "Unless otherwise specified, all resource regeneration, venting, and passive gains occur at the end of a creature's turn.",
  },
];

export const specialRules = [
];

export interface SuppliesSystem {
  description: string;
  maxCarried: number;
  shipStorage: number;
  resupplyNote: string;
}

export const suppliesSystem: SuppliesSystem = {
  description: "Supplies are consumed during Long Rests to gain the full benefits of the rest.",
  maxCarried: 5,
  shipStorage: 50,
  resupplyNote: "Supplies are automatically replenished when entering a port, city, or other major market.",
};
