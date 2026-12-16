export interface Stance {
  name: string;
  description: string;
}

export interface FightingStyle {
  id: string;
  name: string;
  description: string;
  availableTo: string[];
}

export const fightingStyles: FightingStyle[] = [
  {
    id: "rifleman",
    name: "Rifleman",
    description: "Gain +2 to ranged weapon attack rolls against creatures from which you currently benefit from physical Cover. Determine Cover from your position when making the attack.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "defense",
    name: "Defense",
    description: "Gain +1 AC against attacks from creatures against which you currently benefit from physical Cover. This does not increase Saving Throws.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "heavy-weapon-fighting",
    name: "Heavy Weapon Fighting",
    description:
      "When rolling damage with a two-handed weapon, melee or ranged, you may reroll each damage die that rolls a 1 or 2 once, accepting the new result.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "two-weapon-fighting",
    name: "Two-Weapon Fighting",
    description: "Add your ability modifier to the damage of your offhand weapon attack when Two-Weapon Fighting.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "close-quarters-shooter",
    name: "Close Quarters Shooter",
    description:
      "You do not suffer Disadvantage on ranged attacks while within 5ft of a hostile creature. Ignore Light Cover and Heavy Cover within 15ft.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "skirmisher",
    name: "Skirmisher",
    description: "Once per turn, after hitting a creature with a weapon attack on your turn, the next 10ft of movement you take that turn does not provoke Opportunity Attacks. This does not remove Exposure.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "suppressor",
    name: "Suppressor",
    description: "Once per turn, when you damage a creature with a High Recoil weapon, you may reduce its movement speed by 10ft until the start of your next turn. For weapons with Spread Shot or Blast, choose only one damaged creature. Multiple applications of Suppressor do not stack.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "siege-gunner",
    name: "Siege Gunner",
    description: "When you deal weapon damage to destructible terrain, increase the resulting structural damage by 5 after applying environmental damage multipliers. This includes damage dealt to physical Cover by missed High Recoil attacks. Resolve the resulting damage using the normal Environmental Destruction thresholds.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "interceptor",
    name: "Interceptor",
    description: "While wielding a melee weapon, you may use your Reaction to make an Opportunity Attack with it against a creature that willingly enters its reach, in addition to the normal trigger when a creature leaves its reach. Disengage and other effects that prevent Opportunity Attacks still apply.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "bodyguard",
    name: "Bodyguard",
    description: "When an allied creature within 5ft of you is hit by an attack, you may use your Reaction to reduce the damage it takes from that attack by 1d6 + your Proficiency Bonus (minimum 0 damage taken).",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "brawler",
    name: "Brawler",
    description: "Your unarmed attacks deal 1d6 + your Strength modifier damage. Gain +2 to Athletics checks made to Grapple or Shove creatures.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "ambusher",
    name: "Ambusher",
    description: "During the first round of combat, your first successful weapon attack against a creature that has not yet taken its first turn deals an additional 2d6 damage.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "grenadier",
    name: "Grenadier",
    description: "Increase the throwing range of grenades by 15ft. When using a damaging grenade, you may choose to increase or decrease its radius by 5ft, to a minimum of 5ft. Friendly fire applies normally.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "duelist",
    name: "Duelist",
    description: "While wielding a one-handed melee weapon and no other weapon, gain +2 to melee weapon attack rolls.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "flanker",
    name: "Flanker",
    description: "Increase your critical range by 1 when making weapon attacks against Medium creatures that do not benefit from Cover against your attack.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "gadgeteer",
    name: "Combined Arsenal",
    description: "After damaging a creature with a weapon attack, increase your Gadget Saving Throw DC by 2 against that creature until the end of your current turn. This bonus does not stack with itself.",
    availableTo: ["Bounty Hunter"],
  },
];

export const lightsaberStances: Stance[] = [
  {
    name: "Shii-Cho",
    description: "The first Lightsaber attack you make against each creature on your turn gains +1 to its attack and damage rolls.",
  },
  {
    name: "Makashi",
    description: "When you hit a creature with a Lightsaber attack, gain +2 to subsequent Lightsaber attack rolls against that creature until the end of your next turn. This bonus does not stack with itself. This effect ends if you attack a different creature or miss the original target.",
  },
  {
    name: "Soresu",
    description: "While wielding a Lightsaber, gain +1 AC. If you move no more than 10ft during your turn, gain an additional +1 AC until the start of your next turn.",
  },
  {
    name: "Ataru",
    description: "Whenever you hit with a Lightsaber attack on your turn, gain 5ft of movement for that turn. If you have moved at least 20ft using your movement before making a Lightsaber attack, the first such attack to hit on that turn deals an additional 1d6 damage.",
  },
  {
    name: "Djem So",
    description: "When an enemy misses you with an attack, or you successfully deflect an attack, your next successful Lightsaber attack deals an additional 1d8 damage. This bonus does not stack with itself and expires at the end of your next turn.",
  },
  {
    name: "Niman",
    description: "After using a Force Ability that expends at least one Force Point, gain +2 to your next Lightsaber attack roll. After hitting with a Lightsaber attack, increase the range of your next Force Ability by 10ft. Each benefit expires at the end of your next turn and does not stack with itself.",
  },
  {
    name: "Vapaad",
    description: "Once per round, when you miss with a Lightsaber attack on your turn, you may use your Reaction to reroll the attack. You must use the new result.",
  },
];
