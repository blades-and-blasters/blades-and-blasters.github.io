export interface Talent {
  id: string;
  name: string;
  description: string;
}

export interface TalentTier {
  tier: number;
  /** Two talents to choose from at this tier */
  options: [Talent, Talent];
}

export interface TalentTree {
  id: string;
  name: string;
  /** Short flavour description of the tree's playstyle */
  description: string;
  /** Accent color key matching ClassAccent for styling */
  accent: string;
  tiers: TalentTier[];
}

export const talentTrees: TalentTree[] = [
  {
    id: "sentinel",
    name: "Sentinel",
    description: "A mobile duelist who harries enemies with relentless lightsaber pressure, controlling space through superior footwork and Force-enhanced speed.",
    accent: "blue",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "sentinel-t1-a",
            name: "",
            description: "Gain 10ft of movement.",
          },
          {
            id: "sentinel-t1-b",
            name: "",
            description: "After you hit with a Lightsaber attack, the target cannot take Reactions until the start of your next turn.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "sentinel-t2-a",
            name: "",
            description: "You may Disengage and Dash simultaneously as a Bonus Action.",
          },
          {
            id: "sentinel-t2-b",
            name: "",
            description: "If you move at least 30ft during your turn, gain +2 to Dexterity saving throws until the start of your next turn.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "sentinel-t3-a",
            name: "",
            description: "After landing a Lightsaber attack, gain 5ft of movement.",
          },
          {
            id: "sentinel-t3-b",
            name: "",
            description: "After making two Lightsaber attacks during the same turn, gain +2 to Dexterity saving throws until the start of your next turn.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "sentinel-t4-a",
            name: "",
            description: "Learn Force Leap if you do not already know it. It costs 0 Force Points, uses a Free Action, and may be used once per turn.",
          },
          {
            id: "sentinel-t4-b",
            name: "",
            description: "Gain +1 AC for every 20ft you move during your turn, lasting until the start of your next turn.",
          },
        ],
      },
    ],
  },
  {
    id: "guardian",
    name: "Guardian",
    description: "A stalwart defender who anchors the battlefield, protecting allies through deflection mastery, auras of resolve, and the indomitable presence of a true Jedi shield.",
    accent: "indigo",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "guardian-t1-a",
            name: "",
            description: "If you do not move during your turn, gain Defensive Ward for free until the start of your next turn.",
          },
          {
            id: "guardian-t1-b",
            name: "",
            description: "After you deflect a blaster attack, make a DC 14 Wisdom check. On a success, allies within 15ft gain +2 to attack rolls until the start of your next turn. This effect does not stack with itself.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "guardian-t2-a",
            name: "",
            description: "When Perfect Riposte triggers, you may use Saber Throw in place of its normal Lightsaber attack. This uses the same Reaction.",
          },
          {
            id: "guardian-t2-b",
            name: "",
            description: "After you hit a target with a Lightsaber attack, it has Disadvantage on attacks against creatures other than you until the start of your next turn.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "guardian-t3-a",
            name: "",
            description: "Perfect Riposte no longer requires a Reaction. You may use it up to twice between the start of your turn and the start of your next turn.",
          },
          {
            id: "guardian-t3-b",
            name: "",
            description: "After you use a Force Ability, allies within 15ft gain +2 to the saving throw DCs of their abilities until the start of your next turn.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "guardian-t4-a",
            name: "",
            description: "You may use your normal deflection and reflection rules against Gadget attacks and other targeted ability attacks that make attack rolls, in addition to blaster attacks.",
          },
          {
            id: "guardian-t4-b",
            name: "",
            description: "Learn Battle Meditation if you do not already know it. You may use it as a Bonus Action.",
          },
        ],
      },
    ],
  },
  {
    id: "sage",
    name: "Sage",
    description: "A Force philosopher who masters the Balance spectrum, drawing power from both extremes while seeking the clarity of the Centered state.",
    accent: "teal",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "sage-t1-a",
            name: "",
            description: "While Centered and in combat, gain 1 additional Force Point at the start of each of your turns.",
          },
          {
            id: "sage-t1-b",
            name: "",
            description: "The first time each turn you move out of Centered, retain the bonuses and penalties of your previous Balance tier until the start of your next turn.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "sage-t2-a",
            name: "",
            description: "While Centered, when you roll damage, you may reroll the damage dice and use either result.",
          },
          {
            id: "sage-t2-b",
            name: "",
            description: "At 56–70 Balance, the additional Force Ability damage becomes 1d8 instead of 1d6. At 30–44 Balance, the additional Lightsaber damage becomes 1d6 instead of 1d4.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "sage-t3-a",
            name: "",
            description: "While Centered, gain +2 AC.",
          },
          {
            id: "sage-t3-b",
            name: "",
            description: "While above 70 Balance, double the range of your Force Abilities. While below 30 Balance, increase your melee range by 5ft.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "sage-t4-a",
            name: "",
            description: "Force Abilities that normally require an Action may instead be used as a Bonus Action.",
          },
          {
            id: "sage-t4-b",
            name: "",
            description: "Double all bonuses granted by non-Centered Balance states.",
          },
        ],
      },
    ],
  },
  {
    id: "shadow",
    name: "Shadow",
    description: "A dual-natured Force user who draws power from the tension between Focus and Impulse, excelling in either disciplined calm or aggressive momentum.",
    accent: "purple",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "shadow-t1-a",
            name: "",
            description: "While Focus is greater than or equal to Impulse, gain Advantage on Stealth checks and leave no physical traces of your passage.",
          },
          {
            id: "shadow-t1-b",
            name: "",
            description: "While Impulse is greater than Focus, gain +2 to Lightsaber attack rolls.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "shadow-t2-a",
            name: "",
            description: "While Focus is greater than or equal to Impulse, you may sense whether a creature within 30ft is suspicious of you or concealing hostile intentions.",
          },
          {
            id: "shadow-t2-b",
            name: "",
            description: "While Impulse is greater than Focus, gain Advantage on Intimidation checks.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "shadow-t3-a",
            name: "",
            description: "While Focus is greater than or equal to Impulse, creatures cannot detect your presence through the Force unless they succeed on a Wisdom saving throw against your Force Ability DC.",
          },
          {
            id: "shadow-t3-b",
            name: "",
            description: "While Impulse is greater than Focus, Driven Strike uses 1d12 and Forceful Breach uses 1d10.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "shadow-t4-a",
            name: "",
            description: "While Focus is greater than or equal to Impulse, Cloak of Shadows costs 1 Focus and may be used as a Bonus Action.",
          },
          {
            id: "shadow-t4-b",
            name: "",
            description: "While Impulse is greater than Focus, up to two Impulse Abilities may modify the same attack.",
          },
        ],
      },
    ],
  },
  {
    id: "commando",
    name: "Commando",
    description: "An Energy Cell specialist who optimises their shot economy, punishes enemies through cover, and chains Overcharge effects into devastating barrages.",
    accent: "cyan",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "commando-t1-a",
            name: "",
            description: "The first Energy Cell ability you use each turn costs 1 fewer Energy Cell (minimum 1). This does not apply to Overcharges.",
          },
          {
            id: "commando-t1-b",
            name: "",
            description: "Overcharged shots ignore Half Cover and treat Three-Quarters Cover as Half Cover.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "commando-t2-a",
            name: "",
            description: "When you score a Critical Hit with an attack, regain 1 Energy Cell.",
          },
          {
            id: "commando-t2-b",
            name: "",
            description: "Overcharged shots ignore all Resistances.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "commando-t3-a",
            name: "",
            description: "The first Overcharged shot you use each turn costs 2 fewer Energy Cells (minimum 2).",
          },
          {
            id: "commando-t3-b",
            name: "",
            description: "Each Overcharged shot you use grants +2 damage to all targets of your future Overcharged shots until the end of your next turn. This stacks up to five times. Using another Overcharged shot before the duration ends refreshes the duration of all stacks.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "commando-t4-a",
            name: "",
            description: "Once per turn, when you hit with an attack that does not spend Energy Cells, regain 1 Energy Cell.",
          },
          {
            id: "commando-t4-b",
            name: "",
            description: "Each target hit by an Overcharged shot takes an additional 1d8 damage.",
          },
        ],
      },
    ],
  },
  {
    id: "vanguard",
    name: "Vanguard",
    description: "A living fortress who weaponises their Shields pool, turning punishment absorbed into offensive pressure and battlefield control.",
    accent: "sky",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "vanguard-t1-a",
            name: "",
            description: "While you have any Shields, gain +2 AC.",
          },
          {
            id: "vanguard-t1-b",
            name: "",
            description: "When you damage or target an enemy with an Energy Cell ability, reduce its movement speed by 10ft until the start of your next turn.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "vanguard-t2-a",
            name: "",
            description: "When enemy damage reduces your Shields to 0, halve any overflow damage and halve all further incoming damage until the start of your next turn.",
          },
          {
            id: "vanguard-t2-b",
            name: "",
            description: "Whenever you hit a target, you may push it 5ft if it is no more than two size categories larger than you.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "vanguard-t3-a",
            name: "",
            description: "While you have any Shields, allies within 10ft gain Half Cover. While Shield Pulse is active, they instead gain Three-Quarters Cover.",
          },
          {
            id: "vanguard-t3-b",
            name: "",
            description: "When an enemy attacks you, it must make a Constitution saving throw. On a failure, its movement speed is halved until the start of its next turn.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "vanguard-t4-a",
            name: "",
            description: "While you have any Shields, gain Resistance to all damage.",
          },
          {
            id: "vanguard-t4-b",
            name: "",
            description: "You may make ranged Opportunity Attacks when an enemy crosses from within 10ft of you to beyond 10ft of you.",
          },
        ],
      },
    ],
  },
  {
    id: "gunslinger",
    name: "Gunslinger",
    description: "A reactive duelist who punishes enemies for acting out of turn, chains reaction attacks into mobility, and rewards initiative with bonus damage.",
    accent: "pink",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "gunslinger-t1-a",
            name: "",
            description: "When you hit with a Reaction attack, the target cannot take Reactions or Bonus Actions for the rest of its turn.",
          },
          {
            id: "gunslinger-t1-b",
            name: "",
            description: "Against a target that has not yet acted this round, your weapon attacks deal an additional 1d6 damage. This does not apply to Reaction attacks.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "gunslinger-t2-a",
            name: "",
            description: "After making a Reaction attack, you may move 5ft without provoking Opportunity Attacks.",
          },
          {
            id: "gunslinger-t2-b",
            name: "",
            description: "After your first attack against a target during a turn, each additional attack against that target deals +2 damage.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "gunslinger-t3-a",
            name: "",
            description: "Gain one additional Reaction each round.",
          },
          {
            id: "gunslinger-t3-b",
            name: "",
            description: "Your first hit each round deals an additional 1d8 damage.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "gunslinger-t4-a",
            name: "",
            description: "Gain +2 to all attack and damage rolls made as part of a Reaction.",
          },
          {
            id: "gunslinger-t4-b",
            name: "",
            description: "After your first attack against a target during a turn, each additional attack against that target gains +2 to the attack roll.",
          },
        ],
      },
    ],
  },
  {
    id: "scoundrel",
    name: "Scoundrel",
    description: "A trap-setter who specialises in single-target present detonations, controlling the battlefield with smoke, debuffs, and precision explosive placement.",
    accent: "rose",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "scoundrel-t1-a",
            name: "",
            description: "You may remove all splash radius from a Present, making it affect only one target. If you do, add one additional damage die of the same size as the Present's normal damage die.",
          },
          {
            id: "scoundrel-t1-b",
            name: "",
            description: "Targets damaged by your Presents lose 10ft of movement speed until the start of your next turn.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "scoundrel-t2-a",
            name: "",
            description: "If a Present detonation damages only one target, that target has Disadvantage on all saving throws until the start of your next turn.",
          },
          {
            id: "scoundrel-t2-b",
            name: "",
            description: "Targets hit by your Presents suffer −2 to their next attack roll.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "scoundrel-t3-a",
            name: "",
            description: "If a Present damages only one target, you may push that target 10ft.",
          },
          {
            id: "scoundrel-t3-b",
            name: "",
            description: "After detonating a Present, your threat range for imposing Disadvantage on ranged attackers increases to 15ft until the start of your next turn.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "scoundrel-t4-a",
            name: "",
            description: "If you detonate a Present that affects only one target during your turn, gain Advantage on attack rolls against that target until the start of your next turn. When rolling damage against that target, you may reroll the damage roll and use either result.",
          },
          {
            id: "scoundrel-t4-b",
            name: "",
            description: "When you detonate a Present, you may also create a 10ft-radius smoke cloud that lasts for two turns.",
          },
        ],
      },
    ],
  },
  {
    id: "operative",
    name: "Operative",
    description: "A gadget-focused infiltrator who amplifies every piece of technology they carry, strikes from the shadows, and maintains concealment through superior technique.",
    accent: "green",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "operative-t1-a",
            name: "",
            description: "Whenever you complete a Short Rest, restore one expended use of one equipped Gadget that normally has multiple discrete uses. This cannot restore consumed Gadgets or increase a Gadget’s uses beyond its normal maximum.",
          },
          {
            id: "operative-t1-b",
            name: "",
            description: "Increase your Gadget Inventory by an amount equal to your Proficiency Bonus, without increasing your Gadget Slots. As an Action, you may exchange an equipped Gadget for an unequipped Gadget in your inventory, provided you do not exceed your Gadget Slots. Exchanging Gadgets does not restore their uses.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "operative-t2-a",
            name: "",
            description: "Increase all Gadget damage dice by one step.",
          },
          {
            id: "operative-t2-b",
            name: "",
            description: "You may Hide as a Bonus Action. If you are behind Three-Quarters Cover or Full Cover, gain Advantage on the check.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "operative-t3-a",
            name: "",
            description: "Once per turn, when a creature takes damage from one of your Gadgets, you may force it to make a Constitution saving throw. On a failure, you and your allies gain Advantage on attacks against that creature until the start of your next turn.",
          },
          {
            id: "operative-t3-b",
            name: "",
            description: "You may use Intelligence instead of Charisma for Deception checks.\n\nWhen you have established a cover identity supported by fabricated credentials, intercepted information, recorded voices, or other evidence, gain Advantage on Deception checks made to maintain that identity.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "operative-t4-a",
            name: "",
            description: "Gain one additional Bonus Action on each of your turns. This Bonus Action may only be used to activate a Gadget. You remain limited to one Gadget Sequence per turn.",
          },
          {
            id: "operative-t4-b",
            name: "",
            description: "Once per Short Rest, when you are detected while Hidden, you may use your Reaction to activate one equipped, non-damaging Gadget that normally requires an Action or Bonus Action.\n\nYou may then move up to half your movement speed without provoking Opportunity Attacks and attempt to Hide, provided you meet the normal requirements for doing so.\n\nThe Gadget expends its normal uses.",
          },
        ],
      },
    ],
  },
  {
    id: "sniper",
    name: "Sniper",
    description: "A long-range specialist who turns Targeting Visor into a force-multiplier for the whole squad, punishes impaired targets, and maximises the power of Steady Aim.",
    accent: "lime",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "sniper-t1-a",
            name: "",
            description: "Gain Targeting Visor without requiring a Gadget Slot, along with one additional memory chip. Additional memory chips still require Gadget Slots. You may grant the benefits of Targeting Visor to up to two allies within 200ft.",
          },
          {
            id: "sniper-t1-b",
            name: "",
            description: "While Steady Aim is active, your attacks ignore Half Cover.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "sniper-t2-a",
            name: "",
            description: "You always know the location of targets studied by Targeting Visor while they remain within 900ft. This lasts for 10 minutes.",
          },
          {
            id: "sniper-t2-b",
            name: "",
            description: "When you hit a target, reduce its movement speed by 10ft until the start of your next turn.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "sniper-t3-a",
            name: "",
            description: "As an Action, grant Advantage to all allies within 50ft against targets marked by Targeting Visor for one turn.",
          },
          {
            id: "sniper-t3-b",
            name: "",
            description: "Gain Advantage on attack rolls against targets with reduced movement speed.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "sniper-t4-a",
            name: "",
            description: "Targeting Visor also reveals the target's abilities, current HP, armor, weapons, and ability scores. Double all combat bonuses granted by Targeting Visor.",
          },
          {
            id: "sniper-t4-b",
            name: "",
            description: "Double the attack-roll bonus granted by Steady Aim. While Steady Aim is active, your attacks may pass through up to 5ft of solid material.",
          },
        ],
      },
    ],
  },
  {
    id: "powertech",
    name: "Powertech",
    description: "A droid commander who enhances their Companion Droid into a combat asset, amplifies gadget effectiveness, and punishes enemies who show fear.",
    accent: "yellow",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "powertech-t1-a",
            name: "",
            description: "Your Companion Droid gains +2 AC.",
          },
          {
            id: "powertech-t1-b",
            name: "",
            description: "After you personally use a Gadget, reduce the next instance of damage you take before the start of your next turn by your Proficiency Bonus. Gadgets used by your Companion Droid do not trigger this effect.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "powertech-t2-a",
            name: "",
            description: "Your Companion Droid gains the Help Action, which it may use on its turn to grant Advantage on an ally's next attack roll or ability check.",
          },
          {
            id: "powertech-t2-b",
            name: "",
            description: "Gain +2 to attack and damage rolls against enemies currently affected by a Gadget. An enemy qualifies if it is currently suffering an ongoing harmful effect from a Gadget used by you or one of your Companion Droids, such as a condition, ongoing damage, penalties to rolls or statistics, or restrictions on movement or actions. Damage already resolved, tracking, surveillance, and other purely informational effects do not qualify.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "powertech-t3-a",
            name: "",
            description: "If your Companion Droid is carrying a weapon, it may use its Reaction to fire at an incoming projectile within the weapon's range. Treat the projectile as AC 12. On a hit, the projectile is destroyed and its attack is negated.",
          },
          {
            id: "powertech-t3-b",
            name: "",
            description: "Enemies have Disadvantage on saving throws against your Gadgets.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "powertech-t4-a",
            name: "",
            description: "Your Companion Droid rolls its own Initiative and may act on its turn without requiring your Bonus Action to command it.",
          },
          {
            id: "powertech-t4-b",
            name: "",
            description: "The first time each turn you hit an enemy affected by a Gadget, the attack is a Critical Hit. An enemy qualifies if it is currently suffering an ongoing harmful effect from a Gadget used by you or one of your Companion Droids, such as a condition, ongoing damage, penalties to rolls or statistics, or restrictions on movement or actions. Damage already resolved, tracking, surveillance, and other purely informational effects do not qualify.",
          },
        ],
      },
    ],
  },
  {
    id: "mercenary",
    name: "Mercenary",
    description: "A Heat-management specialist who pushes their arsenal to the limit, thriving in the danger zone above 80 Heat and turning Overheat from a liability into a weapon.",
    accent: "orange",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "mercenary-t1-a",
            name: "",
            description: "Gain one additional use of Emergency Vent per Long Rest.",
          },
          {
            id: "mercenary-t1-b",
            name: "",
            description: "While above 80 Heat, gain +2 to Arsenal Ability attack rolls.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "mercenary-t2-a",
            name: "",
            description: "Increase all of your self-damage Heat thresholds by 10.",
          },
          {
            id: "mercenary-t2-b",
            name: "",
            description: "While above 80 Heat, whenever you use an Arsenal Ability, you may reroll one of its damage dice and use either result.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "mercenary-t3-a",
            name: "",
            description: "While above 80 Heat, you may double your passive Heat venting rate.",
          },
          {
            id: "mercenary-t3-b",
            name: "",
            description: "While Overheated, gain one additional attack on each of your turns.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "mercenary-t4-a",
            name: "",
            description: "Emergency Vent refreshes on a Short Rest instead of a Long Rest.",
          },
          {
            id: "mercenary-t4-b",
            name: "",
            description: "Overheating no longer disables your abilities. While Overheated, take 4d8 damage at the start of each of your turns and add one additional damage die to all Arsenal Abilities. Your Heat may increase beyond its normal maximum until vented or otherwise reduced.",
          },
        ],
      },
    ],
  },
  {
    id: "marauder",
    name: "Marauder",
    description: "A relentless Sith warrior who feeds on carnage, building momentum through kills and unleashing devastating power while Channeling Hatred.",
    accent: "red",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "marauder-t1-a",
            name: "",
            description: "When you reduce a creature to 0 HP, gain an additional 15 Rage.",
          },
          {
            id: "marauder-t1-b",
            name: "",
            description: "While Channeling Hatred, Rage abilities cost 10 less Rage.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "marauder-t2-a",
            name: "",
            description: "When you reduce a creature to 0 HP, increase your Critical Hit range by 1 for two turns. Further kills refresh the duration.",
          },
          {
            id: "marauder-t2-b",
            name: "",
            description: "While Channeling Hatred, your damage ignores all Resistances.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "marauder-t3-a",
            name: "",
            description: "When you reduce a creature to 0 HP, deal double damage to Shields until the end of your next turn.",
          },
          {
            id: "marauder-t3-b",
            name: "",
            description: "While Channeling Hatred, increase your melee range by 5ft.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "marauder-t4-a",
            name: "",
            description: "When you reduce a creature to 0 HP, all enemies within 10ft of you take damage equal to your level.",
          },
          {
            id: "marauder-t4-b",
            name: "",
            description: "While Channeling Hatred, your Lightsaber attacks deal +1 damage for each enemy within 10ft of you.",
          },
        ],
      },
    ],
  },
  {
    id: "juggernaut",
    name: "Juggernaut",
    description: "An unstoppable Sith juggernaut who grows more dangerous as enemies strike it, shrugging off punishment and retaliating with overwhelming force.",
    accent: "orange",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "juggernaut-t1-a",
            name: "",
            description: "Reduce the first instance of damage you take each turn by 1d6.",
          },
          {
            id: "juggernaut-t1-b",
            name: "",
            description: "Each time you take damage, increase all damage you deal by 1 until the end of your next turn.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "juggernaut-t2-a",
            name: "",
            description: "While Channeling Hatred, reduce damage you take from area-of-effect abilities, items, and Gadgets by 1d6.",
          },
          {
            id: "juggernaut-t2-b",
            name: "",
            description: "Gain an additional 5 Rage each time you are hit.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "juggernaut-t3-a",
            name: "",
            description: "While Channeling Hatred, treat Critical Hits against you as normal hits.",
          },
          {
            id: "juggernaut-t3-b",
            name: "",
            description: "If at least two attacks target you during a turn, gain Extra Attack for one round.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "juggernaut-t4-a",
            name: "",
            description: "While Channeling Hatred, you ignore Difficult Terrain and gain Advantage on saving throws against effects that would alter your movement. If a movement-altering effect does not allow a saving throw, you are immune to that effect.",
          },
          {
            id: "juggernaut-t4-b",
            name: "",
            description: "After taking damage, all of your abilities and Lightsaber attacks also affect all valid targets within 5ft of the primary target until the end of your next turn.",
          },
        ],
      },
    ],
  },
  {
    id: "alchemist",
    name: "Alchemist",
    description: "A Sith Alchemist who pushes the boundaries of mutation, enhancing both themselves and their Alchemical Horror to terrifying extremes.",
    accent: "green",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "alchemist-t1-a",
            name: "",
            description: "Immediately gain one personal Mutagenic Ability. Whenever your Alchemical Horror gains selections from Mutagenic Evolution, gain half as many selections, rounded down, to apply to yourself. The normal personal mutation restrictions apply.",
          },
          {
            id: "alchemist-t1-b",
            name: "",
            description: "Your Alchemical Horror gains +10ft movement speed.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "alchemist-t2-a",
            name: "",
            description: "Gain one personal Mutagenic Ability or an eligible personal Mutagenic Overload. Your personal Mutagenic Abilities deal an additional 1d8 damage.",
          },
          {
            id: "alchemist-t2-b",
            name: "",
            description: "Your Alchemical Horror adds an additional 1d6 damage to every damage instance it causes.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "alchemist-t3-a",
            name: "",
            description: "Gain one personal Mutagenic Ability or an eligible personal Mutagenic Overload. Gain +2 to Intimidation checks for each Mutagenic Ability you have selected for yourself.",
          },
          {
            id: "alchemist-t3-b",
            name: "",
            description: "Your Alchemical Horror gains Extra Attack.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "alchemist-t4-a",
            name: "",
            description: "While in combat, regain 2d8 HP at the start of each of your turns.",
          },
          {
            id: "alchemist-t4-b",
            name: "",
            description: "When your Alchemical Horror reduces an enemy to 0 HP, it gains one additional Action. This can occur only once per turn.",
          },
        ],
      },
    ],
  },
  {
    id: "sorcerer",
    name: "Sorcerer",
    description: "A Sith Sorcerer who bends the Force to its breaking point, amplifying Power Overcharge to devastating effect and reshaping the very nature of their abilities.",
    accent: "purple",
    tiers: [
      {
        tier: 1,
        options: [
          {
            id: "sorcerer-t1-a",
            name: "",
            description: "Increase the damage granted by each Force Point spent on Power Overcharge by 1.",
          },
          {
            id: "sorcerer-t1-b",
            name: "",
            description: "Increase the range of all Force Abilities by 15ft.",
          },
        ],
      },
      {
        tier: 2,
        options: [
          {
            id: "sorcerer-t2-a",
            name: "",
            description: "Force Ability attack rolls benefiting from Power Overcharge increase their Critical Hit range by 1.",
          },
          {
            id: "sorcerer-t2-b",
            name: "",
            description: "Your Force Abilities ignore Half Cover and treat Three-Quarters Cover as Half Cover.",
          },
        ],
      },
      {
        tier: 3,
        options: [
          {
            id: "sorcerer-t3-a",
            name: "",
            description: "When you spend at least 4 Force Points on Power Overcharge, affected enemies must make a Constitution saving throw. On a failure, they are Stunned until the start of your next turn.",
          },
          {
            id: "sorcerer-t3-b",
            name: "",
            description: "Once per effect, when a creature succeeds on a saving throw to end one of your effects, force it to reroll the saving throw and use the new result.",
          },
        ],
      },
      {
        tier: 4,
        options: [
          {
            id: "sorcerer-t4-a",
            name: "",
            description: "You may spend up to 2 additional Force Points on Power Overcharge beyond your normal Proficiency Bonus limit. For each Force Point spent beyond that limit, take 1d8 damage after the ability resolves. This damage cannot be reduced or prevented.",
          },
          {
            id: "sorcerer-t4-b",
            name: "",
            description: "Twice per Long Rest, when using a Force Ability, you may change its area: single-target abilities become a 5ft-wide line with a length equal to the ability's normal range; cones become circles with a radius equal to half the cone's range, centered at a point within 60ft; circles become cones with a range equal to twice the circle's radius.",
          },
        ],
      },
    ],
  },
];
