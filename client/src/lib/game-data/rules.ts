export interface Condition {
  name: string;
  description: string;
}

export const conditions: Condition[] = [
  { name: "Restrained", description: "Speed is 0 and cannot benefit from speed bonuses. Attacks against the creature have Advantage; its attacks and Dexterity saving throws have Disadvantage." },
  { name: "Grappled", description: "Speed is 0 and cannot benefit from speed bonuses. Ends if the grappler is incapacitated or the target leaves the grappler’s reach." },
  { name: "Incapacitated", description: "The creature cannot take Actions, Bonus Actions or Reactions." },
  { name: "Invisible", description: "Cannot be seen without a suitable sense or special ability; noise and tracks can reveal its location. Its attacks have Advantage and attacks against it have Disadvantage." },
  { name: "Hidden", description: "Unseen and unheard by a creature that has not detected you. Attacks against an unaware target have Advantage; attacks against you by creatures unable to see you have Disadvantage. Attacking reveals your location." },
  { name: "Blinded", description: "Cannot see and automatically fails checks requiring sight. Its attacks have Disadvantage; attacks against it have Advantage." },
  { name: "Unconscious", description: "Incapacitated, unable to move or speak, unaware of surroundings; drops held objects and falls Prone. Automatically fails Strength and Dexterity saving throws. Attacks against it have Advantage; hits from within 5ft are Critical Hits." },
  { name: "Prone", description: "Melee attacks against the creature have Advantage. Its own attacks have Disadvantage; other attacks against it from beyond 5ft have Disadvantage. Crawling costs twice normal movement; standing costs 10ft of movement (B&B-specific)." },
  { name: "Burning", description: "Take ongoing damage as specified by the source. Reapplying Burning refreshes its duration without adding another damage instance; use the stronger active damage effect. Removal follows the applying effect." },
  {
    name: "Disoriented",
    description: "A Disoriented creature may either move willingly or take an Action on its turn, but not both. It cannot take Bonus Actions or Reactions. Forced movement is unaffected.",
  },
  {
    name: "Frozen",
    description: "The target's movement speed becomes 0 and it cannot take Reactions.",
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
    description: "The affected target's electronic systems are disabled. Jammed Blasters and Lightsabers cannot be used to attack. Jammed Vibroweapons and Electroweapons may still attack, but deal half damage. A Jammed Droid, vehicle, Gadget, or electronic system cannot use electronic actions or abilities until the condition ends.",
  },
];

export const coreRules = [
  {
    title: "Environmental Destruction",
    description: "Destructible terrain has three conditions: Healthy, Damaged and Destroyed. Assign a structural damage threshold based on its construction: Fragile 5 (windows, furniture); Light 10 (wooden doors, crates); Standard 20 (barricades, metal doors); Reinforced 30 (durasteel walls, reinforced bulkheads); Fortified 50 (bunker walls, blast doors). Compare each attack or damaging effect separately to the threshold after applying environmental damage modifiers. Damage below the threshold has no structural effect; damage at least equal to the threshold advances one condition; damage at least twice the threshold advances two conditions, stopping at Destroyed. Damage does not accumulate between attacks or effects. Explosions from grenades, rockets and artillery damage destructible Cover within their area. Explosives deal double damage to physical Cover for the threshold comparison, unless the ability already includes that multiplier. Other environmental damage modifiers apply normally. Effects limited to particular targets, such as the secondary damage from Blast or Explosive Bolts, affect objects only if another feature allows it. Healthy terrain provides normal Cover and functionality; Damaged terrain may provide reduced Cover or compromised functionality; Destroyed terrain provides neither. Reassess Cover and line of sight whenever terrain changes. Specific abilities that explicitly change or destroy terrain override these rules. The GM may designate indestructible structures. Creatures, combat Vehicles and speeders retain their own HP and AC.",
  },
  {
    title: "Resource Regeneration Timing",
    description: "Unless otherwise specified, periodic resource regeneration, venting and passive gains occur at the end of a creature’s turn. Triggered Focus, Balance and Rage gains resolve after the triggering attack; Balance costs and Heat generation resolve after the ability. Determine threshold benefits before the triggering attack or ability.",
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
  description: "Each creature consumes 1 Supplies to gain full Long Rest benefits. Without Supplies, a Long Rest grants only Short Rest benefits.",
  maxCarried: 5,
  shipStorage: 50,
  resupplyNote: "Supplies are automatically replenished when entering a port, city, or other major market.",
};
