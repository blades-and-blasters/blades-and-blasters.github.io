import { coreRules, conditions, enemyTraits, suppliesSystem, skills } from "./gameData";

interface RuleSection {
  title: string;
  content: string;
}

export const coreMechanics: RuleSection[] = [
  ...coreRules.filter((rule) => rule.title !== "Environmental Destruction").map((rule) => ({
    title: rule.title,
    content: rule.description,
  })),

  {
    title: "Ability Score Improvement (ASI)",
    content:
      "When you gain an ASI, you may increase one ability score by 2, or two ability scores by 1 each. No ability score can exceed 20 through this method unless a feature explicitly states otherwise.",
  },
  {
    title: "Advantage and Disadvantage",
    content:
      "When you have Advantage on a roll, roll 2d20 and take the higher result. When you have Disadvantage, roll 2d20 and take the lower result. If you have both Advantage and Disadvantage, they cancel out and you roll normally, regardless of how many sources of each you have.",
  },
  {
    title: "Gadget Slots and Inventory",
    content:
      "Gadget Slots determine how many gadgets you can carry on your person. Gadget Inventory is the total number of gadgets you can store (on your ship or in a safehouse). Gadget uses refresh on a supplied Long Rest. Equipped Gadgets may be swapped during a Long Rest or after one hour of downtime with access to stored Gadget Inventory; slot and inventory limits still apply.",
  },
  {
    title: "Short Rest vs. Long Rest",
    content:
      "A short rest is a period of at least one hour during which you do nothing more strenuous than eating, drinking, reading, and tending to wounds. A long rest is a period of at least 8 hours of sleep or light activity. A Short Rest restores HP to half maximum HP (rounded down) if below that amount, and grants specified Short Rest resource and ability recovery. A Long Rest consumes 1 Supplies per creature and restores full HP, resources and uses to their normal rest values, and removes two Exhaustion stacks. Without Supplies, a Long Rest grants only Short Rest benefits. Hit Dice are not an expendable resource.",
  },
  {
    title: "Collective Rolls",
    content:
      "When multiple characters collectively face a skill check, each player facing it must roll the requisite check. All checks must then be averaged, and that average roll, rounded down, compared to the DC. Saves are always rolled individually.",
  },
];

interface CombatSection {
  id: string;
  title: string;
  content: string;
}

export const combatRules: CombatSection[] = [
  {
    id: "cover",
    title: "Cover",
    content: `In general, combat should revolve heavily around cover and displacement. There are two grades of partial cover — Light Cover and Heavy Cover.

Light Cover covers you partially, or provides concealment. A car you're hiding behind, or a bush, provides Light Cover in different ways — but in either case you are less likely to be hit. Light Cover provides +2 to AC and saving throws against area effects.

Heavy Cover is solid objects that you can hide the vast majority of your body behind — the corner of a building, a structural pillar, etc. Heavy Cover provides +4 to AC and saving throws against area effects.

Total Cover completely obstructs line of sight; apply the normal Line of Sight and Exposure rules.`,
  },
  {
    id: "environmental-destruction",
    title: "Environmental Destruction",
    content: `${coreRules.find(rule => rule.title === "Environmental Destruction")!.description}

Do not track HP for ordinary terrain.

For example, a Standard barricade has a threshold of 20. A 19-damage attack does nothing; a 20-damage attack damages it, and a 40-damage attack destroys it outright. A second qualifying attack against a Damaged barricade destroys it.

Only assign thresholds to obstacles relevant to the encounter; treat a section of wall as an obstacle when appropriate, rather than an entire building. Destroyed terrain may leave rubble or other hazards. Siege Artillery is an example of an ability that already includes the explosive damage multiplier.

Creativity, both on the GM's part and on the party's part, is highly rewarded — if an approach is hard for you to think of, it's also probably hard for creatures in-universe to think of, and that might lead to unexpected benefits — but also unexpected consequences.`,
  },
  {
    id: "movement",
    title: "Movement in Combat",
    content: `Each creature has a movement speed that they can move each turn. Dashing doubles movement speed at the cost of your action. Moving through Difficult Terrain costs two feet of movement for every actual foot moved.

Movement is not risk-free. If you're engaged in melee, leaving an enemy's range without Disengaging will trigger an Opportunity Attack — a free melee attack against you as a reaction.

If a creature is forced to move (such as by Force Shove), it doesn't trigger opportunity attacks, and its movement terminates upon impacting a suitable surface.

You may move through the space of allied creatures, but can't end your turn there. Enemy and neutral creatures will not permit this unless you are at least two sizes bigger than them.`,
  },
  {
    id: "turn-structure",
    title: "Turn Structure",
    content: `Each creature has four types of actions: movement, actions, bonus actions, and reactions. By default every creature has one action, one bonus action, one reaction, and movement as specified by their character sheet.

Movement may be split up between your actions however you'd like. Bonus actions are quick things — using a bacta hypospray, pressing a button, drawing a weapon. Actions are the meat of your turn — firing your weapon, swinging your lightsaber, throwing a grenade.

Reactions may only happen outside of your turn, and refresh at the beginning of your next turn. They include opportunity attacks, deflecting blaster bolts, and similar effects.

You may also Ready actions — declare a trigger, and choose to delay your action until that trigger happens, then use your reaction to act.

Some abilities require an Attack to trigger rather than an Action. If you have Extra Attack, you may substitute one or more of your extra attacks for this ability.`,
  },
  {
    id: "attack-resolution",
    title: "Attack Resolution",
    content: `To make an attack, roll 1d20 + your attack modifier. If the result equals or exceeds the target's AC, the attack hits. On a hit, roll the weapon or ability's damage.

A natural 1 always misses regardless of modifiers. Every natural roll within the applicable Critical Hit range automatically hits regardless of AC.

On a critical hit (normally a 20, but may be expanded by certain abilities), roll all damage dice twice and add both results together.

Making a ranged attack while an enemy is able to make melee attacks against you forces you to roll at disadvantage.

Weapons have specified ranges. A blaster rifle with 150/600ft range fires normally within 150ft, and with disadvantage out to 600ft.`,
  },
  {
    id: "terrain",
    title: "Terrain",
    content: `Standing above your enemies is generally a good idea. Creatures with an elevation advantage of 5ft or more over their opponent gain +1 to hit and +10ft range for all ranged attacks, abilities, gadgets, and so on.

Falling from elevated terrain deals 1d6 damage for each 10 feet fallen, and requires a DC12 Dexterity save (increasing by 2 every 10 feet) to avoid falling prone.

See Prone in Conditions.`,
  },
  {
    id: "area-attacks",
    title: "Area Attacks",
    content: `If an ability specifies a radius, draw a circle with that radius centered on the source. A grenade explodes in a 10ft radius — draw a 10ft radius circle around the grenade and apply the effect to all targets within.

A cone extends the listed distance from its origin and is equally wide at its farthest edge. A 30-foot cone extends 30 feet and is 30 feet wide at its far edge.

A line is a 5ft wide line extending directly from source to target, affecting everything within.

Unless specifically stated otherwise, all area abilities affect all creatures within them, whether friend or foe.

If any portion of a creature's occupied space lies within an area, the creature is affected.`,
  },
  {
    id: "line-of-sight",
    title: "Line of Sight",
    content: `You cannot directly engage enemies who are not within your line of sight. If any corner of your model is targetable, all of you is treated as if it is — though cover may still apply.`,
  },
  {
    id: "exposure",
    title: "Exposure",
    content: `If you enter an enemy's line of sight at any point during your turn, that enemy remembers the position from which you were exposed until the start of your next turn.

Until then, that enemy may make ranged attacks against you using one position you occupied while you were within its line of sight, even if you have since moved out of sight.

Determine range and cover from that exposed position, not your current position. The attack represents the enemy firing while you were moving through the open, even though the roll is resolved later.

An enemy cannot use an exposed position it never had line of sight to.`,
  },
  {
    id: "death",
    title: "Death",
    content: `Two death mechanics trigger upon reaching 0 HP. Most NPCs (battle droids, random militiamen) die immediately. Important NPCs and player characters instead roll death saving throws — each turn, roll a d20. 10 and above is a success, 9 and below is a failure. Three successes mean the creature stabilizes and recovers to 1 HP in one hour. Three failures means death. 1s count as 2 failures, and 20s restore you to 1 HP.

If restored to consciousness by any means, gain one stack of Exhaustion; a supplied Long Rest removes two stacks.

Creatures may also choose to make non-lethal melee attacks (but not ranged). Declare it beforehand — instead of causing enemies to bleed out, they are knocked safely unconscious and regain consciousness in one hour. This does not incur Exhaustion.

Taking any damage while at 0 HP incurs one failed Death Saving Throw.`,
  },
  {
    id: "exhaustion",
    title: "Exhaustion",
    content: `Each stack of Exhaustion imposes a flat −2 modifier to the total of every roll, not each die (e.g. 4d6−4 with two stacks). Damage and healing cannot become negative. A Long Rest with Supplies removes two stacks.`,
  },
  {
    id: "initiative",
    title: "Initiative",
    content: `At the start of combat, each participating creature rolls 1d20 + Dex. All rolls are listed top to bottom, and combat proceeds in that order. Ties are broken by highest Dex score, then alphabetically.

All creatures roll one initiative roll, but some (such as certain bosses) may roll more than one, gaining multiple turns per round.

If one party achieves surprise on the other, the surprised creatures completely skip their first turn and cannot react at all until the second round of combat.`,
  },
  {
    id: "specific-vs-general",
    title: "Specific vs. General Rules",
    content: `When two rules come into conflict, the more specific rule always wins.`,
  },
  {
    id: "saving-throws",
    title: "Saving Throws",
    content: `When the situation calls for a saving throw, roll a d20 + the relevant saving throw modifier. If the result meets or exceeds the save DC, you succeed. Natural 1s automatically fail regardless of modifier, and natural 20s automatically succeed regardless of DC.

Save DCs are equal to 8 + Proficiency Bonus + relevant ability modifier.

In most cases, the effect will specify what a successful save grants. If it does not, a successful save means you suffer nothing from the effect.`,
  },
  {
    id: "damage",
    title: "Damage",
    content: `Damage reduces HP by the specified amount. Temporary HP is layered on top of HP and is depleted first. Temporary HP sources only add to Temporary HP, and healing only adds to HP.

Personal Shields are Temporary HP and expire after ten minutes unless their source specifies a different duration. They absorb damage before HP, are not restored by ordinary healing, and damage absorbed by them still counts as taking damage. Explicit Shield accumulation and caps override the normal non-stacking rule for identical effects. Starship Shields use separate rules. Damage categories are Blaster, Lightsaber and Other. Resistance X subtracts X from each incoming damage instance, to a minimum of 0, regardless of source, after save-based damage reduction and before Shields or HP. Immunity prevents applicable damage entirely.`,
  },
  {
    id: "healing",
    title: "Healing",
    content: `Healing restores HP up to your maximum, but does not overflow. Healing a creature at 0 HP immediately restores consciousness and ends its death saves.`,
  },
  {
    id: "concentration",
    title: "Concentration",
    content: `Jedi may learn and use only Light Side and Universal Force Abilities; Sith may learn and use only Dark Side and Universal Force Abilities. The Concentration tag is authoritative. You may concentrate on only one ability at a time. Concentrating may be ended at any time by the ability user's will, by the duration running out, by another Concentration ability being used, by falling unconscious, or by incoming damage.

Every time you take damage while Concentrating, roll a Constitution saving throw. The DC is equal to 10 or half of the incoming damage, whichever is higher.`,
  },
  {
    id: "stacking-effects",
    title: "Stacking Effects",
    content: `Identical buffs, debuffs and conditions refresh duration but do not stack, even from different sources. Different effects stack. Explicit stacking rules take precedence.`,
  },
  {
    id: "duration-rounding", title: "Duration and Rounding",
    content: `Unless explicitly stated otherwise, an effect lasting X turns expires at the start of the applying creature's Xth subsequent turn. Recurring effects with no other specified timing resolve at the start of the applying creature's turn. Round fractional results down unless a specific rule says otherwise.`,
  },
  {
    id: "standard-actions", title: "Standard Combat Actions",
    content: `Grapple: replace one melee attack; you need a free hand and a target in reach no more than one size larger. Contest your Athletics against the target's Strength (Athletics) or Dexterity (Athletics) check (its choice). On success it is Grappled. Escape requires an Action and the same contest. Moving a grappled creature halves your speed unless it is at least two sizes smaller. Release it freely.

Shove: replace one melee attack using the same size, reach and contested check as Grapple; on success push the target 5ft or knock it Prone.

Hide: use an Action and roll Stealth when the GM determines hiding is possible. Compare against opposing passive Perception or an active Perception check. You cannot hide from a creature that clearly sees you. See Hidden and Exposure.

Help: use an Action to grant an ally Advantage on its next relevant ability check before your next turn, or distract a target within 5ft to grant Advantage on the ally's first attack against it before your next turn.

Disengage: use an Action; your movement does not provoke Opportunity Attacks for the rest of your turn.

Unarmed Attack: make a proficient Strength-based melee attack dealing 1 + Strength modifier damage on a hit (minimum 0).

Two-Weapon Fighting: when you take the Attack Action and attack with a Light weapon held in one hand, you may use a Bonus Action to attack with a different Light weapon in the other hand. Do not add a positive ability modifier to the extra attack's damage unless a feature permits it. B&B permits eligible Light ranged weapons; normal weapon restrictions apply.`,
  },
  {
    id: "senses", title: "Senses and Exploration",
    content: `Darkvision: within its listed range, see in dim light as in bright light and darkness as dim light, without color in darkness. Blindsense: perceive creatures and objects within the specified range without relying on sight, including Invisible creatures. Carrying capacity and weight are GM discretion, as are Saving Throws and susceptibility for unattended electronic objects. Normal jumping uses movement: with a 10ft running start, long jump up to Strength score in feet or high jump up to 3 + Strength modifier feet; standing jumps cover half that distance. GM may call for checks when appropriate.`,
  },
  {
    id: "sizes",
    title: "Sizes",
    content: `Tiny creatures are less than 1×1ft
Small creatures are less than 3×3ft
Medium creatures are less than 5×5ft
Large creatures are less than 10×10ft
Huge creatures are less than 15×15ft`,
  },
];


// Reference surfaces share these accessors instead of maintaining mechanical copies.
export function combatRule(id: string): string {
  const rule = combatRules.find(entry => entry.id === id);
  if (!rule) throw new Error(`Unknown combat rule: ${id}`);
  return rule.content;
}
export function coreMechanic(title: string): string {
  const rule = coreMechanics.find(entry => entry.title === title);
  if (!rule) throw new Error(`Unknown core mechanic: ${title}`);
  return rule.content;
}
export const conditionDefinitions = conditions.map(condition => ({
  ...condition,
  // The Boss exception lives in the enemy trait data, not an independent condition definition.
  description: condition.name === "Stunned" ? `${condition.description} Boss: ${enemyTraits.find(trait => trait.id === "boss")!.description}` : condition.description,
}));
export const suppliesDefinition = `${suppliesSystem.description} Maximum carried: ${suppliesSystem.maxCarried}. Ship storage: ${suppliesSystem.shipStorage}. ${suppliesSystem.resupplyNote}`;
export const skillsByAbility = ["Strength", "Dexterity", "Constitution", "Intelligence", "Wisdom", "Charisma"].map(ability => ({ability, skills: skills.filter(skill => skill.ability === ability).sort((a,b)=>a.name.localeCompare(b.name))}));
