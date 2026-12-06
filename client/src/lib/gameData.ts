// =============================================================================
// GAME DATA — Blades & Blasters
// Blades & Blasters design system
// All game content is stored here. Edit this file to update the rulebook.
// =============================================================================

export type ClassAccent =
  | "blue"
  | "teal"
  | "red"
  | "amber"
  | "green"
  | "orange"
  | "cyan"
  | "yellow"
  | "purple"
  | "pink";

export interface ClassResource {
  name: string;
  description: string;
  maxValue?: number | string;
  recharge?: string;
}

export interface LevelFeature {
  level: number;
  name: string;
  description: string;
  type?: "passive" | "active" | "asi" | "subclass" | "resource";
  actionType?: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  saveType?: string;
  duration?: string;
  trigger?: string;
  target?: string;
}

export interface MutagenicAbility {
  id: string;
  name: string;
  description: string;
  overload: string;
}

export interface SniperGadget {
  id: string;
  name: string;
  slots: number;
  uses?: number;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
}

export interface OperativeGadget {
  id: string;
  name: string;
  slots: number;
  uses?: string;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
}

export interface CommandoShot {
  id: string;
  name: string;
  cost: string;
  description: string;
  overcharge?: string;
}
export interface VanguardAbility {
  id: string;
  name: string;
  cost: string;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
  overcharge?: string;
}
export interface ScoundrelPresent {
  id: string;
  name: string;
  cost: string;
  description: string;
}
export interface MercenaryAbility {
  id: string;
  name: string;
  heatCost: number;
  description: string;
  tier50?: string;
  tier70?: string;
  noAction?: boolean;
}
export interface DroidChassis {
  id: string;
  name: string;
  hitDie: string;
  ac: number;
  size: string;
  movement: string;
  proficiency: string;
  stats: { str: number; dex: number; con: number; int: number; wis: number; cha: number };
}
export interface Subclass {
  id: string;
  name: string;
  parentClass: string;
  description: string;
  playstyle?: string;
  chooseIf?: string;
  classResource?: ClassResource;
  features: LevelFeature[];
  /** Optional pool of selectable abilities (e.g. Alchemist mutagenic abilities) */
  mutagenicAbilities?: MutagenicAbility[];
  /** Sniper-exclusive gadgets with action economy */
  sniperGadgets?: SniperGadget[];
  /** Operative-exclusive gadgets with action economy */
  operativeGadgets?: OperativeGadget[];
  /** Commando selectable shots */
  commandoShots?: CommandoShot[];
  /** Vanguard selectable abilities */
  vanguardAbilities?: VanguardAbility[];
  /** Scoundrel selectable presents */
  scoundrelPresents?: ScoundrelPresent[];
  /** Mercenary selectable arsenal abilities */
  mercenaryAbilities?: MercenaryAbility[];
  /** Powertech droid chassis options */
  droidChassis?: DroidChassis[];
  /** Marauder selectable Channel Hatred abilities */
  marauderAbilities?: MarauderAbility[];
  /** Juggernaut selectable Channel Hatred abilities */
  juggernautAbilities?: JuggernautAbility[];
}

export interface MarauderAbility {
  id: string;
  name: string;
  rageCost: number;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
  overcharge?: string;
}
export interface JuggernautAbility {
  id: string;
  name: string;
  rageCost: number;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
  overcharge?: string;
}
export interface CharacterClass {
  id: string;
  name: string;
  accent: ClassAccent;
  tagline: string;
  description: string;
  playstyle?: string;
  hitDie: string;
  armorProficiencies: string[];
  weaponProficiencies: string[];
  savingThrows: string[];
  skills: {
    choose: number;
    from: string[];
  };
  spellcastingAbility?: string;
  resources: ClassResource[];
  features: LevelFeature[];
  subclasses: Subclass[];
}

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
    description: "Gain +1 AC.",
    availableTo: ["Trooper", "Bounty Hunter"],
  },
  {
    id: "heavy-weapon-fighting",
    name: "Heavy Weapon Fighting",
    description:
      "When rolling damage with a two-handed weapon, melee or ranged, you may reroll damage dice that roll a 1 or 2.",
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
      "You do not suffer Disadvantage on ranged attacks while within 5ft of a hostile creature. Ignore Half Cover and Three-Quarters Cover within 15ft.",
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
    name: "Gadgeteer",
    description: "Gain +2 to attack and damage rolls made with Gadgets.",
    availableTo: ["Bounty Hunter"],
  },
];

export type ForceAlignment = "light" | "dark" | "universal";

export interface ForceAbility {
  id: string;
  name: string;
  alignment: ForceAlignment;
  cost: string;
  actionType: string;
  range?: string;
  description: string;
  tags: string[];
  saveType?: string;
  duration?: string;
  target?: string;
  scaling?: string;
}

export interface Gadget {
  id: string;
  name: string;
  slots: number;
  uses: string;
  description: string;
  tags: string[];
  actionType?: "Action" | "Bonus Action" | "Reaction" | "Free Action" | "Passive";
  saveType?: string;
  area?: string;
  duration?: string;
}

export interface Skill {
  name: string;
  ability: string;
  description: string;
  specialRule?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// LIGHTSABER STANCES
// ─────────────────────────────────────────────────────────────────────────────
export const lightsaberStances: Stance[] = [
  {
    name: "Shii-Cho",
    description: "The first Lightsaber attack you make against each creature on your turn gains +1 to its attack and damage rolls.",
  },
  {
    name: "Makashi",
    description: "When you hit a creature with a Lightsaber attack, gain +2 to subsequent Lightsaber attack rolls against that creature until the end of your next turn. This effect ends if you attack a different creature or miss the original target.",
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

// ─────────────────────────────────────────────────────────────────────────────
// CLASSES
// ─────────────────────────────────────────────────────────────────────────────
export const classes: CharacterClass[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // JEDI KNIGHT
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "jedi-knight",
    name: "Jedi Knight",
    playstyle: "As a Jedi Knight, you become more effective the longer you remain engaged in combat. Successful attacks generate Focus, which can either fuel your Force Abilities or be retained to strengthen your subclass features. Deciding when to preserve Focus and when to expend it is central to playing a Jedi Knight effectively.\n\nUnlike the Sith Warrior, you do not rely on limited windows of heightened combat effectiveness. You excel during prolonged engagements and extended operations, where your ability to continually generate resources allows you to remain effective even as other characters exhaust theirs.\n\nChoose Force Abilities that complement your Lightsaber combat, and consider whether a situation warrants expenditure of your accumulated Focus or can be resolved through conventional attacks.",
    accent: "blue",
    tagline: "Warrior of the Force, defender of peace.",
    description:
      "The Jedi Knight is a martial Force-user who balances Lightsaber mastery with mastery of the Force. Through the accumulation of Focus, they achieve heightened states of combat awareness, reflecting the Jedi Code's philosophy of peace through inner stillness.",
    hitDie: "1d10",
    armorProficiencies: ["Light", "Medium"],
    weaponProficiencies: ["Lightsabers"],
    savingThrows: ["Dexterity", "Wisdom"],
    skills: {
      choose: 2,
      from: [
        "Athletics",
        "Deception",
        "Insight",
        "Intimidation",
        "Lore",
        "Perception",
        "Persuasion",
        "Piloting",
      ],
    },
    spellcastingAbility: "Wisdom",
    resources: [
      {
        name: "Focus",
        description:
          "Focus starts at 0 and can increase to a maximum of 100. Gain 20 Focus when you land a hit while below 50 Focus, or 10 Focus when you land a hit while at or above 50 Focus. You may exchange 20 Focus for one Force Point.",
        maxValue: 100,
        recharge: "Gained in combat",
      },
      {
        name: "Force Points",
        description:
          "Used to power Force Abilities. Gain 1 Force Point per level.",
        maxValue: "1 per level",
        recharge: "Long Rest",
      },
      {
        name: "Force Abilities Known",
        description: "Learn 1 Force Ability per level.",
        maxValue: "1 per level",
        recharge: "Permanent",
      },
    ],
    features: [
      {
        level: 1,
        name: "Lightsaber Stance",
        description:
          "Select a Lightsaber Stance to specialize in. Each stance provides a unique combat bonus. See the Stances page for all available stances.",
        type: "passive",
      },
      {
        level: 2,
        name: "Focus",
        description:
          "Focus starts at 0 and can increase to a maximum of 100. Gain 20 Focus when you land a hit while below 50 Focus, or 10 Focus when you land a hit while at or above 50 Focus. You may exchange 20 Focus for one Force Point.",
        type: "resource",
      },
      {
        level: 3,
        name: "Subclass",
        description: "Choose a subclass: Sentinel or Guardian.",
        type: "subclass",
      },
      {
        level: 4,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 5,
        name: "Extra Attack",
        description:
          "You can attack twice whenever you take the Attack action.",
        type: "passive",
      },
      {
        level: 6,
        name: "Emotion, yet Peace",
        description: "You are immune to the Frightened condition.",
        type: "passive",
      },
      {
        level: 8,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 10,
        name: "Ignorance, yet Knowledge",
        description:
          "Once per Long Rest, you may use a Force Ability costing up to 5 Force Points without spending any Force Points.",
        type: "active",
      },
      {
        level: 11,
        name: "Passion, yet Serenity",
        description:
          "Gain Advantage on all Wisdom saving throws.",
        type: "passive",
      },
      {
        level: 12,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 14,
        name: "Chaos, yet Harmony",
        description:
          "Once per round, when you take damage from an enemy, gain 10 Focus.",
        type: "passive",
      },
      {
        level: 16,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 18,
        name: "Death, yet the Force",
        description:
          "Once per Long Rest, when you are reduced to 0 HP, immediately regain HP equal to half your maximum HP and increase your Focus to 100.",
        type: "active",
      },
    ],
    subclasses: [
      {
        id: "sentinel",
        name: "Sentinel",
        playstyle: "The Sentinel is a mobile offensive specialist who thrives on maintaining momentum. Landing attacks builds Focus, improving your accuracy and Dexterity saving throws through Flow State and making subsequent attacks increasingly reliable.\n\nYour Bonus Action is one of your most important resources. Dance of Blades provides additional offensive power, while Agile Ward allows you to defend against and reflect incoming blaster fire. Alternatively, Dashing or Disengaging allows you to reach vulnerable enemies or reposition without exposing yourself to unnecessary danger.\n\nEffective Sentinels are constantly evaluating the battlefield. Identify which enemies are worth pursuing, when incoming fire warrants a defensive approach, and whether spending Focus on Force Abilities is worth temporarily weakening Flow State.",
        chooseIf: "Mobile melee combat, sustained offensive pressure, and adapting your tactics to a changing battlefield.",
        parentClass: "jedi-knight",
        description:
          "Sentinels are mobile, aggressive combatants who leverage Focus to achieve extraordinary speed and offensive power. They excel at closing distance and maintaining relentless pressure.",
        features: [
          {
            level: 3,
            name: "Flow State",
            description:
              "When above 50 Focus, gain +1 to attack rolls and +1 to Dexterity saving throws. When above 70 Focus, gain +2 to attack rolls and +2 to Dexterity saving throws. When above 90 Focus, gain +3 to attack rolls and +3 to Dexterity saving throws.",
            type: "passive",
          },
          {
            level: 3,
            name: "Mobility Training",
            description: "Gain 10ft of movement. You may Disengage or Dash as a Bonus Action.",
            type: "passive",
          },
          {
            level: 3,
            name: "Agile Ward",
            description: "After moving at least 20ft, you may spend 10 Focus as a Bonus Action to activate Agile Ward until the start of your next turn. Whenever a blaster attack targets you during this time, make a Dexterity saving throw against the attack roll. On a success, deflect the attack. You may then make a Dexterity-based ranged attack against a target within the original weapon's range; on a hit, it takes the attack's original damage.",
            type: "active",
          },
          {
            level: 3,
            name: "Dance of Blades",
            description: "As a Bonus Action, make one additional Lightsaber attack.",
            type: "active",
          },
          {
            level: 7,
            name: "Immobilizing Strikes",
            description:
              "When you hit an enemy with a Lightsaber attack, reduce its movement speed by 10ft until the start of your next turn. This effect cannot stack with itself.",
            type: "passive",
          },
          {
            level: 10,
            name: "Fluid Assault",
            description: "After hitting two different enemies with Lightsaber attacks, gain +1 to Dexterity saving throws until the start of your next turn.",
            type: "passive",
          },
          {
            level: 13,
            name: "Mobility Expertise",
            description:
              "If you move more than 20ft before attacking, deal an additional 1d8 damage with the first attack you make after moving.",
            type: "passive",
          },
        ],
      },
      {
        id: "guardian",
        name: "Guardian",
        playstyle: "The Guardian excels at turning enemy aggression against itself. Maintaining high Focus strengthens your ability to deflect incoming attacks, while Defensive Ward allows you to intercept projectiles that would otherwise threaten your allies.\n\nYour positioning is particularly important. Establish yourself where enemies must contend with your presence, and consider the paths that incoming attacks will travel rather than simply standing beside the character you wish to protect.\n\nAlthough spending Focus grants access to powerful Force Abilities and reflected attacks, doing so may weaken your personal defenses. Learning when to spend Focus and when to preserve it is fundamental to mastering the Guardian.\n\nYour contribution is not measured solely by the enemies you defeat, but also by the damage you prevent and the positions you allow your allies to occupy safely.",
        chooseIf: "Protecting allies, defensive positioning, resource conservation, and punishing enemy aggression.",
        parentClass: "jedi-knight",
        description:
          "Guardians are defensive specialists who use the Force to intercept and redirect attacks. Their mastery of reflection techniques makes them nearly impenetrable walls of protection.",
        features: [
          {
            level: 3,
            name: "Inner Stillness",
            description: "While above 50 Focus, when an attack targets you, make a Dexterity saving throw against the attack roll. On a success, deflect the attack. While above 70 Focus, gain +2 to this saving throw; while above 90 Focus, gain +4 instead. This applies to both ranged and melee attacks. After successfully deflecting an attack, you may use your Reaction to make one attack against a target in range.",
            type: "passive",
          },
          {
            level: 3,
            name: "Defensive Ward",
            description: "As an Action, create a 5ft-radius Defensive Ward until the start of your next turn. You may attempt to deflect any incoming projectile whose path passes within the Ward by making a Dexterity saving throw against its attack roll. On a success, the projectile is deflected. You may spend 15 Focus to reflect a deflected projectile, making a proficient Dexterity-based ranged attack against a target within the projectile's original range; on a hit, it deals the projectile's original damage. Each projectile you reflect grants 5 Focus.",
            type: "active",
          },
          {
            level: 7,
            name: "Perfect Riposte",
            description: "When you successfully deflect an attack from an enemy within range, you may use your Reaction to make one Lightsaber attack against that enemy.",
            type: "active",
          },
          {
            level: 10,
            name: "Improved Focus",
            description: "Whenever you gain Focus from reflecting an attack, gain an additional 3 Focus.",
            type: "passive",
          },
          {
            level: 13,
            name: "Heightened Guard",
            description: "Increase the radius of Defensive Ward to 10ft.",
            type: "passive",
          },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // JEDI CONSULAR
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "jedi-consular",
    name: "Jedi Consular",
    playstyle: "As a Jedi Consular, your greatest strength is the versatility of the Force. Your extensive selection of Force Abilities allows you to respond to a wide variety of challenges, whether through battlefield control, direct damage, healing, protection, or manipulation.\n\nAlthough you possess greater Force Point reserves than a Jedi Knight, those reserves remain finite. Consider whether an ability's immediate benefits justify its cost, particularly during extended operations.\n\nDo not neglect your Lightsaber. As you gain access to Synergy, conventional attacks become an important means of integrating Force Abilities into your turns. Effective Consulars combine martial combat with Force mastery rather than treating them as entirely separate approaches.\n\nYour abilities are also valuable outside combat, where they may allow the party to overcome obstacles that conventional equipment or skills cannot.",
    accent: "teal",
    tagline: "Master of the Force, voice of the Order.",
    description:
      "The Jedi Consular prioritizes Force mastery and diplomacy over raw combat. With twice the Force Points of a Knight and unique utility abilities, they shape the battlefield through the Force rather than the blade.",
    hitDie: "1d8",
    armorProficiencies: ["Light", "Medium"],
    weaponProficiencies: ["Lightsabers"],
    savingThrows: ["Dexterity", "Wisdom"],
    skills: {
      choose: 2,
      from: [
        "Athletics",
        "Deception",
        "Insight",
		"Stealth",
		"Sleight of Hand",
        "Intimidation",
        "Lore",
        "Perception",
        "Persuasion",
        "Piloting",
      ],
    },
    spellcastingAbility: "Wisdom",
    resources: [
      {
        name: "Force Points",
        description: "Gain 2 Force Points per level.",
        maxValue: "2 per level",
        recharge: "Long Rest",
      },
      {
        name: "Force Abilities Known",
        description: "Learn a number of Force Abilities equal to 2 + your Consular level.",
        maxValue: "2 + Consular level",
        recharge: "Permanent",
      },
    ],
    features: [
      {
        level: 1,
        name: "Lightsaber Stance",
        description:
          "Select a Lightsaber Stance to specialize in. Each stance provides a unique combat bonus. See the Stances page for all available stances.",
        type: "passive",
      },
      {
        level: 1,
        name: "Wise Negotiator",
        description: "You may use Wisdom instead of Charisma for Charisma skill checks.",
        type: "passive",
      },
      {
        level: 2,
        name: "Saber Ward",
        description: "As an Action, until the start of your next turn, you may attempt to deflect incoming blaster attacks by making a Dexterity saving throw against each attack roll. On a success, you take no damage from that attack.",
        type: "active",
      },
      {
        level: 3,
        name: "Subclass",
        description: "Select a subclass: Shadow or Sage.",
        type: "subclass",
      },
      {
        level: 4,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 5,
        name: "Synergy",
        description: "Each time you make an attack that was not generated through Synergy, you may use one Force Ability without using an Action or Bonus Action. This can occur once per attack. Attacks generated by a Force Ability activated through Synergy cannot themselves trigger Synergy.",
        type: "passive",
      },
      {
        level: 6,
        name: "There is no Emotion, There is Peace",
        description: "Choose a Force Ability and begin Concentrating. If you maintain Concentration until the start of your next turn, the ability activates without requiring an additional Action. When it activates, spend its Force Point cost and choose one: double its range; double one damage or healing roll; or add one additional target.",
        type: "passive",
      },
      {
        level: 8,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 10,
        name: "There is no Ignorance, There is Knowledge",
        description: "Spend 2 Force Points to gain Advantage on one skill check.",
        type: "active",
      },
      {
        level: 11,
        name: "There is no Passion, There is Serenity",
        description: "Gain Advantage on all Wisdom saving throws.",
        type: "passive",
      },
      {
        level: 12,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 14,
        name: "There is no Chaos, There is Harmony",
        description: "Twice per Long Rest, when a creature within 60ft uses a Gadget or Force Ability, you may use your Reaction to attempt to negate it. For a Gadget, the creature makes an Intelligence check. For a Force Ability, it makes a check using its Force Ability modifier. Compare the result against your Wisdom check; if your result is higher, the Gadget or Force Ability has no effect.",
        type: "active",
      },
      {
        level: 16,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 18,
        name: "There is no Death, There is the Force",
        description: "You no longer age. At the start of each of your turns, regain HP equal to your Consular level. If you are at 0 HP, this healing can restore you only once per Long Rest.",
        type: "passive",
      },
    ],
    subclasses: [
      {
        id: "sage",
        name: "Sage",
        playstyle: "The Sage revolves around the careful manipulation of Balance. Successful Lightsaber attacks increase Balance, while spending Force Points decreases it. High Balance strengthens your Force Abilities, low Balance strengthens your Lightsaber combat, and remaining Centered allows you to regenerate Force Points during combat.\n\nPlaying a Sage effectively requires planning beyond your immediate action. Consider how many attacks you expect to land, which Force Abilities you intend to use, and how the resulting changes to Balance will affect your subsequent options. Missing an attack or spending an additional Force Point can disrupt an otherwise carefully planned sequence.\n\nRemaining Centered is deliberately demanding, but offers exceptional rewards to players who master it, particularly when investing in the corresponding Talents. Alternatively, specializing in the extremes of Balance allows you to transition between powerful martial and Force-focused states.\n\nThe Sage is among the most mechanically demanding subclasses in Blades & Blasters, with a high ceiling for players willing to master its interconnected mechanics.",
        chooseIf: "Complex resource management, planning several actions ahead, hybrid combat, and being rewarded for mechanical mastery.",
        parentClass: "jedi-consular",
        description:
          "The Sage seeks perfect Balance between Lightsaber combat and Force use. Their power scales dramatically based on the Balance resource — extremes in either direction grant unique benefits, while the center offers regeneration and stability.",
        classResource: {
          name: "Balance",
          description: "Gain +10 Balance from Lightsaber strikes. Lose 5 Balance per Force Point spent. Balance ranges from 0 to 100 and begins at 50.",
          maxValue: 100,
          recharge: "Gained in combat",
        },
        features: [
          {
            level: 3,
            name: "Balance Thresholds",
            description:
              "86–100: Downgrade Lightsaber damage by two die sizes. Double targets and range of all Force Abilities, gain +3 to Force Ability modifier.\n\n71–85: Downgrade Lightsaber damage by one die size. Gain +2 to Force Ability modifier.\n\n56–70: Increase Force Ability damage by 1d6.\n\n45–55: Become Centered, gaining 1 Force Point per round while in combat.\n\n30–44: Deal an additional 1d4 damage on Lightsaber hits.\n\n15–29: Double the Force Point cost of all abilities. Gain +2 to hit with Lightsabers.\n\n0–14: Lose the ability to use Force Abilities. Gain +2 to Dexterity saving throws and Saber Ward for free. Gain +3 to hit and to damage for Lightsabers.",
            type: "passive",
          },
		  {
            level: 3,
            name: "One with the Force",
            description: "During a Short Rest, regain 1 Force Point for each Hit Die you spend. You may spend Hit Dice this way even while at full HP.",
            type: "passive",
          },
		  {
            level: 5,
            name: "Restorative Balance",
            description: "While below 40 Balance, gain Extra Attack but lose the effects of Synergy.",
            type: "passive",
          },
          {
            level: 7,
            name: "Meditative Healing",
            description: "While Centered, regain 1d8 HP at the start of each of your turns.",
            type: "passive",
          },
          {
            level: 10,
            name: "Balanced Spirit",
            description: "As a Free Action, toggle Balanced Spirit on or off. While active, lose 10 Balance per Force Point spent and gain 15 Balance when you hit with a Lightsaber attack, instead of the normal Balance changes.",
            type: "active",
          },
          {
            level: 13,
            name: "Harmonic Flow",
            description: "When you cross from 55 or lower Balance to above 55, reduce the Force Point cost of your next Force Ability by 2 (minimum 1). When you cross from 45 or higher Balance to below 45, your next Lightsaber damage roll deals an additional 1d8 damage.",
            type: "passive",
          },
        ],
      },
      {
        id: "shadow",
        name: "Shadow",
        playstyle: "The Shadow is first and foremost a specialist in espionage, infiltration, and manipulation. Your abilities allow you to conceal your presence, alter memories, gather information, and traverse hostile environments in ways that other characters cannot.\n\nFocus and Impulse form a shared resource economy. Spending one replenishes the other, meaning that your offensive and covert abilities help restore access to one another. Remaining Centered provides benefits, but certain situations may reward committing more heavily to either resource.\n\nAvoid treating every obstacle as a combat encounter. Bypassing security, isolating a vulnerable target, obtaining restricted information, or creating an escape route may accomplish more than defeating an entire enemy force.\n\nWhen combat is unavoidable, use your Impulse Abilities to deliver precise bursts of offense, exploit opportunities, and reposition. You are better suited to controlling the circumstances of an engagement than committing to prolonged exchanges with dedicated combat specialists.",
        chooseIf: "Espionage, supernatural utility, precision attacks, unconventional solutions, and deciding when to engage or disengage.",
        parentClass: "jedi-consular",
        description:
          "Shadows are covert operatives who blend Force sensitivity with espionage techniques. They manage two opposing resources — Focus and Impulse — and must keep them balanced to remain at peak effectiveness.",
        classResource: {
          name: "Focus & Impulse",
          description: "After each Long Rest, start with 5 Focus and 5 Impulse. Whenever you spend Focus, gain an equal amount of Impulse, and whenever you spend Impulse, gain an equal amount of Focus. Reaching 0 Focus prevents you from using Force Points. Reaching 0 Impulse gives you Disadvantage on Lightsaber attacks.",
          maxValue: "Variable",
          recharge: "Long rest (or Short Rest at level 7)",
        },
        features: [
          {
            level: 3,
            name: "See the Unseen",
            description: "Gain Expertise in Perception and Investigation.",
            type: "passive",
          },
          {
            level: 3,
            name: "Walking the Edge",
            description: "While Focus and Impulse are equal, you are Centered and gain 10ft of movement. Reaching 0 Focus prevents you from using Force Points. Reaching 0 Impulse gives you Disadvantage on Lightsaber attacks.",
            type: "passive",
          },
          {
            level: 3,
            name: "Focus Abilities",
            description: "Blanken Mind (2 Focus): As an Action, alter a creature's memories from the past 15 minutes and prevent it from forming new memories for up to 15 minutes. The target may make a Wisdom saving throw to resist; on a Critical Failure, it becomes Mindbroken.\n\nCloak of Shadows (3 Focus): Become Invisible for one minute. Attacking or using an ability ends this effect.\n\nGhost (1 Focus): As a Bonus Action, for one minute you may move through enemy spaces without provoking Opportunity Attacks.\n\nDampened Field (1 Focus): As an Action, silence all sound within 5ft of you for one minute.\n\nShroud Minds (2 Focus): As an Action, up to three enemies within 10ft must make a Wisdom saving throw. On a failure, they become Confused for three turns. At the start of each of their turns, they may repeat the saving throw.",
            type: "active",
          },
          {
            level: 3,
            name: "Impulse Abilities",
            description: "Driven Strike (1 Impulse): Add 1d8 to the damage roll of your next attack.\n\nExplosive Movement (1 Impulse): As a Bonus Action, gain 30ft of movement.\n\nForceful Breach (1 Impulse): Add 1d6 to your next attack roll.\n\nBurst of Force (1 Impulse): Use your next Force Ability as a Bonus Action.\n\nOverwhelming Assault (3 Impulse): In place of one attack, make two attacks.\n\nYou may use multiple Impulse Abilities during the same turn, but only one Impulse Ability may modify a single attack.",
            type: "active",
          },
          {
            level: 7,
            name: "Stillness of Mind",
            description: "Reset your Focus and Impulse on a Short Rest instead of a Long Rest.",
            type: "passive",
          },
          {
            level: 10,
            name: "Island of Calm",
            description: "While Centered, gain +2 to saving throws, Force Ability modifier, and attack rolls. Increase your maximum Focus and Impulse to 16. After each rest, set them to 16 Focus and 0 Impulse, 0 Focus and 16 Impulse, or 8 Focus and 8 Impulse.",
            type: "passive",
          },
          {
            level: 13,
            name: "Split Focus",
            description: "While Impulse is greater than Focus, you may Concentrate on two abilities at the same time.",
            type: "passive",
          },
          {
            level: 13,
            name: "Unified Impulse",
            description: "While Focus is greater than Impulse, you may use Actions as Bonus Actions and Bonus Actions as Actions. This applies to all Actions and Bonus Actions, including those used for attacks, Force Abilities, Gadgets, and other features. All other costs, triggers, and restrictions still apply.",
            type: "passive",
          },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // TROOPER
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "trooper",
    name: "Trooper",
    playstyle: "As a Trooper, you combine conventional military equipment with specialized abilities powered by Energy Cells. Your broad weapon and armor proficiencies allow you to adapt your equipment to your preferred role, while Action Surge provides additional flexibility during critical moments.\n\nYour Energy Cells replenish on a Short Rest, allowing you to commit substantial resources to an engagement when another opportunity to recover is likely. During longer stretches without rest, conventional weapon attacks remain an important part of your effectiveness.\n\nThe Trooper's resource economy is relatively straightforward, allowing you to concentrate on positioning, target selection, equipment, and coordination with your allies.",
    accent: "cyan",
    tagline: "Soldier, survivor, weapon of war.",
description:
          "The Trooper is a heavily-armored combatant proficient with all weapons and armor. They rely on Energy Cells to power special shots and subclass abilities, and their Action Surge ability lets them push beyond normal limits in critical moments.",
    hitDie: "1d10",
    armorProficiencies: ["All"],
    weaponProficiencies: ["Non-Lightsabers"],
    savingThrows: ["Strength", "Constitution"],
    skills: {
      choose: 2,
      from: [
        "Animal Handling",
        "Athletics",
        "Lore",
        "Insight",
        "Intimidation",
        "Perception",
        "Survival",
      ],
    },
    resources: [
      {
        name: "Energy Cells",
        description: "Gain 2 Energy Cells per Trooper level. Regain all spent Energy Cells on a Short Rest.",
        maxValue: "2 per level",
        recharge: "Short Rest",
      },
    ],
    features: [
      {
        level: 1,
        name: "Fighting Style",
        description: "Choose one Fighting Style available to Troopers.",
        type: "passive",
      },
      {
        level: 2,
        name: "Action Surge",
        description: "Once per Short Rest, take one additional Action on your turn.",
        type: "active",
      },
      {
        level: 3,
        name: "Subclass",
        description: "Pick a subclass: Commando or Vanguard.",
        type: "subclass",
      },
      {
        level: 4,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 7,
        name: "Tricks of the Trade",
        description: "Gain 3 Gadget Slots and a Gadget Inventory of 3.",
        type: "passive",
      },
      {
        level: 8,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 9,
        name: "Indomitable",
        description: "When you fail a saving throw, you may reroll it and must use the new result. You may use this once per Long Rest, twice per Long Rest starting at level 12, and three times per Long Rest starting at level 17.",
        type: "active",
      },
      {
        level: 12,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 14,
        name: "Holo-Targeting",
        description: "When you hit a target with an attack, you and your allies gain +2 to attack rolls against that target until the start of your next turn. This effect does not stack with itself.",
        type: "passive",
      },
      {
        level: 16,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 18,
        name: "Relentless Assault",
        description: "Gain an additional Action on each of your turns.",
        type: "passive",
      },
    ],
    subclasses: [
      {
        id: "commando",
        name: "Commando",
        playstyle: "The Commando is a reliable offensive specialist whose Specialized Shots enhance conventional ranged attacks without requiring additional Actions. Your effectiveness comes from selecting the right Shot for the circumstances rather than relying on a single offensive routine.\n\nConsider what each target requires. Raw damage may be appropriate against a vulnerable enemy, while disruption or other specialized effects may prove more valuable against a heavily defended opponent. Overcharging your Shots produces stronger effects but consumes Energy Cells more rapidly.\n\nAs you gain additional attacks, you become increasingly capable of applying multiple offensive effects throughout your turn. Establish favorable firing positions and use Action Surge when an immediate increase in firepower could decisively change an engagement.\n\nThe Commando is particularly approachable for players who prefer to focus on battlefield tactics rather than managing interconnected resource systems.",
        chooseIf: "Conventional weapons, reliable ranged offense, specialized attacks, and straightforward resource management.",
        parentClass: "trooper",
        description:
          "Commandos are offensive specialists who modify their blaster fire with specialized shots. Each shot has a standard mode and a more powerful Overcharge mode that costs additional Energy Cells.",
        features: [
          {
            level: 3,
            name: "Specialized Shots",
            description: "Select two Specialized Shots. Specialized Shots modify existing ranged weapon attacks and require no additional Action. Select two additional shots at levels 7, 10, and 15.",
            type: "active",
          },
          {
            level: 5,
            name: "Extra Attack",
            description: "You can attack twice whenever you take the Attack action.",
            type: "passive",
          },
		  {
			level: 7,
			name: "Additional Shots",
			description: "Select two additional Energy Cell Abilities",
			type: "passive",
		  },
          {
            level: 10,
            name: "Additional Shots",
			description: "Select two additional Energy Cell Abilities",
            type: "passive",
          },
          {
            level: 11,
            name: "Improved Extra Attack",
            description: "You can attack three times whenever you take the Attack action.",
            type: "passive",
          },
          {
            level: 15,
            name: "Additional Shots",
			description: "Select two additional Energy Cell Abilities",
            type: "passive",
          },
          {
            level: 18,
            name: "Superior Extra Attack",
            description: "You can attack four times whenever you take the Attack action.",
            type: "passive",
          },
        ],
        commandoShots: [
          { id: "explosive-shot", name: "Explosive Shot", cost: "2 EC", description: "Your ranged weapon attack deals an additional 1d6 damage in a 10ft radius around the target.", overcharge: "3 EC: Increase radius to 15ft; force primary target to pass Strength saving throw or be knocked prone." },
          { id: "full-auto", name: "Full Auto", cost: "2 EC", description: "Make one additional ranged weapon attack against a different enemy within range. On a hit, it deals half damage.", overcharge: "4 EC: Deal full damage." },
          { id: "emp-shot", name: "EMP Shot", cost: "2 EC", description: "Your ranged weapon attack also forces the target to make an Intelligence saving throw. On a failure, its weapon becomes Jammed until the start of your next turn. Vibroweapons deal half damage while Jammed; droids take an additional 1d6 damage.", overcharge: "5 EC: The Jammed condition lasts until the start of your second turn after this attack; droids take an additional 2d6 damage." },
          { id: "sensor-shot", name: "Sensor Shot", cost: "1 EC", description: "Fire a sensor at any point within range. You gain line of sight from that point; if attached to a creature, you can track its location." },
          { id: "piercing-shot", name: "Piercing Shot", cost: "2 EC", description: "Your ranged weapon attack may pierce through up to 5ft of cover or through one creature, destroying any cover it pierces. If you pierce a creature, the attack may hit both that creature and one target directly behind it.", overcharge: "3 EC: Pierce through 10ft." },
          { id: "shredding-shot", name: "Shredding Shot", cost: "3 EC", description: "Your ranged weapon attack reduces the target's AC by 2 until the start of your second turn after this attack. This effect does not stack with itself.", overcharge: "5 EC: Strip 3 AC." },
          { id: "barrage", name: "Barrage", cost: "6 EC", description: "Make one ranged weapon attack against each enemy in a 30ft cone.", overcharge: "12 EC: Add an additional attack to each enemy." },
          { id: "sonic-shot", name: "Sonic Shot", cost: "2 EC", description: "Each target in a 15ft cone must make a Strength saving throw. On a failure, it is pushed 10ft away from you.", overcharge: "4 EC: Targets that fail their saving throw also become Slowed until the start of your next turn." },
        ],
      },
      {
        id: "vanguard",
        name: "Vanguard",
        playstyle: "The Vanguard uses Shields as both a defensive resource and a source of offensive power. Generating Shields allows you to absorb incoming damage, while your specialized abilities provide ways to control the battlefield and punish enemies who engage you.\n\nConsider when to preserve your Shields, when to expend them through your abilities, and when allowing enemies to deplete them may be advantageous through Reactive Armor.\n\nPosition yourself where your durability serves a purpose. Occupying contested ground, protecting vulnerable allies, and obstructing enemy advances can be more valuable than simply absorbing damage in isolation.\n\nAs your Shield generation and Vanguard Abilities improve, you become increasingly capable of combining conventional attacks with defensive and disruptive effects.",
        chooseIf: "Frontline combat, active resource-based defenses, battlefield control, and converting durability into offensive opportunities.",
        parentClass: "trooper",
        description:
          "Vanguards are defensive powerhouses who convert Shields into offensive weapons. They absorb punishment and turn it into devastating counterattacks.",
        features: [
          {
            level: 3,
            name: "Shield Charge",
            description: "Spend 2 Energy Cells to gain 10 Shields. Overcharge (4 EC): Gain 20 Shields. Your maximum Shields from all sources are equal to ten times your character level. Any Shields gained above this maximum are lost.",
            type: "active",
          },
          {
            level: 3,
            name: "Reactive Armor",
            description: "When enemy damage removes all of your Shields, deal 2d6 damage to all creatures within 5ft. Voluntarily removing or spending your Shields does not trigger this effect.",
            type: "passive",
          },
          {
            level: 3,
            name: "Vanguard Abilities",
            description: "Select 2 of the following Energy Cell abilities. Gain additional Energy Cell abilities at levels 7, 9, and 13.",
            type: "active",
          },
          {
            level: 5,
            name: "Power Redistribution",
            description: "Once per turn after making an attack, you may use one Vanguard Ability without using its normal Action or Bonus Action. Alternatively, reserve this benefit for Riot Strike: before the start of your next turn, you may activate Riot Strike once when its normal triggering conditions are met without using your Reaction. You can have only one such reservation at a time. You still pay the Energy Cell cost. This does not apply to Overcharges.",
            type: "passive",
          },
          {
            level: 7,
            name: "Improved Shields",
            description: "Gain two additional Energy Cell abilities. Increase all Shields you gain by 5.",
            type: "passive",
          },
          {
            level: 9,
            name: "Enhanced Shields",
            description: "Gain two additional Energy Cell abilities. Increase all Shields you gain by an additional 10.",
            type: "passive",
          },
          {
            level: 11,
            name: "Extra Attack",
            description: "You can attack two times whenever you take the Attack action.",
            type: "passive",
          },
          {
            level: 13,
            name: "Superior Shields",
            description: "Gain two additional Energy Cell abilities. Increase all Shields you gain by an additional 10.",
            type: "passive",
          },
        ],
        vanguardAbilities: [
          { id: "riot-strike", name: "Riot Strike", cost: "2 EC", actionType: "Reaction", description: "If an enemy uses an ability or Gadget within 5ft of you, use your Reaction to make an attack. On a hit, the attack deals no damage, the ability or Gadget is negated, and you gain 10 Shields.", overcharge: "5 EC: Also stop the enemy from using any other abilities for the remainder of their turn." },
          { id: "harpoon", name: "Harpoon", cost: "2 EC", actionType: "Action", description: "A creature within 30ft must make a Strength saving throw. On a failure, pull it adjacent to you.", overcharge: "3 EC: Pull yourself to them, gaining 10 Shields." },
          { id: "explosive-pulse", name: "Explosive Pulse", cost: "2 EC", actionType: "Action", description: "Lose all of your Shields. Creatures within 5ft take damage equal to the Shields lost, with a Dexterity saving throw for half damage.", overcharge: "3 EC: Increase radius to 10ft." },
          { id: "leeching-blast", name: "Leeching Blast", cost: "5 EC", actionType: "Action", description: "Creatures in a 30ft cone make a Strength saving throw. On a failure, remove up to 20 Shields from each target; gain Shields equal to half the total removed.", overcharge: "8 EC: Gain the full amount stripped." },
          { id: "divert-energy", name: "Divert Energy", cost: "2 EC", actionType: "Bonus Action", description: "Lose 5 Shields and cause your next attack to deal an additional 10 damage.", overcharge: "4 EC: Leech 10 Shields." },
          { id: "neural-jolt", name: "Neural Jolt", cost: "3 EC", actionType: "Action", description: "Your next attack forces the target to make a Wisdom saving throw. On a failure, it must attack you on its next turn if able. If that attack misses, gain 10 Shields.", overcharge: "6 EC: Grant a 5ft radius to the effect." },
          { id: "ion-pulse", name: "Ion Pulse", cost: "2 EC", actionType: "Action", description: "Lose 10 Shields. All targets within 5ft must make an Intelligence saving throw. On a failure, their weapons become Jammed until the start of your next turn. Vibroweapons deal half damage while Jammed; droids take 1d6 damage.", overcharge: "6 EC: Increase radius to 10ft." },
          { id: "shield-pulse", name: "Shield Pulse", cost: "3 EC", actionType: "Action", description: "Lose all of your Shields. Allies within 30ft gain Half Cover for two turns.", overcharge: "5 EC: Grant 3/4ths cover." },
        ],
      },
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  // SMUGGLERR
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "smuggler",
    name: "Smuggler",
    playstyle: "As a Smuggler, you rely on speed, cunning, and a continuously replenishing pool of Energy. Unlike characters whose resources recover primarily through resting, you regenerate Energy during combat and through successful conventional attacks.\n\nThis encourages alternating between ordinary attacks and specialized abilities. Spending Energy aggressively may provide an immediate advantage, but preserving enough for subsequent opportunities allows you to remain effective throughout an engagement.\n\nYour initiative bonuses, mobility, and social capabilities make you particularly suited to exploiting unexpected opportunities. Outside combat, your Charisma and skills allow you to contribute through negotiation, deception, and unconventional problem-solving.",
    accent: "pink",
    tagline: "Fast hands, faster ship, fastest draw.",
    description:
      "The Smuggler is a charismatic rogue who relies on speed, cunning, and a constant flow of Energy. They shoot first, ask questions later, and always have an ace up their sleeve.",
    hitDie: "1d8",
    armorProficiencies: ["Light", "Medium"],
    weaponProficiencies: ["Non-Lightsabers"],
    savingThrows: ["Dexterity", "Constitution"],
    skills: {
      choose: 3,
      from: [
        "Persuasion",
        "Deception",
        "Piloting",
        "Technology",
        "Investigation",
        "Performance",
        "Sleight of Hand",
      ],
    },
    resources: [
      {
        name: "Energy",
        description: "Begin with 100 Energy. Regain 10 Energy at the start of each of your turns and 10 Energy whenever you hit with a non-ability attack. Attacks generated by abilities, including Fastest Hand Alive, do not restore Energy.",
        maxValue: 100,
        recharge: "Passive regeneration",
      },
    ],
    features: [
      {
        level: 1,
        name: "Charming Rogue",
        description:
          "While unarmored, AC equals 10 + Dexterity modifier + Charisma modifier.",
        type: "passive",
      },
      {
        level: 2,
        name: "Quick Hands",
        description:
          "Gain +2 to Initiative rolls.",
        type: "passive",
      },
      {
        level: 3,
        name: "Subclass",
        description: "Pick a Subclass: Gunslinger or Scoundrel.",
        type: "subclass",
      },
      {
        level: 4,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 5,
        name: "Extra Attack",
        description: "You can attack twice whenever you take the Attack action.",
        type: "passive",
      },
      {
        level: 6,
        name: "You Shot First",
        description:
          "Gain Advantage on initiative rolls. Against any enemy that still beats you, gain Advantage on your first attack against them.",
        type: "passive",
      },
      {
        level: 8,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 10,
        name: "Quick Reflexes",
        description:
          "On any Dexterity saving throw against damage, take half damage on a failure and no damage on a success.",
        type: "passive",
      },
      {
        level: 12,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 14,
        name: "Smuggler's Luck",
        description: "Twice per Long Rest, reroll any roll you make.",
        type: "active",
      },
      {
        level: 16,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 18,
        name: "Daredevil",
        description:
          "Smuggler's Luck applies to any roll made by any creature within 30ft of you. Additionally, you can now choose the roll, including 1 and 20.",
        type: "passive",
      },
    ],
    subclasses: [
      {
        id: "gunslinger",
        name: "Gunslinger",
        playstyle: "The Gunslinger specializes in dual-wielding and reactive combat. Enemy attacks provide opportunities to retaliate, while missed attacks against you can create further openings through Quick Turnaround.\n\nYour effectiveness depends not only on what you accomplish during your own turn, but also on how much Energy you reserve for the turns of other creatures. Spending your entire reserve immediately may leave you unable to capitalize on enemy aggression.\n\nPosition yourself close enough to threaten enemies with your reactive abilities while making use of cover and your defenses. As you acquire additional reactive options, consider whether preventing an incoming attack is more valuable than immediately returning fire.\n\nA skilled Gunslinger maintains offensive pressure throughout the round rather than concentrating all of their resources into a single turn.",
        chooseIf: "Dual-wielding, reactive gunfights, sustained offense, and remaining actively involved between your turns.",
        parentClass: "smuggler",
        description:
          "Gunslingers are lightning-fast duelists who turn every enemy attack into an opportunity to strike back. They specialize in dual-wielding and reactive combat.",
        features: [
          {
            level: 3,
            name: "Offhand Proficiency",
            description: "Add your Proficiency Bonus to attacks made with your offhand weapon.",
            type: "passive",
          },
          {
            level: 3,
            name: "Fastest Hand Alive",
            description: "When an enemy within 30ft makes an attack, you may use your Reaction and spend 20 Energy to make one attack with your main-hand weapon and one attack with your offhand weapon against that enemy.",
            type: "active",
          },
          {
            level: 3,
            name: "Quick Turnaround",
            description: "When an enemy misses you with an attack, you may spend 15 Energy to make one attack with your main-hand weapon against it. On a hit, gain +1 AC until the start of your next turn. This requires no Reaction and may be used alongside Fastest Hand Alive.",
            type: "active",
          },
          {
            level: 7,
            name: "Double Down",
            description: "When you hit with an attack, you may spend 10 Energy to choose one: deal an additional 1d6 damage, or reduce the target's movement speed by 10ft until the start of your next turn.",
            type: "active",
          },
          {
            level: 7,
            name: "Hair Trigger",
            description: "When an enemy makes an attack, you may use your Reaction and spend 20 Energy to impose Disadvantage on that attack. If it misses, make one attack with your main-hand weapon against that enemy. This may be used alongside Quick Turnaround, but not Fastest Hand Alive.",
            type: "active",
          },
          {
            level: 13,
            name: "Quick Reflexes",
            description: "Gain one additional Reaction each round.",
            type: "passive",
          },
        ],
      },
      {
        id: "scoundrel",
        name: "Scoundrel",
        playstyle: "The Scoundrel specializes in dirty fighting through Presents, which can be planted on enemies and detonated when they subsequently take weapon damage.\n\nYour abilities reward planning and coordination. Plant a Present on a priority target before an ally attacks it, exploit groups of enemies vulnerable to area effects, or select effects that disrupt an enemy at a particularly inconvenient moment.\n\nUnlike a conventional offensive specialist, you may spend part of your turn establishing an effect that will only become valuable later. Consider both the placement of your Presents and the timing of their detonation.\n\nAs your abilities develop, you gain increasingly powerful ways to modify and combine Presents. Careful Energy management allows you to maintain a steady supply of tricks throughout an engagement.",
        chooseIf: "Dirty fighting, delayed effects, explosive combinations, creative tactics, and coordinating attacks with allies.",
        parentClass: "smuggler",
        description:
          "Scoundrels are dirty fighters who plant explosive 'presents' on their enemies. Each present detonates when the target takes weapon damage, creating devastating chain reactions.",
        features: [

          {
            level: 3,
            name: "Present in Your Pocket",
            description: "In place of one melee attack, plant a Present on the target. When the target next takes weapon damage, you may detonate the Present, causing its listed effect.",
            type: "active",
          },
          {
            level: 7,
            name: "Spirit of Generosity",
            description: "A Present without a radius gains a 10ft radius and cannot affect you. If a Present already has a radius, double that radius instead.",
            type: "passive",
          },
          {
            level: 10,
            name: "A Little Extra for Everyone",
            description: "You may double a Present's damage by doubling its Energy cost. Alternatively, combine two different Presents, excluding their damage, by paying the sum of their Energy costs. Increase your maximum Energy to 150.",
            type: "passive",
          },
          {
            level: 13,
            name: "Quick Hands",
            description: "You may plant Presents as a Bonus Action.",
            type: "passive",
          },
        ],
        scoundrelPresents: [
          { id: "hot-potato", name: "Hot Potato", cost: "20 Energy", description: "Plant an incendiary bomb. Deals 2d6 damage and lights them on fire when detonated, dealing 1d4 damage per turn for two turns." },
          { id: "ticklestick", name: "Ticklestick", cost: "20 Energy", description: "Plant an ion charge. Deals 2d6 damage and forces an Intelligence saving throw or weapons are Jammed for one turn. Vibroweapons deal half damage; droids take double damage." },
          { id: "icecube", name: "Icecube", cost: "30 Energy", description: "Plant a cryobomb. Deals 2d6 damage and forces a Constitution saving throw or the target is Frozen in place (movement 0, all enemies gain Advantage on attacks against them)." },
          { id: "kick-up-the-ass", name: "Kick up the Ass", cost: "20 Energy", description: "Plant a concussion bomb. Deals 2d6 damage and propels them 5ft in a direction of your choosing." },
          { id: "light-of-my-life", name: "Light of my Life", cost: "20 Energy", description: "Plant a flashbang. Deals 1d8 damage and forces every creature except you within 10ft to pass a Constitution saving throw or be blinded for one turn." },
          { id: "greasy-fingers", name: "Greasy Fingers", cost: "20 Energy", description: "Plant a lubricant bomb. Deals zero damage, but spreads lubricant over a 10ft area. Every enemy in this area must pass a DC14 Dexterity saving throw or fall prone, and a DC16 Dexterity saving throw or drop whatever they are holding." },
          { id: "bouncing-betty", name: "Bouncing Betty", cost: "20 Energy", description: "Plant a repulsor bomb. Deals 1d6 damage and propels the target 10ft in the air. For the duration of the round, the target cannot benefit from cover, and takes fall damage upon landing." },
        ],
      },
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  // AGENTT
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "agent",
    name: "Agent",
    playstyle: "As an Agent, your effectiveness begins before combat. Selecting appropriate Gadgets, gathering intelligence, and preparing for anticipated obstacles allow you to approach an operation with tools specifically suited to its demands.\n\nYour Tradecraft allows you to adapt your skill Expertise between operations, while your Gadgets provide capabilities ranging from direct combat to surveillance, infiltration, and technological manipulation.\n\nUnlike characters with regenerating resources, your Gadget uses are largely finite between Long Rests. Consider whether an obstacle warrants expenditure of specialized equipment or can be overcome through conventional means.\n\nAn effective Agent seeks to control the circumstances under which engagements occur rather than relying on overwhelming firepower to resolve every problem.",
    accent: "green",
    tagline: "Unseen. Unheard. Unstoppable.",
    description:
      "The Agent is a master of stealth, tradecraft and gadgetry. Operatives combine specialized technology to manipulate the battlefield, while Snipers rely on precision, positioning and long-range marksmanship.",
    hitDie: "1d8",
    armorProficiencies: ["Light"],
    weaponProficiencies: ["Non-Lightsabers"],
    savingThrows: ["Dexterity", "Intelligence"],
    skills: {
      choose: 3,
      from: ["Any"],
    },
    resources: [
      {
        name: "Gadget Slots",
        description: "Gain 1 Gadget Slot per Agent level. Regain all Gadget uses on a Long Rest. You may change your equipped Gadgets between Long Rests as long as you do not exceed your available Gadget Slots.",
        maxValue: "1 per level",
        recharge: "Long Rest",
      },
      {
        name: "Gadget Inventory",
        description: "Your Gadget Inventory is equal to your Gadget Slots.",
        maxValue: "Equal to Gadget Slots",
        recharge: "Long Rest",
      },
    ],
    features: [
      {
        level: 1,
        name: "Tradecraft",
        description: "Choose one skill in which you are proficient. Gain Expertise in that skill, doubling your Proficiency Bonus on checks made with it. Whenever you complete a Long Rest, you may move this Expertise to a different skill in which you are proficient.",
        type: "passive",
      },
      {
        level: 2,
        name: "Camouflage Expert",
        description: "Gain Advantage on Stealth checks when you have had time to prepare camouflage.",
        type: "passive",
      },
      {
        level: 3,
        name: "Subclass",
        description: "Choose a Subclass: Operative or Sniper.",
        type: "subclass",
      },
      {
        level: 4,
        name: "Ability Score Improvement",
        description: "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 5,
        name: "Tactical Infiltrator",
        description: "You cannot be Surprised. At the start of combat, choose one enemy; that enemy has Disadvantage on its Initiative roll.",
        type: "passive",
      },
      {
        level: 6,
        name: "Silent Killer",
        description: "When you kill a target more than 10ft from any of its allies, make a Stealth check. On a success, the death does not alert others unless the body or other evidence is discovered.",
        type: "passive",
      },
      {
        level: 8,
        name: "Ability Score Improvement",
        description: "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 10,
        name: "Alpha Strike",
        description: "Once per Long Rest, when you attack an enemy that is unaware of your presence, the attack automatically hits and is a Critical Hit.",
        type: "active",
      },
      {
        level: 11,
        name: "Master Tradecraft",
        description: "Tradecraft may now grant Expertise in two proficient skills at the same time. You may change either or both skills whenever you complete a Long Rest.",
        type: "passive",
      },
      {
        level: 12,
        name: "Ability Score Improvement",
        description: "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 14,
        name: "Quick Reflexes",
        description: "Gain Advantage on attacks against targets that have not yet acted this round.",
        type: "passive",
      },
      {
        level: 16,
        name: "Ability Score Improvement",
        description: "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 18,
        name: "Preternatural Targeting",
        description: "Whenever you deal damage with an attack or Gadget, use the maximum possible result of its damage dice.",
        type: "passive",
      },
    ],
    subclasses: [
      {
        id: "operative",
        name: "Operative",
        playstyle: "The Operative is a highly adaptable Gadget specialist with extensive equipment capacity and access to specialized espionage technology.\n\nGadget Sequence allows you to combine different Gadgets in rapid succession, creating opportunities that would be difficult for other characters to exploit within a single turn. Rather than evaluating each Gadget independently, consider how its effects might enhance the next Gadget you use or create an opening for an ally.\n\nYour preparation determines much of your effectiveness. A loadout designed for direct combat may provide tremendous immediate offensive or disruptive power, while surveillance, concealment, and infiltration equipment may allow the party to avoid combat altogether.\n\nBecause your Gadget uses are finite, avoid exhausting your entire inventory against opponents who could be defeated conventionally. Preserve specialized equipment for situations where its unique capabilities will have the greatest impact.",
        chooseIf: "Equipment preparation, espionage, technological problem-solving, ability combinations, and powerful but finite resources.",
        parentClass: "agent",
        description:
          "Operatives are intelligence specialists who double their gadget capacity and gain access to cutting-edge espionage tools. They are masters of infiltration and information gathering.",
        features: [
          {
            level: 3,
            name: "Deep Pockets, Deeper Stores",
            description: "Double your Gadget Slots and Gadget Inventory. Gain access to Operative-exclusive Gadgets.",
            type: "passive",
          },
          {
            level: 3,
            name: "Gadget Sequence",
            description: "Once per turn, after using a Gadget as an Action or Bonus Action, you may immediately use a different Gadget. If the second Gadget normally requires an Action, it instead requires a Bonus Action. If it normally requires a Bonus Action, it instead requires no action. The same Gadget cannot be used twice as part of the same sequence.",
            type: "active",
          },
          {
            level: 7,
            name: "Exploit Opening",
            description: "When a creature has already been affected by one of your Gadgets during the current turn, the next different Gadget you use against that creature gains one of the following benefits, as appropriate:\n\n- Gain +2 to its attack roll.\n- The creature has Disadvantage on its first saving throw against the Gadget.\n\nA Gadget cannot benefit from both effects.",
            type: "passive",
          },
          {
            level: 9,
            name: "Field Modification",
            description: "Whenever you use a Gadget, you may apply one of the following modifications if applicable:\n\n- Increase its range by 15ft.\n- Increase its radius, cone width, or similar area by 5ft.\n- Increase its duration by one turn.\n\nYou choose the modification each time the Gadget is used.",
            type: "passive",
          },
          {
            level: 13,
            name: "Ghost Network",
            description: "You may remotely activate any Gadget you have deployed while it remains within communications range. Gadgets you deploy while Hidden are also Hidden. Detecting one requires a Perception or Investigation check against your Gadget save DC. Activating one of your Hidden Gadgets does not automatically reveal your position. Additionally, when you take time to conceal your presence, you may hide all reasonably concealable signs of your passage, including visual, audible, physical, and electronic evidence.",
            type: "passive",
          },
        ],
        operativeGadgets: [
          { id: "personal-cloak", name: "Personal Cloak", slots: 3, actionType: "Action", description: "Become Invisible for up to one minute. Breaks upon attacking. Additional batteries cost 1 Gadget Slot each.", uses: "2" },
          { id: "pseudolarynx", name: "Pseudolarynx", slots: 1, actionType: "Free Action", description: "Perfectly mimic someone's voice after collecting a five-minute sample. Can only record one voice at a time.", uses: "Unlimited" },
          { id: "whisper-range-laser-mic", name: "Whisper-Range Laser Mic", slots: 1, actionType: "Action", description: "Detect surface vibrations on distant glass or walls and convert them into clear audio within 30ft.", uses: "Unlimited" },
          { id: "smart-dust-trackers", name: "Smart Dust Trackers", slots: 1, actionType: "Action", description: "Release microscopic adhesive particles that cling to a chosen target within 15ft and transmit a weak tracking signal for 1d4 hours.", uses: "3" },
          { id: "arc-projector", name: "Arc Projector", slots: 3, actionType: "Bonus Action", description: "Force a target within 15ft to make a Constitution saving throw. If they fail, they become Stunned for two turns. It may repeat its Constitution saving throw after the end of its first turn to attempt to break free. Additional batteries may be taken at 1 slot each.", uses: "2" },
          { id: "stun-drone", name: "Stun Drone", slots: 3, actionType: "Action", description: "Send out a stun drone to a location within 300ft. Any target who passes within 10ft of it must make a Constitution saving throw or be Stunned for one turn. It has 10 AC and 5 HP.", uses: "1" },
        ],
      },
      {
        id: "sniper",
        name: "Sniper",
        playstyle: "The Sniper is a precision marksman who rewards careful positioning and target selection. Steady Aim substantially enhances the effectiveness of a single ranged attack, but requires you to surrender your movement for the turn.\n\nSelect firing positions that allow you to remain stationary without becoming vulnerable or losing access to important targets. Long sightlines, elevation, concealment, and knowledge of enemy movement are particularly valuable.\n\nUnlike more mobile ranged combatants, your effectiveness depends heavily on anticipating how the battlefield will develop. Repositioning before a threat reaches you is often preferable to being forced to abandon an established firing position.\n\nYour specialized Gadgets and later abilities expand your capacity for reconnaissance, concealment, and controlling enemy movement through threatened areas.",
        chooseIf: "Precision attacks, reconnaissance, long-range combat, and being rewarded for establishing favorable positions.",
        parentClass: "agent",
        description:
          "Snipers are long-range precision killers who can engage targets at extreme distances while remaining hidden. Their gadgets extend their reach and awareness far beyond normal limits.",
        features: [
          {
            level: 3,
            name: "Crack Shot",
            description: "Gain the ability to fire through the full range of your weapons without Disadvantage.",
            type: "passive",
          },
          {
            level: 3,
            name: "Steady Aim",
            description: "At the start of your turn, you may activate Steady Aim. If you do, your movement speed becomes 0 until the start of your next turn. Your next ranged weapon attack before the start of your next turn gains +2 to its attack roll. On a hit, it deals additional damage based on your Agent level:\n\n**Level 3:** 2d8\n**Level 5:** 3d8\n**Level 7:** 4d8\n**Level 9:** 5d8\n**Level 11:** 6d8\n**Level 13:** 7d8\n**Level 15:** 8d8\n**Level 17:** 9d8\n\nBeginning at Agent level 11, the additional damage dealt by Steady Aim ignores Resistances. Steady Aim may only add its additional damage once per turn.",
            type: "active",
          },
          {
            level: 3,
            name: "Sniper Gadgets",
            description: "Gain access to the following Sniper-exclusive Gadgets: Targeting Visor, Adaptive Camouflage Cloak, Spotter Droid, and Wall-Penetrating Scanners.",
            type: "passive",
          },
          {
            level: 7,
            name: "Eagle Eyes",
            description: "Gain Advantage on visual Perception checks.",
            type: "passive",
          },
          {
            level: 7,
            name: "Sniper's Hide",
            description: "While Hidden and more than 60ft from a target, attacking it does not automatically reveal your position.",
            type: "passive",
          },
          {
            level: 9,
            name: "Trick Shot",
            description: "You may bounce blaster bolts around Cover. You may attack a target you cannot directly shoot by tracing a projectile path from yourself to the target using one bounce. The attack is made with Disadvantage. For the purposes of weapon range, use the total distance traveled by the projectile.",
            type: "active",
          },
          {
            level: 13,
            name: "Overwatch",
            description: "As an Action, establish a 60ft cone until the start of your next turn. When a creature moves within that cone, you may use your Reaction to make one weapon attack against that creature. If Steady Aim is active, this attack may receive its benefits.",
            type: "active",
            actionType: "Action",
          },
        ],
        sniperGadgets: [
          {
            id: "targeting-visor",
            name: "Targeting Visor",
            slots: 1,
            actionType: "Bonus Action",
            description: "Analyze one target for weaknesses. Identify all Resistances and major skills, and gain +2 to attack rolls against that target for 1 day. Additional memory chips store 2 additional targets per Gadget Slot.",
          },
          {
            id: "adaptive-camouflage-cloak",
            name: "Adaptive Camouflage Cloak",
            slots: 2,
            actionType: "Action",
            description: "Cloak a 5×5 ft static position, making anyone inside invisible and permitting the user to shoot out. After every shot, roll a d20 — on 10 and below, the cloak fails. Can be used for four hours. Additional memory chips are 1 position/slot.",
          },
          {
            id: "spotter-droid",
            name: "Spotter Droid",
            slots: 2,
            actionType: "Action",
            description: "Launch a small spotter droid that can travel up to one mile from you (must remain in line of sight). Sends a live feed of its viewpoint directly to you.",
          },
          {
            id: "wall-penetrating-scanners",
            name: "Wall-Penetrating Scanners",
            slots: 3,
            actionType: "Action",
            description: "See through up to 15ft of combined obstacles without reducing your normal viewing distance. Lasts one minute. Additional batteries provide one minute of use per additional Gadget Slot.",
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────────
  // BOUNTY HUNTER
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: "bounty-hunter",
    name: "Bounty Hunter",
    playstyle: "As a Bounty Hunter, you combine conventional combat training with specialized equipment. Your Fighting Style, weapon selection, and Gadget inventory allow you to develop a character suited to a wide variety of contracts and operational environments.\n\nYour Gadgets supplement your conventional attacks rather than necessarily replacing them. Select equipment that addresses weaknesses in your preferred approach or provides capabilities that your party otherwise lacks.\n\nOutside combat, tracking, investigation, and target knowledge are important aspects of your profession. Finding a target, understanding its capabilities, and determining how best to apprehend it can be just as important as the eventual confrontation.",
    accent: "yellow",
    tagline: "The galaxy's most dangerous profession.",
    description:
      "The Bounty Hunter is a gadget-focused warrior who combines fighting styles with an ever-growing arsenal of technology. Their Companion Droid or Heat-based arsenal makes them uniquely adaptable to any situation.",
    hitDie: "1d8",
    armorProficiencies: ["Light", "Medium"],
    weaponProficiencies: ["Non-Lightsabers"],
    savingThrows: ["Dexterity", "Intelligence"],
    skills: {
      choose: 3,
      from: [
        "Athletics",
        "Insight",
        "Investigation",
        "Perception",
        "Piloting",
        "Stealth",
        "Survival",
        "Technology",
      ],
    },
    spellcastingAbility: "Dexterity",
    resources: [
      {
        name: "Gadget Slots",
        description: "Gain 1 Gadget Slot per Bounty Hunter level. Regain all Gadget uses on a Long Rest.",
        maxValue: "1 per level",
        recharge: "Long Rest",
      },
      {
        name: "Gadget Inventory",
        description: "Your Gadget Inventory is equal to your Gadget Slots.",
        maxValue: "Equal to level",
        recharge: "Long Rest",
      },
    ],
    features: [
      {
        level: 1,
        name: "Fighting Style",
        description: "Choose one Fighting Style available to Bounty Hunters.",
        type: "passive",
      },
      {
        level: 2,
        name: "Expert Hunter",
        description: "Gain Advantage on Survival and Investigation checks involving targets you are knowledgeable about.",
        type: "passive",
      },
      {
        level: 3,
        name: "Subclass",
        description: "Choose a Subclass: Powertech or Mercenary.",
        type: "subclass",
      },
      {
        level: 4,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 5,
        name: "Extra Attack",
        description: "You can attack twice whenever you take the Attack action.",
        type: "passive",
      },
      {
        level: 6,
        name: "Dead or Alive",
        description: "You may make nonlethal attacks with Blasters at their full range. When you reduce an enemy to 0 HP, you may immediately move up to half your movement speed.",
        type: "passive",
      },
      {
        level: 8,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
	  {
        level: 10,
        name: "Targeting Synchronization",
        description: "Once per turn, when attacking a target affected by one of your abilities or Gadgets, gain Advantage on your next attack against it.",
        type: "passive",
      },
      {
        level: 11,
        name: "Jack of all Trades",
        description: "Gain Proficiency in all other skills from the initial list.",
        type: "passive",
      },
      {
        level: 12,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
	    {
        level: 14,
        name: "Cantina Legend",
        description:
          "Once per Short Rest, choose one target who knows your reputation. As a Bonus Action, force them to make a Wisdom saving throw against your level plus your proficiency bonus. Upon failure, they become Frightened for one minute. After either succeeding on the saving throw or one minute, they become immune to this effect for 24 hours.",
        type: "active",
      },
      {
        level: 16,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 18,
        name: "You Know My Name",
        description:
          "Cantina Legend can be applied once per turn and no longer has limited charges. Gain Advantage against Frightened Targets.",
        type: "passive",
      },
    ],
    subclasses: [
      {
        id: "powertech",
        name: "Powertech",
        playstyle: "The Powertech builds their capabilities around a customizable Companion Droid. Your choice of chassis, equipment, armor plating, skills, and upgrades determines what your droid contributes to the party.\n\nA Heavy Chassis can become a formidable combat platform capable of carrying powerful weapons and operating alongside you during direct engagements. A Light Chassis can specialize in reconnaissance and covert operations, while a Medium Chassis offers considerable potential for technological support and hacking.\n\nThese are starting points rather than mandatory roles. Your droid can be specialized to complement your own abilities or address capabilities that your party lacks.\n\nDuring combat, coordinating your own actions with your droid and its equipped Gadgets allows you to accomplish considerably more than either of you could independently. However, investing Gadget Slots into weaponry and armor comes at the expense of other capabilities, and a heavily armed droid may be difficult to deploy in restricted environments.\n\nThe Powertech's flexibility lies primarily in its customization. Decide what you want your droid to accomplish, then develop your equipment and skills around that partnership.",
        chooseIf: "Companion management, extensive customization, technological specialization, and coordinating multiple characters or capabilities.",
        parentClass: "bounty-hunter",
        description:
          "Powertechs deploy a Companion Droid that fights alongside them, effectively doubling their gadget capacity and combat presence. The droid can be customized with different chassis and grows in power alongside its owner.",
        features: [
          {
            level: 3,
            name: "Companion Droid",
            description: "Double your Gadget Inventory. Gain a Companion Droid that you may command as a Bonus Action. When you command it, either you or the droid may activate one equipped Gadget as part of that Bonus Action. Your Companion Droid gains 1 Gadget Slot per Bounty Hunter level. It may carry a weapon for 3 Gadget Slots; only a Heavy Chassis may carry weapons with High Recoil. It may spend up to 3 Gadget Slots on armor plating, gaining +1 AC per slot. Choose two skill proficiencies for it. Whenever you gain an Ability Score Improvement, your Companion Droid gains one as well. Choose its chassis below.",
            type: "passive",
          },
          {
            level: 7,
            name: "Shielded Chassis",
            description: "At the start of each combat, a Light Chassis gains 12 Shields, a Medium Chassis gains 16 Shields, and a Heavy Chassis gains 20 Shields.",
            type: "passive",
          },
          {
            level: 9,
            name: "Droid Upgrades",
            description: "Light Droids may become Invisible for one minute once per Long Rest. Medium Droids gain Expertise in Technology. Heavy Droids gain +2 AC.",
            type: "passive",
          },
          {
            level: 13,
            name: "Enhanced Uplink",
            description: "You may control two Companion Droids. Both may be commanded with the same Bonus Action. Divide your available Gadget Slots between them as you choose.",
            type: "passive",
          },
        ],
        droidChassis: [
          {
            id: "light-chassis",
            name: "Light Chassis",
            hitDie: "1d6",
            ac: 12,
            size: "Tiny",
            proficiency: "Stealth",
            movement: "30ft fly speed or 15ft movement",
            stats: { str: 8, dex: 16, con: 10, int: 16, wis: 12, cha: 10 },
          },
          {
            id: "medium-chassis",
            name: "Medium Chassis",
            hitDie: "1d8",
            ac: 13,
            size: "Small",
            proficiency: "Technology",
            movement: "15ft fly speed or 5ft movement",
            stats: { str: 12, dex: 12, con: 14, int: 12, wis: 12, cha: 10 },
          },
          {
            id: "heavy-chassis",
            name: "Heavy Chassis",
            hitDie: "1d10",
            ac: 14,
            size: "Medium",
            proficiency: "Piloting",
            movement: "Standard",
            stats: { str: 16, dex: 8, con: 16, int: 12, wis: 10, cha: 10 },
          },
        ],
      },
      {
        id: "mercenary",
        name: "Mercenary",
        playstyle: "The Mercenary operates an arsenal of powerful abilities that generate Heat. As Heat increases, your abilities become more destructive, rewarding you for pushing your equipment beyond comfortable operating conditions.\n\nHowever, excessive Heat begins to damage you and may eventually disable your abilities altogether. The challenge is not simply avoiding high Heat, but maintaining enough Heat to benefit from your enhanced arsenal without losing access to it at a critical moment.\n\nAlternate between conventional attacks and Heat-generating abilities when appropriate, and consider how many turns remain before an engagement is likely to conclude. Pushing your arsenal to its limits may be worthwhile if doing so ends the fight, but can leave you vulnerable if the enemy survives.\n\nYour selection of Arsenal Abilities determines whether you specialize in area damage, mobility, disruption, or focused firepower.",
        chooseIf: "Heavy firepower, risk management, escalating offensive power, and deciding how far to push your equipment.",
        parentClass: "bounty-hunter",
        description:
          "Mercenaries are walking weapons platforms who generate Heat as they use their devastating arsenal. Managing Heat is critical — too much disables your abilities, but high Heat levels dramatically increase your damage output.",
        classResource: {
          name: "Heat",
          description:
            "At the start of each of your turns, vent 5 Heat. Maximum Heat is 100. Take 1d8 self-damage at the start of each of your turns while above 80 Heat, or 2d8 while above 90 Heat. At 100 Heat, your abilities are disabled until your Heat is reduced to 50 or lower.",
          maxValue: 100,
          recharge: "Passive venting (5/turn)",
        },
        features: [
          {
            level: 3,
            name: "Emergency Vent",
            description: "As an Action, once per Long Rest, vent 50 Heat and deal 2d6 damage to every creature within 10ft.",
            type: "active",
          },
          {
            level: 3,
            name: "Mercenary Arsenal",
            description: "Gain access to two of the following Heat-based abilities. These may be used as an Attack.",
            type: "active",
          },
          {
            level: 7,
            name: "Bacta Autoinjectors",
            description: "Gain Advantage on death saving throws.",
            type: "passive",
          },
          {
            level: 7,
            name: "Improved Arsenal",
            description: "Gain access to two more Heat-based Abilities. Increase each damage die used by your Arsenal Abilities by one step: d4 → d6 → d8 → d10 → d12 → 2d6.",
            type: "passive",
          },
          {
            level: 10,
            name: "Superior Arsenal",
            description: "Gain access to two more Heat-based Abilities. Heat-based ability damage is increased by 4.",
            type: "passive",
          },
          {
            level: 10,
            name: "Weaponized Venting",
            description: "Emergency Vent only damages enemies. Increase the damage of Emergency Vent to 4d6.",
            type: "passive",
          },
          {
            level: 13,
            name: "Enhanced Arsenal",
            description: "Gain access to two more Heat-based Abilities. For Heat-based Abilities, deal an additional damage die.",
            type: "passive",
          },
          {
            level: 13,
            name: "Reinforced Core",
            description: "Increase maximum Heat and Overheat threshold to 120. Self-damage thresholds increase by 10.",
            type: "passive",
          },
        ],
        mercenaryAbilities: [
          { id: "explosive-dart", name: "Explosive Dart", heatCost: 15, description: "Launch an Explosive Dart at a target within 30ft. This target must pass a Wisdom saving throw or be Frightened until the beginning of your next turn. After that turn, detonates for 1d12 damage in 5ft radius.", tier50: "2d8.", tier70: "2d12." },
          { id: "rocket-punch", name: "Rocket Punch", heatCost: 15, description: "Launch yourself at an enemy within 30ft. Make a contested Dexterity check against the target. On a success, deal 2d8 damage; on a failure, deal half as much damage.", tier50: "+1d4 in 5ft area along path.", tier70: "+1d8 in 10ft area around the target." },
          { id: "spare-tibanna-canister", name: "Spare Tibanna Canister", heatCost: 10, description: "Throw a canister up to 45ft, creating a 10ft cloud. The next ranged attack that passes through this cloud detonates it for 1d6 damage to all in area.", tier50: "2d6.", tier70: "15ft diameter." },
          { id: "ionic-tether", name: "Ionic Tether", heatCost: 15, description: "Make a proficient Dexterity-based ranged attack roll against a target within 30ft. On a hit, deal 1d8 damage and reduce their movement by 15ft until the start of your next turn.", tier50: "Movement reduced to 0.", tier70: "2d8 damage, and remove Reactions." },
          { id: "magnetic-imploder", name: "Magnetic Imploder", heatCost: 25, description: "Throw the imploder at a space within 30ft. Enemies within 10ft of the imploder must pass a Strength saving throw or be sucked to the center, dealing 2d6 damage, or half on a successful saving throw.", tier50: "2d10.", tier70: "15ft radius." },
          { id: "railgun", name: "Railgun", heatCost: 20, description: "Fire a bolt in a 5ft wide, 30ft long line, making a separate attack roll against each target in the line. Deals 1d10 damage per hit. The bolt stops when it misses or if it impacts into full cover.", tier50: "2d8.", tier70: "10ft wide." },
          { id: "fragmentation-flechette", name: "Fragmentation Flechette", heatCost: 15, description: "Make a ranged attack roll against a target within 60ft. On a hit, deal 1d8 damage to the primary target, then 1d6 to all creatures in a 15ft cone extending behind the primary target. Both primary and secondary targets may make a Dexterity saving throw to take half damage.", tier50: "1d12 primary, 1d10 secondary.", tier70: "30ft cone." },
          { id: "magnetic-exploder", name: "Magnetic Exploder", heatCost: 25, description: "Throw the exploder at a space within 30ft. Enemies within 10ft of the exploder must pass a Strength saving throw. On a failure, they are pushed 10ft away, dealing 2d6 damage, or half on a successful saving throw.", tier50: "2d10.", tier70: "15ft radius." },
          { id: "overdrive", name: "Overdrive", heatCost: 10, description: "Requires 50+ Heat. For two turns, add 1d8 to every damage instance caused by your Arsenal Abilities, and all abilities generate an additional 5 Heat. During this time, you may continue using abilities while Overheated and your Heat may exceed its normal maximum. Emergency Vent ends this effect immediately.", noAction: true },
        ],
      },
    ],
  },
  {
    id: "sith-warrior",
    name: "Sith Warrior",
    playstyle: "As a Sith Warrior, you transform aggression into power. Successful Lightsaber attacks and incoming enemy attacks generate Rage, which naturally diminishes over time. This encourages you to maintain pressure and remain actively engaged with your opponents.\n\nChannel Hatred provides powerful windows of enhanced combat effectiveness, but its limited charges prevent you from maintaining that power indefinitely.\n\nConsider which engagements warrant Channel Hatred and which can be resolved without it. Once activated, maintain your aggression to prevent it from ending prematurely.\n\nUnlike the Jedi Knight, your greatest strength lies in concentrating your power into decisive engagements rather than remaining equally effective throughout an entire operation.",
    accent: "red",
    tagline: "Master of rage and dark power.",
    description: "The Sith Warrior channels raw hatred and dark side energy into devastating combat power. Through Rage and Channel Hatred, they become engines of destruction.",
    hitDie: "1d10",
    armorProficiencies: ["All"],
    weaponProficiencies: ["Lightsabers"],
    savingThrows: ["Strength", "Constitution"],
    skills: {
      choose: 2,
      from: ["Intimidation", "Athletics", "Insight", "Perception", "Survival", "Piloting"],
    },
    spellcastingAbility: "Strength",
    resources: [
      {
        name: "Force Points",
        description: "Used to power Force Abilities. Gain 1 Force Point per Sith Warrior Level.",
        maxValue: "1 per level",
        recharge: "Long Rest",
      },
      {
        name: "Rage",
        description: "Begin at 0 Rage. At the end of each of your turns, lose 10 Rage. Gain 20 Rage when you hit with a Lightsaber attack and 10 Rage when you are hit by an attack. Maximum Rage is 8 × your Constitution score.",
        maxValue: "8 × Constitution score",
        recharge: "Combat",
      },
      {
        name: "Channel Hatred",
        description: "Gain 1 Channel Hatred charge at levels 3, 5, 7, 9, 11, 13, 15, and 17. As a Bonus Action, expend 1 charge to begin Channeling Hatred for up to 1 minute. It ends early if you complete a turn without making an attack or taking damage.",
        maxValue: "8 charges",
        recharge: "Long Rest",
      },
      {
        name: "Force Abilities Known",
        description: "Learn 1 Force Ability per Sith Warrior Level.",
        maxValue: "1 per level",
        recharge: "Permanent",
      },
    ],
    features: [
      {
        level: 1,
        name: "Lightsaber Stance",
        description: "Choose a Lightsaber Stance.",
        type: "passive",
      },
      {
        level: 2,
        name: "Furious Assault",
        description: "After you Dash, you may spend 30 Rage to make one attack with Advantage.",
        type: "active",
      },
      {
        level: 2,
        name: "Contemptuous Reflection",
        description: "After hitting with a Lightsaber attack, until the start of your next turn you may use your Reaction when targeted by a blaster attack. Make a Dexterity saving throw against the attack roll. On a success, deflect the attack and take no damage.",
        type: "active",
      },
      {
        level: 3,
        name: "Subclass",
        description: "Choose a subclass: Marauder or Juggernaut.",
        type: "subclass",
      },
      {
        level: 4,
        name: "Ability Score Improvement",
        description: "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 6,
        name: "Unnatural Might",
        description: "Gain Advantage on Strength checks and Strength saving throws.",
        type: "passive",
      },
      {
        level: 8,
        name: "Ability Score Improvement",
        description: "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 10,
        name: "Unrelenting Hatred",
        description: "Gain an additional 5 Rage whenever you gain Rage from hitting or being hit. Channel Hatred may now persist through one turn in which you neither make an attack nor take damage.",
        type: "passive",
      },
      {
        level: 11,
        name: "Contemptuous Strikes",
        description: "Expand your critical strike range by 1.",
        type: "passive",
      },
      {
        level: 12,
        name: "Ability Score Improvement",
        description: "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 14,
        name: "Eternal Rage",
        description: "When you reduce a creature to 0 HP, gain 40 Rage.",
        type: "passive",
      },
      {
        level: 16,
        name: "Ability Score Improvement",
        description: "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 18,
        name: "Avatar of the Dark",
        description: "Once per Long Rest, for 1 minute, become an avatar of the Dark Side. Rage abilities cost no Rage, Rage no longer decays, and all Lightsaber attacks have Advantage and deal an additional 1d8 damage.",
        type: "active",
      },
    ],
    subclasses: [
      {
        id: "marauder",
        name: "Marauder",
        playstyle: "The Marauder specializes in overwhelming offensive momentum while Channeling Hatred. Activating Channel Hatred immediately provides Rage, additional offensive capabilities, and an expanded Critical Hit range.\n\nCritical Hits and killing blows create opportunities to activate powerful Hatred Abilities. Depending on your selections, these may enhance your subsequent attacks, restore health, frighten enemies, or allow you to rapidly pursue another target.\n\nYour weapon selection significantly influences how you generate and expend Rage. Dual-wielding provides additional opportunities to land attacks and trigger your abilities, while heavier Lightsabers emphasize the power of individual strikes.\n\nDuring Channel Hatred, exploit vulnerable enemies and capitalize on successful attacks to maintain momentum. Outside these offensive windows, conserve your remaining resources and avoid committing to engagements that would leave you unable to confront a more dangerous threat later.",
        chooseIf: "Aggressive melee combat, critical-hit effects, offensive combinations, and powerful but limited bursts of effectiveness.",
        parentClass: "sith-warrior",
        description: "Marauders channel their hatred into relentless offensive power, gaining additional attacks and devastating abilities that trigger on critical strikes and killing blows.",
        features: [
          {
            level: 3,
            name: "Channel Hatred",
            description: "When you activate Channel Hatred, immediately gain 40 Rage, up to your maximum Rage. While Channeling Hatred, once per turn when you make an attack, make one additional attack. Increase your Critical Hit range by 1. While Channeling Hatred, Brutal Execution, Frenzied Strike, Bloodthirst, and Predation require no Action. You may activate only one of these four abilities per turn.",
            type: "passive",
          },
          {
            level: 3,
            name: "Hatred Abilities",
            description: "Select two Channel Hatred abilities.",
            type: "active",
          },
          {
            level: 7,
            name: "Additional Abilities",
            description: "Select two additional Channel Hatred abilities.",
            type: "passive",
          },
          {
            level: 10,
            name: "Additional Abilities",
            description: "Select two additional Channel Hatred abilities.",
            type: "passive",
          },
          {
            level: 15,
            name: "Additional Abilities",
            description: "Select two additional Channel Hatred abilities.",
            type: "passive",
          },
        ],
        marauderAbilities: [
          { id: "brutal-execution", name: "Brutal Execution", rageCost: 40, actionType: "Free Action", description: "When you land a Critical Hit or reduce a creature to 0 HP, all enemies within 10ft of you must succeed on a Wisdom saving throw or become Frightened for one turn. While Channeling Hatred, this requires no Action and shares a limit of one activation per turn with the other three triggered Hatred Abilities." },
          { id: "frenzied-strike", name: "Frenzied Strike", rageCost: 40, actionType: "Free Action", description: "When you land a Critical Hit or reduce a creature to 0 HP, move up to 30ft without provoking Opportunity Attacks. Your next attack has Advantage. While Channeling Hatred, this requires no Action and shares a limit of one activation per turn with the other three triggered Hatred Abilities." },
          { id: "bloodthirst", name: "Bloodthirst", rageCost: 40, actionType: "Free Action", description: "When you land a Critical Hit or reduce a creature to 0 HP, regain HP equal to half the damage rolled. While Channeling Hatred, this requires no Action and shares a limit of one activation per turn with the other three triggered Hatred Abilities." },
          { id: "crippling-slash", name: "Crippling Slash", rageCost: 40, actionType: "Bonus Action", description: "On your next hit, reduce the target's movement speed to 0 for one turn and deal an additional 1d8 damage." },
          { id: "predation", name: "Predation", rageCost: 40, actionType: "Free Action", description: "When you land a Critical Hit or reduce a creature to 0 HP, your attacks deal an additional 1d8 damage for two turns. While Channeling Hatred, this requires no Action and shares a limit of one activation per turn with the other three triggered Hatred Abilities." },
          { id: "whirling-frenzy", name: "Whirling Frenzy", rageCost: 60, actionType: "Action", description: "Make one Lightsaber attack against each enemy within 5ft of you." },
          { id: "cloak-of-pain", name: "Cloak of Pain", rageCost: 60, actionType: "Bonus Action", description: "For two turns, whenever you take damage, deal 1d6 damage to all enemies within 5ft of you." },
          { id: "undying-rage", name: "Undying Rage", rageCost: 110, actionType: "Reaction", description: "For two turns, you cannot be reduced below 1 HP." },
        ],
      },
      {
        id: "juggernaut",
        name: "Juggernaut",
        playstyle: "The Juggernaut turns hatred into extraordinary resilience. While Channeling Hatred, you gain Resistance to damage, allowing you to endure punishment that would overwhelm many other characters.\n\nTaking damage also generates Rage, which can fuel your specialized abilities and retaliation against enemy aggression. This makes incoming attacks a potential source of power rather than simply something to avoid.\n\nHowever, your resilience is not unlimited. Channel Hatred charges are finite, and deliberately exposing yourself to unnecessary damage can leave you weakened when those charges are exhausted.\n\nCommit to positions where your durability creates a meaningful advantage. Occupy contested ground, confront dangerous enemies, and use your Hatred Abilities to punish opponents who attempt to overcome you.",
        chooseIf: "Heavy frontline combat, damage resistance, retaliation, and becoming exceptionally difficult to stop during critical engagements.",
        parentClass: "sith-warrior",
        description: "Juggernauts transform themselves into unstoppable forces of destruction, channeling hatred into defensive power and retaliatory strikes that punish those who dare challenge them.",
        features: [
          {
            level: 3,
            name: "Channel Hatred",
            description: "While Channeling Hatred, gain Resistance to all damage.",
            type: "passive",
          },
          {
            level: 3,
            name: "Hatred Abilities",
            description: "Select two Channel Hatred abilities.",
            type: "active",
          },
          {
            level: 7,
            name: "Additional Abilities",
            description: "Select two additional Channel Hatred abilities.",
            type: "passive",
          },
          {
            level: 10,
            name: "Additional Abilities",
            description: "Select two additional Channel Hatred abilities.",
            type: "passive",
          },
          {
            level: 15,
            name: "Additional Abilities",
            description: "Select two additional Channel Hatred abilities.",
            type: "passive",
          },
        ],
        juggernautAbilities: [
          { id: "pain-upon-pain", name: "Pain upon Pain", rageCost: 40, actionType: "Bonus Action", description: "Once per round, after taking damage equal to more than 1/10th of your maximum HP during that round, deal 1d8 damage to all enemies within 10ft of you." },
          { id: "master-of-terror", name: "Master of Terror", rageCost: 40, actionType: "Reaction", description: "When you take damage, force up to three enemies within 10ft to make a Wisdom saving throw. On a failure, they have Disadvantage on attacks against you until the start of your next turn." },
          { id: "contemptuous-taunt", name: "Contemptuous Taunt", rageCost: 40, actionType: "Action", description: "Force an enemy within 30ft to make a Wisdom saving throw. On a failure, until the end of its turn it must spend its full movement moving toward you and attack you when it reaches you." },
          { id: "implacable-advance", name: "Implacable Advance", rageCost: 60, actionType: "Bonus Action", description: "For one turn, your movement speed cannot be reduced, you ignore Difficult Terrain, and you cannot be knocked Prone. Make one Lightsaber attack against each enemy you pass within 5ft of." },
          { id: "spiteful-rebuke", name: "Spiteful Rebuke", rageCost: 60, actionType: "Reaction", description: "When you take damage, make one attack with Advantage." },
          { id: "crushing-blow", name: "Crushing Blow", rageCost: 80, actionType: "Bonus Action", description: "After hitting with a Lightsaber attack, deal an additional 2d8 damage and force the target to make a Constitution saving throw. On a failure, it becomes Stunned for two turns." },
          { id: "executioners-grip", name: "Executioner's Grip", rageCost: 100, actionType: "Action", description: "Brutally grip an enemy. It must make a Strength saving throw. On a failure, it becomes Grappled and Restrained and takes 2d6 damage at the end of each of its turns. As an Action, it may attempt to break free with an Athletics check. Until it breaks free or 1 minute passes, you may drag it freely without impeding your movement. When an enemy attacks you, you may use your Reaction to drag the gripped target into the attack. The attacker gains Advantage, and all damage is dealt to the gripped target instead." },
          { id: "overwhelming-hatred", name: "Overwhelming Hatred", rageCost: 100, actionType: "Bonus Action", description: "For two turns, your attacks deal an additional 1d8 damage. When you hit, push the target 15ft. If it collides with a solid object, it takes an additional 2d6 damage." },
        ],
      },
    ],
  },
  {
    id: "sith-inquisitor",
    name: "Sith Inquisitor",
    playstyle: "As a Sith Inquisitor, you sacrifice personal safety in pursuit of overwhelming Force mastery. Recklessness allows you to improve the effectiveness of your Force Abilities at the expense of your Armor Class, with consecutive uses escalating both benefits and penalties.\n\nYour abilities increasingly reward maintaining offensive momentum. Continuing to deal damage can strengthen subsequent Force Abilities and allow you to capitalize on enemies you have already wounded.\n\nThe challenge is determining when to pursue greater power and when to exercise restraint. Remaining Reckless may allow you to overwhelm formidable opposition, but leaves you increasingly vulnerable if enemies survive long enough to retaliate.\n\nYour Force Point reserves are finite, making the timing and intensity of your offensive expenditure particularly important during extended operations.",
    accent: "orange",
    tagline: "Power through passion, victory through pain.",
    description:
      "The Sith Inquisitor is a Force-wielding predator who weaponizes aggression itself. By embracing Recklessness — sacrificing defense for raw offensive power — they chain abilities together in a cascade of dark side destruction. The Sith Code is not merely a philosophy for the Inquisitor: it is a combat engine, each tenet unlocking a new tier of lethal capability.",
    hitDie: "1d8",
    armorProficiencies: ["Light", "Medium"],
    weaponProficiencies: ["Lightsabers"],
    savingThrows: ["Strength", "Dexterity"],
    skills: {
      choose: 2,
      from: [
        "Athletics",
        "Deception",
        "Insight",
        "Intimidation",
        "Lore",
        "Perception",
        "Persuasion",
        "Piloting",
      ],
    },
    spellcastingAbility: "Charisma",
    resources: [
      {
        name: "Force Points",
        description:
          "Gain 2 Force Points per level. Used to power Force Abilities.",
        maxValue: "2 per level",
        recharge: "Long Rest",
      },
      {
        name: "Force Abilities Known",
        description: "Learn 1 Force Ability per level.",
        maxValue: "1 per level",
        recharge: "Permanent",
      },
    ],
    features: [
      {
        level: 1,
        name: "Lightsaber Stance",
        description:
          "Select a Lightsaber Stance to specialize in. Each stance provides a unique combat bonus.",
        type: "passive",
      },
      {
        level: 2,
        name: "Recklessness",
        description: "Sacrifice 2 AC until the end of your next turn. Gain +2 to Force Ability attack rolls and +1 to Force Ability save DCs. If you use Recklessness again on the following turn, increase both the penalty and bonuses by the same amounts, stacking with each consecutive use.",
        type: "active",
      },
      {
        level: 3,
        name: "Subclass",
        description: "Pick a subclass: Alchemist or Sorcerer.",
        type: "subclass",
      },
      {
        level: 4,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 5,
        name: "Peace is a Lie, There is only Passion",
        description: "The first time each turn you deal Force Ability damage, gain +1 to Force Ability attack rolls and save DCs until the end of your next turn. This bonus stacks up to +2.",
        type: "passive",
      },
      {
        level: 6,
        name: "Through Passion, I Gain Strength",
        description: "Whenever you deal ability damage, choose one target you damaged with an ability on your previous turn. Deal additional damage to that target equal to half the highest single damage instance you dealt this turn, rounded down.",
        type: "passive",
      },
      {
        level: 8,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 9,
        name: "Through Strength, I Gain Power",
        description:
          "Upon killing a target, gain AC equal to 1/6th of their AC (rounded down) for two turns. May be triggered twice per Short Rest.",
        type: "active",
      },
      {
        level: 11,
        name: "Through Power, I Gain Victory",
        description: "Once per turn, when you use a Force Ability that costs 3 Force Points or fewer, you may use it without spending Force Points. It cannot benefit from Power Overcharge. This feature may trigger twice per Short Rest.",
        type: "passive",
      },
      {
        level: 12,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 14,
        name: "Through Victory, my Chains are Broken",
        description:
          "You no longer trigger attacks of opportunity. You may no longer be moved against your will by any means.",
        type: "passive",
      },
      {
        level: 16,
        name: "Ability Score Improvement",
        description:
          "Increase one ability score by 2, or two ability scores by 1 each. Also gain one Talent Point.",
        type: "asi",
      },
      {
        level: 18,
        name: "The Force shall Free Me",
        description: "When you die, transfer your soul into the nearest compatible body within one mile. The target makes a Wisdom saving throw against your normal Force Ability save DC. On a failure, you possess it, overwriting its soul and body with your own and gaining its current HP. On a success, you become a bodiless Force Ghost that may attempt to possess compatible bodies within one mile of your corpse or place of death. Your current Recklessness bonuses apply to the initial possession attempt.",
        type: "active",
      },
    ],
    subclasses: [
      {
        id: "alchemist",
        name: "Alchemist",
        playstyle: "The Alchemist shapes the dark side into a customizable Alchemical Horror that operates alongside you. Through Mutagenic Abilities and Overloads, you determine how your Horror develops and what role it fulfills.\n\nYour Horror may become a powerful melee combatant, a grappling and disruption specialist, a mobile origin point for your Force Abilities, or a creature whose presence weakens nearby enemies.\n\nSelect mutations that complement one another and your own Force Abilities. A Horror that restricts enemy movement may create favorable opportunities for your attacks, while one that weakens enemy saving throws can amplify the effectiveness of your Force-based offense.\n\nYour effectiveness depends on coordinating the Horror's positioning and abilities with your own actions. It is not simply an additional source of damage, but an extension of your capabilities and a means of influencing parts of the battlefield you cannot personally occupy.",
        chooseIf: "Creature customization, companion-based combat, synergistic ability combinations, and manipulating enemies through unconventional means.",
        parentClass: "sith-inquisitor",
        description:
          "The Alchemist bends the dark side of the Force into flesh itself, creating an Alchemical Horror — a monstrous familiar that grows more terrifying with each level. By selecting and overloading mutagenic abilities, the Alchemist shapes their Horror into a unique instrument of destruction.",
        features: [
          {
            level: 3,
            name: "Alchemical Horror",
            description:
              "Using the dark side of the Force, create an Alchemical Horror completely under your control that may be commanded as a Bonus Action. It has the following base stats: HP 1d12 per level, AC 12, STR 16, DEX 14, CON 16, WIS 6, INT 8, CHA 10. Upon creation, choose two Mutagenic Abilities from the pool below. If a Talent grants you personal Mutagenic Abilities, you may choose a Mutagenic Overload instead of a new ability if you already possess its underlying personal ability. You cannot select Weirdling for yourself. Recklessness also applies to attack rolls made with your personal Mutagenic Abilities.",
            type: "active",
          },
          {
            level: 7,
            name: "Mutagenic Evolution I",
            description:
              "Gain two additional Mutagenic Abilities for your Horror. For either new ability option, you may instead choose a Mutagenic Overload for an existing ability.",
            type: "passive",
          },
          {
            level: 10,
            name: "Mutagenic Evolution II",
            description:
              "Gain three additional Mutagenic Abilities for your Horror. For any new ability option, you may instead choose a Mutagenic Overload for an existing ability.",
            type: "passive",
          },
          {
            level: 13,
            name: "Mutagenic Evolution III",
            description:
              "Gain four additional Mutagenic Abilities for your Horror. For any new ability option, you may instead choose a Mutagenic Overload for an existing ability.",
            type: "passive",
          },
        ],
        mutagenicAbilities: [
          {
            id: "rending-claws",
            name: "Rending Claws",
            description: "Grow claws capable of rending flesh and steel. Gain a 1d10 5ft melee attack.",
            overload: "Increase damage to 2d8.",
          },
          {
            id: "grasping-tendrils",
            name: "Grasping Tendrils",
            description: "Grow tendrils capable of lancing out. Gain a 1d8 20ft ranged attack. On a hit, the target must make a Strength or Dexterity saving throw (its choice) or become Grappled.",
            overload: "Increase damage to 2d6 and range to 30ft. The saving throw is made with Disadvantage.",
          },
          {
            id: "acid-spines",
            name: "Acid Spines",
            description: "Grow acidic spines capable of being launched through armor. Gain a 1d8 60ft ranged attack.",
            overload: "Increase damage to 2d8 and range to 75ft.",
          },
          {
            id: "weirdling",
            name: "Weirdling",
            description: "Gain the ability to channel your Force abilities through the Horror, enabling it to serve as the origin point for all abilities. All benefits from these abilities still apply to you, not the Horror.",
            overload: "Gain Advantage on all Force Ability attack rolls made through the Horror.",
          },
          {
            id: "flesh-bond",
            name: "Flesh-bond",
            description: "Gain the ability to transfer health between yourself and the Horror at a ratio of 4 HP lost for 1 HP transferred.",
            overload: "Change the ratio to 2 HP lost for 1 HP transferred.",
          },
          {
            id: "warped-presence",
            name: "Warped Presence",
            description: "Enemies have Disadvantage on all saving throws while within 5ft of the Horror.",
            overload: "Expand the range to 10ft.",
          },
          {
            id: "regenerative-tissue",
            name: "Regenerative Tissue",
            description: "The Horror heals 1d6 HP at the start of each of its turns.",
            overload: "Increase healing to 2d6.",
          },
          {
            id: "barbed-limbs",
            name: "Barbed Limbs",
            description: "Gain 30ft of climb speed and the ability to move on walls or ceilings without requiring any checks. Gain Advantage on Athletics checks to grapple.",
            overload: "Increase all movement and climb speed by an additional 30ft.",
          },
          {
            id: "petrifying-gaze",
            name: "Petrifying Gaze",
            description: "Enemies who begin their turn directly facing the Horror must make a Wisdom saving throw or have their movement speed halved, their AC reduced by 2, and have Disadvantage on Dexterity saving throws.",
            overload: "The Wisdom saving throw must be made with Disadvantage.",
          },
          {
            id: "tainted-slime",
            name: "Tainted Slime",
            description: "Enemies who begin their turn within 5ft of the Horror have their movement speed halved.",
            overload: "Expand the radius to 10ft.",
          },
          {
            id: "amorphous-form",
            name: "Amorphous Form",
            description: "The Horror may pass through any opening 1 inch in diameter and has Advantage on Athletics checks to break grapples.",
            overload: "The Horror may pass through openings 0.1 inches in diameter and can freely resize to Small or Large at will.",
          },
        ],
      },
      {
        id: "sorcerer",
        name: "Sorcerer",
        playstyle: "The Sorcerer specializes in converting Force Points and personal safety into devastating offensive power. Through Power Overcharge, you can expend additional Force Points to dramatically enhance the damage of your abilities.\n\nRecklessness improves the reliability of your Force Abilities and expands their Critical Hit range. Force Lightning particularly benefits from this approach, as Critical Hits allow it to chain between enemies and create opportunities for further devastation.\n\nYour greatest challenge is knowing how much power to commit. An aggressively overcharged ability may eliminate a dangerous enemy before it can retaliate, but excessive expenditure can exhaust your Force Point reserves within the opening rounds of an engagement.\n\nConsider enemy positioning, the likelihood of successful attacks, and the danger posed by your reduced defenses. Maintaining offensive momentum is valuable, but not every opponent warrants the full extent of your power.\n\nA Sorcerer is at their most dangerous when they recognize the moment at which overwhelming power can decisively change the outcome of an encounter.",
        chooseIf: "Explosive Force damage, critical-hit combinations, escalating risk, and trading long-term endurance for immediate power.",
        parentClass: "sith-inquisitor",
        description:
          "The Sorcerer amplifies the destructive potential of Force Lightning into a cascading storm of electricity. Through Recklessness, they push their Force Abilities beyond their limits — overcharging abilities, chaining lightning between targets, and ultimately unleashing a tempest that fills the battlefield.",
        features: [
          {
            level: 3,
            name: "Ionizing Potential",
            description:
              "Force Lightning gains an additional +2 damage. Critical Hits cause Force Lightning to bounce to another target within 60ft of the original target, making a new attack roll against them. Bounces do not apply Power Overcharge. This chain may continue indefinitely.",
            type: "passive",
          },
          {
            level: 3,
            name: "Unlimited Power",
            description:
              "While Recklessness is active, increase the Critical Hit range of all Force Abilities by 1 (e.g. crits on 19–20 instead of 20).",
            type: "passive",
          },
          {
            level: 3,
            name: "Power Overcharge",
            description:
              "When using a damaging Force Ability, you may spend additional Force Points up to your Proficiency Bonus. For each additional Force Point spent beyond the base cost, deal an additional 1d10 damage to one affected creature. These additional dice are part of the ability's damage roll.",
            type: "active",
          },
          {
            level: 7,
            name: "Power Overwhelming",
            description:
              "Once per Short Rest, after dealing Force Ability damage to a target, force them to make a Constitution saving throw or become Stunned until the end of their next turn.",
            type: "active",
          },
          {
            level: 10,
            name: "Overload",
            description:
              "Once per Long Rest, cast Force Lightning against every target within 10ft simultaneously.",
            type: "active",
          },
          {
            level: 13,
            name: "Lightning Storm",
            description:
              "Force Lightning now chains to two nearby targets on a Critical Hit instead of one. Increase the Critical Hit range of all Force Abilities by an additional 1.",
            type: "passive",
          },
        ],
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// FORCE ABILITIES
// ─────────────────────────────────────────────────────────────────────────────
export const forceAbilities: ForceAbility[] = [
  {
    id: "mind-trick",
    name: "Mind Trick",
    alignment: "light",
    cost: "1 Force Point",
    actionType: "Action",
    range: "Touch/Close",
    description: "The target makes a Wisdom saving throw. On a success, it becomes aware of your attempt. On a failure, you gain Advantage on Charisma checks against it.",
    tags: ["Mental", "Social"],
  },
  {
    id: "push-pull",
    name: "Push / Pull",
    alignment: "universal",
    cost: "1 Force Point",
    actionType: "Action",
    range: "60ft",
    description: "Push or pull an object weighing up to 20 lbs up to 30ft. If the object impacts a creature, that creature must make a Strength saving throw or take 1d6 damage.",
    tags: ["Telekinesis", "Utility", "Damage", "Universal"],
  },
  {
    id: "force-leap",
    name: "Force Leap",
    alignment: "universal",
    cost: "1 Force Point",
    actionType: "Bonus Action",
    range: "Self",
    description: "Gain an additional 30ft of jump distance.",
    tags: ["Movement", "Utility", "Universal"],
  },
  {
    id: "force-shove",
    name: "Force Shove",
    alignment: "light",
    cost: "2 Force Points",
    actionType: "Action",
    range: "30ft",
    description: "Push or pull an object weighing up to 200 lbs or a Medium creature up to 15ft. If you target a creature, it must make a Strength saving throw. On a failure, it takes 4d6 damage and is moved 15ft. On a success, it takes half damage and is not moved.",
    tags: ["Telekinesis", "Damage"],
  },
  {
    id: "saber-throw",
    name: "Saber Throw",
    alignment: "universal",
    cost: "1 Force Point",
    actionType: "Attack",
    range: "30ft",
    description: "Make a normal Lightsaber attack against a target within 30ft. If the attack misses, you may redirect the Lightsaber to a second target within range and make another attack. Afterward, the Lightsaber returns to your hand. These count as Lightsaber attacks for all rules and resource effects. A Versatile Lightsaber uses its one-handed damage die for these attacks.",
    tags: ["Attack", "Lightsaber", "Universal"],
  },
  {
    id: "force-healing",
    name: "Force Healing",
    alignment: "light",
    cost: "Variable Force Points",
    actionType: "Action",
    range: "Touch",
    description: "Touch a creature and spend any number of Force Points. The target regains 1d4 HP per Force Point spent.",
    tags: ["Healing", "Support"],
  },
  {
    id: "force-crush",
    name: "Force Crush",
    alignment: "light",
    cost: "4 Force Points",
    actionType: "Action",
    range: "Close",
    description: "Choose a creature and Concentrate until the start of your next turn. If you maintain Concentration, the target makes a Strength saving throw. On a failure, it takes 8d6 damage; on a success, it takes half damage.",
    tags: ["Telekinesis", "Damage", "Concentration"],
  },
  {
    id: "precognition",
    name: "Precognition",
    alignment: "light",
    cost: "2 Force Points",
    actionType: "Action",
    range: "Self",
    description:
      "Roll a d100, then ask the GM one question about the probable outcome of an action or event within the next 24 hours. The GM answers with a truthful vision that may be symbolic or incomplete, but the quality of which is heavily reliant on the result of the roll.",
    tags: ["Divination", "Utility"],
  },
  {
    id: "battle-precognition",
    name: "Battle Precognition",
    alignment: "light",
    cost: "1 Force Point",
    actionType: "Bonus Action",
    range: "300ft",
    description:
      "Choose up to three visible creatures. The GM tells you their current intended movement, target, and Action for their next turn. Their intentions may change if circumstances materially change before they act.",
    tags: ["Divination", "Tactical"],
  },
  {
    id: "detect-emotion",
    name: "Detect Emotion",
    alignment: "light",
    cost: "1 Force Point",
    actionType: "Bonus Action",
    range: "30ft",
    description: "Determine the emotional state of one creature within range.",
    tags: ["Sense", "Social"],
  },
  {
    id: "force-projection",
    name: "Force Projection",
    alignment: "light",
    cost: "Variable",
    actionType: "Action",
    range: "Variable",
    description:
      "1 FP: visible/audible illusion within 30 ft.\n2 FP: projection within 1 mile.\n3 FP: projection to a known location on the same planet.",
    tags: ["Illusion", "Utility"],
  },
  {
    id: "projectile-freezing",
    name: "Projectile Freezing",
    alignment: "universal",
    cost: "3 Force Points",
    actionType: "Action",
    range: "10ft radius",
    description: "For up to two turns while Concentrating, create a 10ft-radius zone centered on you. Projectiles entering the zone are suspended. When the effect ends, all suspended projectiles resume their paths.",
    tags: ["Defense", "Concentration", "Universal"],
  },
  {
    id: "battle-meditation",
    name: "Battle Meditation",
    alignment: "light",
    cost: "4 Force Points",
    actionType: "Action",
    range: "30ft",
    description: "For one minute, allies within 30ft gain +2 AC and +2 to attack rolls.",
    tags: ["Support", "Buff", "Concentration"],
  },
  {
    id: "force-stasis",
    name: "Force Stasis",
    alignment: "light",
    cost: "3 Force Points",
    actionType: "Action",
    range: "30ft",
    description: "Choose one creature or object within range for up to two turns. A creature makes a Strength saving throw when the ability is used and at the start of each of its turns. On a failure, it is Stunned until the start of its next turn. An affected object is suspended in place for the duration.",
    tags: ["Control", "Concentration"],
  },
  {
    id: "force-suspend",
    name: "Force Suspend",
    alignment: "light",
    cost: "5 Force Points",
    actionType: "Action",
    range: "15ft",
    description: "Choose up to three creatures within range for up to one minute while Concentrating. Each target makes a Strength saving throw when the ability is used and at the start of each of its turns. On a failure, it is Stunned until the start of its next turn.",
    tags: ["Control", "Concentration"],
  },
  {
    id: "force-barrier",
    name: "Force Barrier",
    alignment: "light",
    cost: "4 Force Points",
    actionType: "Action",
    range: "Self",
    description: "Project a curved Force barrier along the outer edge of a 15ft cone originating from you. The barrier blocks enemy movement and incoming enemy damage, while allowing allies and allied attacks to pass through. It lasts for 1 minute or until destroyed. The barrier has HP equal to your level × 5.",
    tags: ["Defense", "Concentration"],
  },
  {
    id: "induce-sleep",
    name: "Induce Sleep",
    alignment: "light",
    cost: "2 Force Points",
    actionType: "Action",
    range: "10ft",
    description:
      "Attempt to induce sleep in an enemy for 10 minutes. They may make a Wisdom saving throw to attempt to remain awake. Any damage, a loud noise, or an ally using the Help action will wake them up.",
    tags: ["Mental", "Control"],
  },
  {
    id: "mind-probe",
    name: "Mind Probe",
    alignment: "light",
    cost: "2 Force Points",
    actionType: "Action",
    range: "Touch",
    description:
      "Attempt to read the mind of a restrained, unconscious, or willing creature. After one minute, if the creature is not willing, make a contested Wisdom check against their Wisdom saving throw. On a success, read the creature's mind and learn one piece of information of your choosing. On a failure, be ejected from their mind and become unable to attempt to Mind Probe them for one day. If your target critically fails their saving throw, they become Mindbroken.",
    tags: ["Mental", "Information"],
  },
  {
    id: "energy-absorption",
    name: "Energy Absorption",
    alignment: "universal",
    cost: "1 Force Point",
    actionType: "Reaction",
    range: "Self",
    description:
      "When you would take energy, lightning, or blaster damage, make a Wisdom saving throw against DC 10 or half the incoming damage, whichever is higher. On success, take no damage. On failure, take half damage.",
    tags: ["Defense", "Reaction", "Universal"],
  },
  {
    id: "guided-navigation",
    name: "Guided Navigation",
    alignment: "universal",
    cost: "3 Force Points",
    actionType: "Action",
    range: "Self",
    description: "Divine a path forward. Make a Wisdom check; on a success, learn the path toward your objective. When used for astrogation, you may identify and plot new hyperspace routes.",
    tags: ["Divination", "Utility", "Universal"],
  },
  // ── Dark Side ──────────────────────────────────────────────────────────────
  {
    id: "force-lightning",
    name: "Force Lightning",
    alignment: "dark",
    cost: "2 Force Points",
    actionType: "Action",
    range: "60ft",
    description:
      "Make an attack against a target within 60ft with lightning, dealing 3d10 lightning damage. The target may make a Dexterity saving throw; on a failed saving throw they cannot take Reactions until the start of their next turn.",
    tags: ["Damage", "Lightning", "Dark Side"],
  },
  {
    id: "dominate-will",
    name: "Dominate Will",
    alignment: "dark",
    cost: "5 Force Points",
    actionType: "Action",
    range: "30ft",
    description:
      "Attempt to control a creature within 30ft. The target must make a Wisdom saving throw or become controlled for up to one minute. The target may repeat the saving throw at the end of each of its turns. If they critically fail their saving throw, the target does not receive another saving throw until it takes damage, and they become Mindbroken.",
    tags: ["Mental", "Control", "Concentration", "Dark Side"],
  },
  {
    id: "force-scream",
    name: "Force Scream",
    alignment: "dark",
    cost: "3 Force Points",
    actionType: "Action",
    range: "15ft cone",
    description:
      "Emit a terrifying scream in a 15ft cone. Creatures in the area take 3d8 psychic damage and must make a Constitution saving throw or become frightened until the end of their next turn.",
    tags: ["Damage", "Fear", "AOE", "Dark Side"],
  },
  {
    id: "burn-memory",
    name: "Burn Memory",
    alignment: "dark",
    cost: "3 Force Points",
    actionType: "Action",
    range: "30ft",
    description:
      "Assault a creature's mind within 30ft. The target takes 2d6 psychic damage and must make an Intelligence saving throw or have a single memory removed from their mind.",
    tags: ["Mental", "Damage", "Dark Side"],
  },
  {
    id: "thought-bomb",
    name: "Thought Bomb",
    alignment: "dark",
    cost: "6 Force Points",
    actionType: "Action",
    range: "15ft",
    description:
      "Target makes a Wisdom saving throw. On failure, implant a trigger phrase, concept, or sensory stimulus. For one hour, the first time that trigger occurs, the bomb detonates. Creatures within 20 ft make an Intelligence saving throw, taking 6d6 psychic damage on failure or half on success. The implanted target is aware something has entered its mind but does not know the trigger.",
    tags: ["Mental", "Damage", "AOE", "Dark Side"],
  },
  {
    id: "dread-mark",
    name: "Dread Mark",
    alignment: "dark",
    cost: "2 Force Points",
    actionType: "Bonus Action",
    range: "60ft",
    description: "Mark a creature within 60ft for one minute. The first time each turn you damage it, deal an additional 1d6 damage. Once during the duration, you may impose Disadvantage on any one saving throw the target makes. If the target dies while marked, all enemies within 10ft must make a Wisdom saving throw; on a failure, they become Frightened until the start of your next turn.",
    tags: ["Debuff", "Fear", "Dark Side"],
  },
  {
    id: "warp-flesh",
    name: "Warp Flesh",
    alignment: "dark",
    cost: "4 Force Points",
    actionType: "Action",
    range: "30ft",
    description:
      "Mutate a creature within 30ft. The target must make a Constitution saving throw or suffer one of the following effects of your choice for up to one minute: its speed becomes 0, it takes 2d6 damage at the start of each turn, or it has Disadvantage on attack rolls. The target may repeat the saving throw at the end of each turn.",
    tags: ["Control", "Debuff", "Concentration", "Dark Side"],
  },
  {
    id: "dark-infusion",
    name: "Dark Infusion",
    alignment: "dark",
    cost: "3 Force Points",
    actionType: "Bonus Action",
    range: "30ft",
    description:
      "Empower a friendly creature within 30ft for one minute. The target gains +2 to attack rolls and damage rolls, but takes 1d6 damage at the end of each of its turns. This effect may be cancelled at any time.",
    tags: ["Buff", "Support", "Dark Side"],
  },
  {
    id: "viral-madness",
    name: "Viral Madness",
    alignment: "dark",
    cost: "5 Force Points",
    actionType: "Action",
    range: "30ft",
    description: "A creature within 30ft makes a Wisdom saving throw. On a failure, it becomes Confused for up to one minute. At the end of each of its turns, it repeats the saving throw. On a failure, each creature within 10ft must make a Wisdom saving throw or become affected by Viral Madness. On a success, the creature is no longer Confused and becomes immune to Viral Madness for 1 hour.",
    tags: ["Mental", "Control", "Concentration", "AOE", "Dark Side"],
  },
  {
    id: "static-cage",
    name: "Static Cage",
    alignment: "dark",
    cost: "4 Force Points",
    actionType: "Action",
    range: "60ft",
    description:
      "Create a 10ft cube of crackling lightning within 60ft for up to one minute. Creatures in the area take 2d8 damage when the cage appears, and again if they attempt to leave the area or are displaced out of it. This damage may only occur once per turn. The area is difficult terrain.",
    tags: ["Lightning", "Control", "Concentration", "AOE", "Dark Side"],
  },
  {
    id: "force-choke",
    name: "Force Choke",
    alignment: "dark",
    cost: "4 Force Points",
    actionType: "Action",
    range: "30ft",
    description: "Choose a creature within 30ft. It makes a Constitution saving throw. On a failure, it becomes Restrained for up to one minute, takes 3d8 force damage at the start of each of its turns, and cannot speak. As a Bonus Action, you may deal an additional 1d8 force damage to it. At the start of each of its turns, it repeats the saving throw, ending the effect on a success.",
    tags: ["Telekinesis", "Control", "Damage", "Concentration", "Dark Side"],
  },
  {
    id: "deceive-senses",
    name: "Deceive Senses",
    alignment: "dark",
    cost: "3 Force Points",
    actionType: "Action",
    range: "30ft",
    description:
      "Distort the perception of a creature within 30ft for up to one minute. The target must make a Wisdom saving throw or suffer one of the following effects of your choice: Disadvantage on attack rolls and no Reactions, is Frightened of a creature of your choice, or is Blinded. The target may repeat the saving throw at the end of each turn.",
    tags: ["Mental", "Debuff", "Concentration", "Dark Side"],
  },
  {
    id: "drain-life",
    name: "Drain Life",
    alignment: "dark",
    cost: "3 Force Points",
    actionType: "Action",
    range: "30ft",
    description:
      "Drain vitality from a creature within 30ft. The target takes 4d8 damage and you regain hit points equal to a quarter of the damage dealt. The target may make a Constitution saving throw for half damage; on a failed saving throw it has Disadvantage on its next attack roll.",
    tags: ["Damage", "Healing", "Necrotic", "Dark Side"],
  },
  {
    id: "force-tether",
    name: "Force Tether",
    alignment: "light",
    cost: "2 Force Points",
    actionType: "Bonus Action",
    range: "60ft",
    description: "Link two targets within 60ft for one minute. Voluntary or involuntary movement affecting one target affects the other equally. Movement caused by Force Tether cannot trigger Force Tether again.",
    tags: ["Control", "Concentration", "Light Side"],
  },
  {
    id: "force-burden",
    name: "Force Burden",
    alignment: "light",
    cost: "1 Force Point",
    actionType: "Bonus Action",
    range: "30ft",
    description:
      "Select a target within 30ft. Its movement speed is reduced by half for one turn.",
    tags: ["Control", "Light Side"],
  },
  {
    id: "force-stabilize",
    name: "Force Stabilize",
    alignment: "light",
    cost: "3 Force Points",
    actionType: "Action",
    range: "60ft",
    description: "Choose a target within 60ft and Concentrate for up to six hours or until triggered. If its HP would be reduced to 0 or lower, it is instead reduced to 1 HP and cannot be reduced below 1 HP until the start of its next turn.",
    tags: ["Protection", "Healing", "Concentration", "Light Side"],
  },
  {
    id: "psychometry",
    name: "Psychometry",
    alignment: "light",
    cost: "1 Force Point",
    actionType: "Bonus Action",
    range: "Touch",
    description:
      "Touch an object and read its emotional history.",
    tags: ["Utility", "Light Side"],
  },
  {
    id: "force-sanctuary",
    name: "Force Sanctuary",
    alignment: "light",
    cost: "3 Force Points",
    actionType: "Action",
    range: "15ft",
    description: "For one minute, allies within 15ft gain Advantage on saving throws.",
    tags: ["Protection", "Aura", "Concentration", "Light Side"],
  },
  {
    id: "shared-burden",
    name: "Shared Burden",
    alignment: "light",
    cost: "1 Force Point",
    actionType: "Reaction",
    range: "30ft",
    description: "When an ally within 30ft would take damage, use your Reaction to reduce that damage by half. You take damage of the same type equal to the amount prevented.",
    tags: ["Protection", "Reaction", "Light Side"],
  },

  {
    id: "life-sense",
    name: "Life Sense",
    alignment: "universal",
    cost: "1 Force Point",
    actionType: "Action",
    range: "30ft",
    description: "For 1 minute, detect all living creatures within 30ft and know their location. This does not remove the effects of Invisibility.",
    tags: ["Detection", "Utility", "Universal"],
  },
  {
    id: "force-gust",
    name: "Force Gust",
    alignment: "universal",
    cost: "1 Force Point",
    actionType: "Action",
    range: "15ft cone",
    description: "Create a 15ft cone that extinguishes flames, disperses smoke, and pushes unsecured objects up to 30ft away from you.",
    tags: ["Utility", "Control", "Universal"],
  },
  {
    id: "heightened-awareness",
    name: "Heightened Awareness",
    alignment: "universal",
    cost: "1 Force Point",
    actionType: "Action",
    range: "Self",
    description: "For one minute, gain 15ft of Blindsense.",
    tags: ["Detection", "Utility", "Universal"],
  },
  // ── New Dark abilities ───────────────────────────────────────────────────
  {
    id: "force-torment",
    name: "Force Torment",
    alignment: "dark",
    cost: "2 Force Points",
    actionType: "Reaction",
    range: "30ft",
    description: "Choose a target within 30ft that is using an ability or Gadget. It makes a Wisdom saving throw. On a failure, it takes 2d6 damage.",
    tags: ["Damage", "Reaction", "Dark Side"],
  },
  {
    id: "feed-on-fear",
    name: "Feed on Fear",
    alignment: "dark",
    cost: "3 Force Points",
    actionType: "Bonus Action",
    range: "30ft",
    description: "Choose a target within 30ft for one minute. Once per round when it fails a saving throw, regain 1d6 HP. If it dies during the duration, you may choose a new target within 30ft.",
    tags: ["Healing", "Debuff", "Dark Side"],
  },
  {
    id: "scar-soul",
    name: "Scar Soul",
    alignment: "dark",
    cost: "3 Force Points",
    actionType: "Action",
    range: "30ft",
    description: "Choose a creature within 30ft. It makes a Constitution saving throw. On a failure, it cannot regain HP for one minute. At the start of each round, it repeats the saving throw, ending the effect on a success.",
    tags: ["Debuff", "Concentration", "Dark Side"],
  },
  {
    id: "raise-dead",
    name: "Raise Dead",
    alignment: "dark",
    cost: "5 Force Points",
    actionType: "Action",
    range: "30ft",
    description: "Choose a corpse within 30ft and raise it as a Reanimated Husk until it is destroyed or you complete your next Long Rest. You may control only one Husk at a time. It has HP equal to 5 × your level, AC 10, 20ft movement, and 10 in every ability score. Its attacks use your Force Ability modifier + Proficiency Bonus to hit and deal 1d8 + your Force Ability modifier damage. Commanding it requires a Bonus Action.",
    tags: ["Summon", "Dark Side"],
  },
  {
    id: "siphon-strength",
    name: "Siphon Strength",
    alignment: "dark",
    cost: "5 Force Points",
    actionType: "Action",
    range: "60ft",
    description: "Choose a target within 60ft. It makes a Wisdom saving throw. On a failure, reduce its Strength by 1d4 and increase your Strength by the same amount for one minute. This cannot reduce the target's Strength below 1.",
    tags: ["Debuff", "Dark Side"],
  },
  {
    id: "wither",
    name: "Wither",
    alignment: "dark",
    cost: "3 Force Points",
    actionType: "Action",
    range: "60ft",
    description: "Choose a target within 60ft. It makes a Constitution saving throw. On a failure, reduce its maximum HP by 5d6; on a success, reduce it by half that amount. This cannot reduce its maximum HP below 1. The reduction lasts until its next Long Rest.",
    tags: ["Debuff", "Dark Side"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// GADGETS
// ─────────────────────────────────────────────────────────────────────────────
export const gadgets: Gadget[] = [
  {
    id: "flamethrower",
    name: "Flamethrower",
    slots: 1,
    uses: "2 uses",
    description:
      "create a 10ft diameter patch of fire on the ground (lasts 2 turns), or a 20x5ft wall within 60ft of you. Any enemy who starts their turn in this fire or passes through it takes 3d6 damage",
    tags: ["Damage", "Area"],
    actionType: "Action",
  },
  {
    id: "remote-bomb",
    name: "Remote Bomb",
    slots: 3,
    uses: "1 use",
    description: "Plant a bomb that becomes armed after 20 seconds. Once armed, you may detonate it at any time while within comms range or set a timer. Creatures in the blast make a Dexterity saving throw for half damage.",
    tags: ["Damage", "Area"],
    actionType: "Action",
  },
  {
    id: "auto-hacking-device",
    name: "Auto-Hacking Device",
    slots: 1,
    uses: "Unlimited",
    description:
      "Gain Advantage on all Technology rolls to hack devices.",
    tags: ["Utility", "Technology"],
    actionType: "Bonus Action",
  },
  {
    id: "jetpack",
    name: "Jetpack",
    slots: 2,
    uses: "3 uses",
    description: "Gain 45ft of flying speed for 1 round.",
    tags: ["Movement", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "micro-missile-launcher",
    name: "Micro-Missile Launcher",
    slots: 1,
    uses: "1 base (2/slot extra)",
    description: "Launch a micro-missile up to 60ft, dealing 2d6 damage in a 10ft radius. Targets may make a Dexterity saving throw for half damage.",
    tags: ["Damage", "Area"],
    actionType: "Bonus Action",
  },
  {
    id: "macro-missile-launcher",
    name: "Macro-Missile Launcher",
    slots: 2,
    uses: "1 base (1/slot extra)",
    description: "Launch a macro-missile up to 60ft, dealing 4d6 damage in a 15ft radius. Targets may make a Dexterity saving throw for half damage.",
    tags: ["Damage", "Area"],
    actionType: "Bonus Action",
  },
  {
    id: "quick-seal-paste",
    name: "Quick-Seal Paste",
    slots: 1,
    uses: "1 use",
    description:
      "Fill a 5x5ft cube with quick-seal paste of similar strength to duracrete. Falls apart after one day.",
    tags: ["Utility", "Construction"],
    actionType: "Bonus Action",
  },
  {
    id: "grappling-hook",
    name: "Grappling Hook",
    slots: 1,
    uses: "5 uses/day",
    description:
      "Pull a Large or smaller creature up to 15 feet toward you, or launch a grappling hook up to 30ft to create a rope for climbing. A creature larger than you has Advantage on the Strength saving throw.",
    tags: ["Movement", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "holo-decoy",
    name: "Holo-Decoy",
    slots: 1,
    uses: "1 use",
    description:
      "Create a holographic clone of a person capable of limited action and noise generation (but not movement). Lasts 5 minutes.",
    tags: ["Illusion", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "web-launcher",
    name: "Web Launcher",
    slots: 1,
    uses: "1 use",
    description:
      "Launch a web, entangling all targets in a 10ft radius. All targets may make a Strength saving throw to break free, or free an entangled ally with the Help action, but cannot move until free.",
    tags: ["Control", "Area"],
    actionType: "Bonus Action",
  },
  {
    id: "tracking-beacon",
    name: "Tracking Beacon",
    slots: 2,
    uses: "1 use",
    description:
      "Attach a tracking beacon to a target or vehicle. Can track them anywhere within a hundred parsecs.",
    tags: ["Utility", "Surveillance"],
    actionType: "Bonus Action",
  },
  {
    id: "enhanced-sensor-suite",
    name: "Enhanced Sensor Suite",
    slots: 2,
    uses: "30 min (2/slot extra)",
    description: "Gain 60ft of Darkvision, the ability to see through up to 20ft of walls within 60ft of you and through smoke, and Advantage on Perception checks for 30 minutes.",
    tags: ["Utility", "Vision", "Surveillance"],
    actionType: "Bonus Action",
  },
  {
    id: "ionic-pulsar",
    name: "Ionic Pulsar",
    slots: 3,
    uses: "1 use",
    description:
      "Throw a beacon up to 30ft. In a 15ft radius, deal 3d6 damage to all Droids unless they pass a Constitution saving throw. Destroy all non-hardened electronics in the area.",
    tags: ["Damage", "Anti-Droid", "Area"],
    actionType: "Bonus Action",
  },
  {
    id: "smoke-projector",
    name: "Smoke Projector",
    slots: 2,
    uses: "2 uses",
    description:
      "Create a 10x10ft cloud of multispectral smoke that cannot be seen through except by an Enhanced Sensor Suite that lasts for 6 turns.",
    tags: ["Utility", "Concealment"],
    actionType: "Bonus Action",
  },
  {
    id: "breaching-charge",
    name: "Breaching Charge",
    slots: 2,
    uses: "1 use",
    description:
      "Explosively destroy up to 5ft of wall or door, dealing 2d6 damage to all enemies in a 20ft cone behind the charge.",
    tags: ["Damage", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "bio-signature-masker",
    name: "Bio-Signature Masker",
    slots: 1,
    uses: "30 min (2/slot extra)",
    description:
      "Gain the ability to mask your bio-signature, becoming invisible to bio-scans.",
    tags: ["Stealth", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "repulsor-disc",
    name: "Repulsor Disc",
    slots: 1,
    uses: "1 use",
    description:
      "Gain the ability to lift a 1000lb object 5ft off the ground for one hour.",
    tags: ["Utility", "Telekinesis"],
    actionType: "Bonus Action",
  },
  {
    id: "miniature-cutting-torch",
    name: "Miniature Cutting Torch",
    slots: 1,
    uses: "5 uses",
    description:
      "Gain the ability to cut through fences, locks, and similarly-durable items over the course of thirty seconds.",
    tags: ["Utility", "Tool"],
    actionType: "Bonus Action",
  },
  {
    id: "signal-falsifier",
    name: "Signal Falsifier",
    slots: 1,
    uses: "1 use",
    description:
      "Gain the ability to spoof a known signal with an already-known message. In cases of substantial power mismatch, may require a signal booster.",
    tags: ["Utility", "Technology"],
    actionType: "Bonus Action",
  },
  {
    id: "jamming-beacon",
    name: "Jamming Beacon",
    slots: 2,
    uses: "2 uses",
    description:
      "Jam all comms and sensors within a 30ft radius.",
    tags: ["Utility", "Technology"],
    actionType: "Bonus Action",
  },
  {
    id: "phase-shift-lockpick",
    name: "Phase-Shift Lockpick",
    slots: 2,
    uses: "Unlimited",
    description:
      "Gain Advantage on Sleight of Hand rolls against physical locks.",
    tags: ["Utility", "Infiltration"],
    actionType: "Bonus Action",
  },
  {
    id: "slicer-spike",
    name: "Slicer Spike",
    slots: 2,
    uses: "1 use",
    description:
      "Place on a computer or data-carrying wire to give Advantage on Technology rolls to hack it, and allows for continued surveillance of the computer or wire for one week unless it is removed.",
    tags: ["Technology", "Surveillance"],
    actionType: "Bonus Action",
  },
  {
    id: "aural-dampener",
    name: "Aural Dampener",
    slots: 2,
    uses: "2 uses",
    description: "Silence all sound within a 30ft radius for five minutes.",
    tags: ["Utility", "Stealth"],
    actionType: "Bonus Action",
  },
  {
    id: "micro-tractor-beam",
    name: "Micro-Tractor Beam",
    slots: 1,
    uses: "3 uses",
    description: "Pull all objects weighing up to 20 lbs in a 15ft line toward you.",
    tags: ["Utility", "Telekinesis"],
    actionType: "Bonus Action",
  },
  {
    id: "carbonite-capsule",
    name: "Carbonite Capsule",
    slots: 2,
    uses: "1 use",
    description:
      "Throw a capsule 45ft, where it explodes into a 10ft radius cloud of freezing carbonite gas. Enemies take 1d8 damage and must pass a Strength saving throw or be frozen solid for two turns. Breaking the ice with kinetic damage deals an additional 1d8 damage.",
    tags: ["Damage", "Control", "Area"],
    actionType: "Action",
  },
  {
    id: "mag-boots",
    name: "Mag-Boots",
    slots: 1,
    uses: "Unlimited",
    description:
      "Gain the ability to stick to any metal surface, no matter its angle.",
    tags: ["Movement", "Utility"],
    actionType: "Passive",
  },
  {
    id: "grenade-launcher",
    name: "Grenade Launcher",
    slots: 2,
    uses: "Unlimited (requires grenades)",
    description:
      "When you would throw or place a grenade or mine, you may launch it up to 120 feet. This uses the grenade's normal action cost.",
    tags: ["Weapon", "Area"],
    actionType: "Passive",
  },
  {
    id: "welding-kit",
    name: "Welding Kit",
    slots: 1,
    uses: "Three uses",
    description:
      "Gain the ability to weld man-sized doors and other similarly-sized things.",
    tags: ["Utility", "Tool"],
    actionType: "Bonus Action",
  },
  {
    id: "electromagnetic-attractor",
    name: "Electromagnetic Attractor",
    slots: 2,
    uses: "Unlimited",
    description:
      "Gain two electromagnetic attractors, each of which may be placed as an Action. As another action, they may be enabled or disabled. As long as they are within 45ft of each other, the two objects they are attached to will pull towards each other with 500lbs of force each. If you target an enemy with this, you must make a proficient Dexterity-based melee attack roll to successfully plant it.",
    tags: ["Utility", "Control"],
    actionType: "Action",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────────────────────────────────────────
export const skills: Skill[] = [
  {
    name: "Athletics",
    ability: "Strength",
    description: "Covers physical feats of strength, athleticism, and bodily control, including climbing, jumping, swimming, vaulting over obstacles, landing safely, maintaining balance during strenuous movement, grappling, and other physically demanding activities.",
  },
  {
    name: "Deception",
    ability: "Charisma",
    description: "Covers convincingly hiding the truth through lies, misdirection, disguise, or similar methods.",
  },
  {
    name: "Insight",
    ability: "Wisdom",
    description: "Covers reading a creature's intentions, detecting deception, and anticipating behavior.",
  },
  {
    name: "Intimidation",
    ability: "Charisma",
    description: "Covers influencing others through threats, hostile actions, or displays of force.",
  },
  {
    name: "Investigation",
    ability: "Intelligence",
    description: "Covers searching for clues and drawing conclusions from available evidence.",
  },
  {
    name: "Lore",
    ability: "Intelligence",
    description: "Covers knowledge of history, legends, cultures, organizations, and the wider lore of the galaxy.",
  },
  {
    name: "Medicine",
    ability: "Wisdom",
    description: "Covers stabilizing the dying, diagnosing illness or injury, and applying medical treatment.",
  },
  {
    name: "Perception",
    ability: "Intelligence",
    description: "Covers noticing details in your environment through your senses, including hidden creatures, distant sounds, and subtle changes.",
  },
  {
    name: "Performance",
    ability: "Charisma",
    description: "Covers entertaining an audience through music, dance, acting, storytelling, or other performances.",
  },
  {
    name: "Persuasion",
    ability: "Charisma",
    description: "Covers influencing others through tact, reason, social grace, or good faith.",
  },
  {
    name: "Piloting",
    ability: "Dexterity",
    description: "Covers operating vehicles and starships, including navigation, evasive maneuvers, combat flying, and maneuvering through hazardous environments such as asteroid fields.",
  },
  {
    name: "Sleight of Hand",
    ability: "Dexterity",
    description: "Covers tasks requiring manual dexterity, including picking pockets, planting items, and concealing objects.",
  },
  {
    name: "Stealth",
    ability: "Dexterity",
    description: "Covers concealing yourself, slipping past observers, and moving quietly.",
  },
  {
    name: "Survival",
    ability: "Wisdom",
    description: "Covers tracking, hunting, navigation through wilderness, predicting weather, and avoiding natural hazards.",
  },
  {
    name: "Technology",
    ability: "Intelligence",
    description: "Covers operating, repairing, and hacking technological devices, from slicing computer systems to jury-rigging machinery.",
  },
  {
    name: "Animal Handling",
    ability: "Wisdom",
    description: "Covers calming, controlling, and understanding animals and mounts.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CONDITIONS & KEYWORDS
// ─────────────────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
// CORE RULES
// ─────────────────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
// SPECIAL RULES
// ─────────────────────────────────────────────────────────────────────────────
export const specialRules = [
];

// ─────────────────────────────────────────────────────────────────────────────
// ACCENT COLOR UTILITIES
// ─────────────────────────────────────────────────────────────────────────────
export const accentColorMap: Record<ClassAccent, {
  text: string;
  border: string;
  bg: string;
  bgMuted: string;
  glow: string;
  badge: string;
}> = {
  blue: {
    text: "text-blue-400",
    border: "border-blue-400",
    bg: "bg-blue-400",
    bgMuted: "bg-blue-400/10",
    glow: "glow-blue",
    badge: "text-blue-400 border-blue-400/50 bg-blue-400/10",
  },
  teal: {
    text: "text-teal-400",
    border: "border-teal-400",
    bg: "bg-teal-400",
    bgMuted: "bg-teal-400/10",
    glow: "glow-teal",
    badge: "text-teal-400 border-teal-400/50 bg-teal-400/10",
  },
  red: {
    text: "text-red-400",
    border: "border-red-400",
    bg: "bg-red-400",
    bgMuted: "bg-red-400/10",
    glow: "glow-red",
    badge: "text-red-400 border-red-400/50 bg-red-400/10",
  },
  amber: {
    text: "text-amber-400",
    border: "border-amber-400",
    bg: "bg-amber-400",
    bgMuted: "bg-amber-400/10",
    glow: "glow-amber",
    badge: "text-amber-400 border-amber-400/50 bg-amber-400/10",
  },
  green: {
    text: "text-green-400",
    border: "border-green-400",
    bg: "bg-green-400",
    bgMuted: "bg-green-400/10",
    glow: "glow-green",
    badge: "text-green-400 border-green-400/50 bg-green-400/10",
  },
  orange: {
    text: "text-orange-400",
    border: "border-orange-400",
    bg: "bg-orange-400",
    bgMuted: "bg-orange-400/10",
    glow: "glow-orange",
    badge: "text-orange-400 border-orange-400/50 bg-orange-400/10",
  },
  cyan: {
    text: "text-cyan-400",
    border: "border-cyan-400",
    bg: "bg-cyan-400",
    bgMuted: "bg-cyan-400/10",
    glow: "glow-cyan",
    badge: "text-cyan-400 border-cyan-400/50 bg-cyan-400/10",
  },
  yellow: {
    text: "text-yellow-400",
    border: "border-yellow-400",
    bg: "bg-yellow-400",
    bgMuted: "bg-yellow-400/10",
    glow: "glow-yellow",
    badge: "text-yellow-400 border-yellow-400/50 bg-yellow-400/10",
  },
  purple: {
    text: "text-purple-400",
    border: "border-purple-400",
    bg: "bg-purple-400",
    bgMuted: "bg-purple-400/10",
    glow: "glow-purple",
    badge: "text-purple-400 border-purple-400/50 bg-purple-400/10",
  },
  pink: {
    text: "text-pink-400",
    border: "border-pink-400",
    bg: "bg-pink-400",
    bgMuted: "bg-pink-400/10",
    glow: "glow-pink",
    badge: "text-pink-400 border-pink-400/50 bg-pink-400/10",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// WEAPON PROPERTIES
// ─────────────────────────────────────────────────────────────────────────────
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
    description: "When this weapon hits, creatures within the listed radius take damage equal to half the damage dealt to the primary target.",
  },
  {
    name: "Spread Shot",
    description: "This weapon does not make normal weapon attacks. Instead, all creatures in the listed cone must make a Dexterity saving throw against the weapon's normal attack DC.",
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

// ─────────────────────────────────────────────────────────────────────────────
// WEAPONS
// ─────────────────────────────────────────────────────────────────────────────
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

// WEAPON MODIFICATIONS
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

// ─────────────────────────────────────────────────────────────────────────────
// SPEEDERS
// ─────────────────────────────────────────────────────────────────────────────
export interface Speeder {
  id: string; name: string; hp: number; ac: number; movement: number; occupants: number; moduleSlots: number; cost: number;
}
export const speeders: Speeder[] = [
  { id: "speeder-bike", name: "Speeder Bike", hp: 20, ac: 14, movement: 150, occupants: 1, moduleSlots: 2, cost: 8000 },
  { id: "swoop-bike", name: "Swoop Bike", hp: 15, ac: 15, movement: 200, occupants: 1, moduleSlots: 1, cost: 10000 },
  { id: "landspeeder", name: "Landspeeder", hp: 35, ac: 12, movement: 100, occupants: 4, moduleSlots: 4, cost: 15000 },
  { id: "cargo-speeder", name: "Cargo Speeder", hp: 50, ac: 12, movement: 80, occupants: 2, moduleSlots: 6, cost: 20000 },
];
export interface SpeederModule {
  id: string; name: string; slots: number; cost: number; description: string; repeatable: boolean;
}
export const speederModules: SpeederModule[] = [
  { id: "enhanced-engine", name: "Enhanced Engine", slots: 1, cost: 4000, description: "Increase tactical movement speed by 20ft. Does not affect travel speed.", repeatable: true },
  { id: "reinforced-chassis", name: "Reinforced Chassis", slots: 1, cost: 4000, description: "Increase maximum HP by 10.", repeatable: true },
  { id: "armor-plating", name: "Armor Plating", slots: 1, cost: 5000, description: "Increase vehicle AC by 1.", repeatable: true },
  { id: "cargo-bay", name: "Cargo Bay", slots: 1, cost: 2000, description: "Store two additional days’ worth of Supplies for the party.", repeatable: true },
  { id: "passenger-compartment", name: "Passenger Compartment", slots: 2, cost: 4000, description: "Increase occupant capacity by two.", repeatable: true },
  { id: "concealed-compartment", name: "Concealed Compartment", slots: 1, cost: 3000, description: "Gain Advantage on Deception checks made to conceal cargo during searches.", repeatable: false },
  { id: "silent-engine", name: "Silent Engine", slots: 2, cost: 6000, description: "Impose Disadvantage on auditory Perception checks made to detect the vehicle.", repeatable: false },
  { id: "enhanced-repulsors", name: "Enhanced Repulsors", slots: 1, cost: 4000, description: "Temporarily thrust upwards an additional 5ft to clear obstacles. Does not grant sustained flight.", repeatable: true },
];
export const speederTravel = { roughTerrain: 30, roads: 60 };
export const speederRules = [
  { title: "Operating a speeder", description: "During combat, the pilot may use an Action to move the speeder up to its movement speed. Occupants move with it and may otherwise act normally. Difficult maneuvers, pursuits and dangerous terrain may require Piloting checks at the GM’s discretion. Speeders have no dedicated mounted weapons." },
  { title: "Damage and destruction", description: "A speeder may be targeted by attacks and has its own HP and AC. Occupants may receive Cover according to its construction and the direction of attacks. When damage reduces the speeder to 0 HP, it is destroyed. Each occupant takes the full amount of damage in excess of the speeder’s remaining HP; do not divide this damage between occupants. For example, if a speeder with 5 HP carrying three people takes 10 damage, the speeder is destroyed and each of the three occupants takes 5 damage. If there is no excess damage, the occupants take no damage from this overflow rule." },
  { title: "Vehicle Modules", description: "Installed Modules cannot exceed the speeder’s Module Slots. Repeatable Modules stack; Concealed Compartment and Silent Engine may each be installed only once. Occupant capacity includes the pilot." },
  { title: "Repulsorlift movement", description: "Speeders hover above the ground and can traverse relatively uneven surfaces, but cannot sustain flight. Enhanced Repulsors grant temporary vertical thrust to clear obstacles, stacking by 5ft per installed Module." },
  { title: "Travel", description: `All speeders travel at ${speederTravel.roughTerrain} mph on rough terrain and ${speederTravel.roads} mph on roads outside combat, regardless of chassis or Enhanced Engine Modules. The GM may reduce travel speed in adverse conditions.` },
  { title: "Starship transport", description: "Speeders may be transported in ordinary starship Cargo Bays if sufficient space is available, as determined by the GM." },
];

// ─────────────────────────────────────────────────────────────────────────────
// ITEMS
// ─────────────────────────────────────────────────────────────────────────────
export interface Item {
  id: string;
  name: string;
  description: string;
  category: string;
  price?: number;
}

export const items: Item[] = [
  // ── Medical ──────────────────────────────────────────────────────────────
  {
    id: "bacta-patch",
    name: "Bacta Patch",
    category: "Medical",
    description: "Heals 2d4+2 HP.",
    price: 250,

  },

  {
    id: "bacta-autoinjector",
    name: "Bacta Autoinjector",
    category: "Medical",
    description: "Heals 4d4+4 HP.",
    price: 750,

  },

  {
    id: "stim-injector",
    name: "Stim Injector",
    category: "Medical",
    description:
      "Heal 1d6 HP and gain an additional 10ft of movement and an additional Bonus Action for five turns. Each turn after the first, take 1d6 damage.",
    price: 1500,

  },

  {
    id: "medical-kit",
    name: "Medical Kit",
    category: "Medical",
    description:
      "A medical kit containing basic first aid supplies. Grants Advantage on Medicine checks.",
    price: 500,

  },

  // ── Grenades ─────────────────────────────────────────────────────────────
  {
    id: "thermal-detonator",
    name: "Thermal Detonator",
    category: "Grenade",
    description:
      "Deals 2d6+2 damage in a 10ft area.",
    price: 1250,

  },

  {
    id: "concussion-grenade",
    name: "Concussion Grenade",
    category: "Grenade",
    description:
      "Deals 2d4 damage in a 10ft area. Propels all hit targets 5ft away from the grenade.",
    price: 500,

  },

  {
    id: "ion-grenade",
    name: "Ion Grenade",
    category: "Grenade",
    description:
      "Deals 1d6 damage in a 10ft area. Deals double damage to Shields and droids.",
    price: 750,

  },

  {
    id: "incendiary-grenade",
    name: "Incendiary Grenade",
    category: "Grenade",
    description:
      "Creates a 10ft-radius patch of fire that lasts for 3 turns. Creatures in the fire take 1d6 damage.",
    price: 750,

  },

  {
    id: "smoke-grenade",
    name: "Smoke Grenade",
    category: "Grenade",
    description:
      "Creates a 10ft-radius smoke cloud that lasts for one turn. Normal vision is obscured, but advanced sensors are unaffected.",
    price: 250,

  },

  // ── Gear & Tools ─────────────────────────────────────────────────────────
  {
    id: "mechanic-kit",
    name: "Mechanic's Kit",
    category: "Tool",
    description:
      "A kit full of tools. Grants Advantage on Technology rolls to repair mechanical devices.",
    price: 2500,

  },

  {
    id: "thiefs-kit",
    name: "Thief's Kit",
    category: "Tool",
    description:
      "A kit full of lockpicks, shims, and all other devices needed to break into places. Grants Advantage on Sleight of Hand rolls to break into physically locked places.",
    price: 2500,

  },

  {
    id: "forgery-kit",
    name: "Forgery Kit",
    category: "Tool",
    description:
      "A kit full of makeup, wigs, and all other necessities for disguises. Grants Advantage on Deception checks to maintain a disguise.",
    price: 2500,

  },

  {
    id: "nvgs",
    name: "NVGs",
	category: "Tool",
    description: "Gain 60ft of Darkvision.",
    price: 2000,
  },
  
  {
    id: "rebreather",
    name: "Rebreather",
	category: "Tool",
    description:
      "Gain the ability to breathe in low or no-oxygen environments, including underwater and in space.",
	  price: 1500,
  },
  {
    id: "motion-sensor",
    name: "Motion Sensor",
    category: "Tool",
    description:
      "A motion sensor capable of detecting any motion within 30ft. Does not see through walls, and lasts for 8 hours once placed. May be configured for remote or direct warning.",
    price: 1500,

  },

  {
    id: "compact-comms-array",
    name: "Compact Comms Array",
    category: "Tool",
    description:
      "A backpack-sized comms array capable of reaching from surface to orbit on most planets and cutting through most jamming. May not work under heavy jamming or electromagnetic interference.",
    price: 7500,

  },

  {
    id: "portable-holoprojector",
    name: "Portable Holoprojector",
    category: "Tool",
    description:
      "A small, hand-sized holoprojector capable of configuration to display data or images in a 1ft cube.",
    price: 3000,

  },

  {
    id: "personal-locator-beacon",
    name: "Personal Locator Beacon",
    category: "Tool",
    description:
      "A locator beacon visible on all emergency comm systems, capable of broadcasting your location for 50 miles in all directions, including up.",
    price: 1200,

  },

  {
    id: "commlink",
    name: "Commlink",
    category: "Tool",
    description:
      "An earpiece capable of communication with other tuned-in comms systems. It may only transmit up to 25mi away, but more powerful transmitters may be received by it further, depending on the transmitter.",
    price: 1000,

  },

  {
    id: "firestarter",
    name: "Firestarter",
    category: "Tool",
    description:
      "A small tinderbox capable of lighting small fires on appropriate material.",
    price: 100,

  },

  {
    id: "binoculars",
    name: "Binoculars",
    category: "Tool",
    description: "Binoculars capable of 5x zoom.",
    price: 500,

  },

  {
    id: "flashlight",
    name: "Flashlight",
    category: "Tool",
    description: "Capable of creating a 30ft cone of light.",
    price: 300,

  },

  {
    id: "fibercord",
    name: "Fibercord (50ft)",
    category: "Tool",
    description:
      "50ft of fibercord rope. May be ripped with a DC 17 Strength check.",
    price: 300,

  },

  {
    id: "handcuffs",
    name: "Handcuffs",
    category: "Tool",
    description:
      "Metal handcuffs capable of holding two limbs together. May be broken with a DC 19 Strength check.",
    price: 500,

  },

  {
    id: "signal-flare",
    name: "Signal Flare",
    category: "Tool",
    description:
      "A flare that shoots up 50ft, creating a flare visible for up to five miles away.",
    price: 250,

  },

  // ── Survival & Misc ───────────────────────────────────────────────────────
  {
    id: "thermal-cloak",
    name: "Thermal Cloak",
    category: "Survival",
    description:
      "An insulated, heated cloak capable of keeping warm in extreme cold.",
    price: 800,

  },

  {
    id: "emergency-raft",
    name: "Emergency Raft",
    category: "Survival",
    description:
      "An inflatable raft capable of holding four people. This raft has 5 HP, but autoinflates.",
    price: 1200,

  },

  {
    id: "anti-grav-chute",
    name: "Anti-Grav Chute",
    category: "Survival",
    description:
      "A backpack-sized safety device allowing for the complete elimination of falling damage, no matter the height. May only be used once.",
    price: 1000,

  },

  {
    id: "null-g-maneuver-pack",
    name: "Null-G Maneuver Pack",
    category: "Survival",
    description:
      "A pack that grants 30ft of fly speed, but only in zero-G environments.",
    price: 4000,

  },

  {
    id: "goggles",
    name: "Goggles",
    category: "Survival",
    description:
      "Basic plastic goggles capable of keeping most things out of your eyes.",
    price: 200,

  },

  // ── Clothing ─────────────────────────────────────────────────────────────
  {
    id: "clothes-fine",
    name: "Clothes (Fine)",
    category: "Clothing",
    description: "Fine clothes, suitable for a formal event.",
    price: 1500,

  },

  {
    id: "clothes-normal",
    name: "Clothes (Normal)",
    category: "Clothing",
    description: "Normal clothes, suitable for daily use.",
    price: 500,

  },

  {
    id: "clothes-ragged",
    name: "Clothes (Ragged)",
    category: "Clothing",
    description: "Ragged clothes, suitable for those down on their luck.",
    price: 100,

  },

  // ── Illicit ───────────────────────────────────────────────────────────────
  {
    id: "spice",
    name: "Spice",
    category: "Illicit",
    description:
      "Illicit stimulants, highly prized on the black market.",
    price: 1000,

  },

];

// ─────────────────────────────────────────────────────────────────────────────
// ARMOR
// ─────────────────────────────────────────────────────────────────────────────
export type ArmorWeight = "Light" | "Medium" | "Heavy";

export interface Armor {
  id: string;
  name: string;
  weight: ArmorWeight;
  ac: string;
  modificationSlots: number;
  stealthDisadvantage: boolean;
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

// ARMOR MODIFICATIONS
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
  {"id": "gravity-amplifier", "name": "Gravity Amplifier", "slots": 2, "cost": 5000, "category": "Mobility and physical augmentation", "compatibility": "All armor", "description": "Double your effective weight. Gain Advantage on checks to resist forced movement or being Grappled."},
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
  {"id": "interlocking-plating", "name": "Interlocking Plating", "slots": 3, "cost": 7000, "category": "Reactive combat and physical interaction", "compatibility": "All armor", "description": "While Prone, provide Half Cover to creatures directly behind you."},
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
  { title: "Armor restrictions", description: "Modifications do not remove armor proficiency requirements, Strength requirements or Stealth penalties. Any specific compatibility restriction is listed with the Modification." },
  { title: "Resolving effects", description: "Damage dealt by an armor Modification is not a separate attack or hit, cannot critically hit, and does not independently trigger Class features that activate on attacks or hits. The GM adjudicates environmental effects and physical positioning when necessary." },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHANGELOG
// ─────────────────────────────────────────────────────────────────────────────
export type ChangelogCategory = string;

// ─────────────────────────────────────────────────────────────────────────────
// SUPPLIES
// ─────────────────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
// SHIPS
// ─────────────────────────────────────────────────────────────────────────────
export interface ShipStats {
  str: number;
  dex: number;
  con: number;
  int?: number;
}
export interface Ship {
  id: string;
  name: string;
  crew: string;
  moduleSlots: number;
  cost: number;
  stats: ShipStats;
  hp: number;
  ac: number;
  movement: number;
  turning: number; // Maximum total heading change per turn, in degrees.
  maxWeapons: number;
  criticalThreshold: number;
  description: string;
  freeWeapon: string;
  includedModules?: string[];
}
export const ships: Ship[] = [
  { id: "fighter", name: "Fighter", crew: "1–2", moduleSlots: 2, cost: 125000, stats: { str: 8, dex: 16, con: 6, int: 10 }, hp: 40, ac: 16, movement: 100, turning: 180, maxWeapons: 2, criticalThreshold: 15, description: "A small 1–2 person starship equipped with a basic hyperdrive. Agile and fast, but fragile.", freeWeapon: "Light Turbolaser Battery — 0 credits, 1d4 damage, 25nmi range, DEX-based; choose a fixed Frontal or Broadside mounting, or spend 1 Module Slot for a Turreted mounting" },
  { id: "light-freighter", name: "Light Freighter", crew: "3–4", moduleSlots: 8, cost: 350000, stats: { str: 14, dex: 10, con: 12, int: 10 }, hp: 60, ac: 14, movement: 60, turning: 90, maxWeapons: 3, criticalThreshold: 20, description: "A 3–4 person starship equipped with a hyperdrive and substantial room for customization. Converting it into a dedicated combat ship requires significant modification.", freeWeapon: "Light Turbolaser Battery — 0 credits, 1d4 damage, 25nmi range, DEX-based; choose a fixed Frontal or Broadside mounting, or spend 1 Module Slot for a Turreted mounting" },
  { id: "corvette", name: "Corvette", crew: "3–4", moduleSlots: 5, cost: 600000, stats: { str: 12, dex: 14, con: 10, int: 10 }, hp: 70, ac: 15, movement: 60, turning: 90, maxWeapons: 4, criticalThreshold: 25, description: "A 3–4 person light military ship designed for patrol and low-intensity combat.", freeWeapon: "Light Turbolaser Battery — 0 credits, 1d4 damage, 25nmi range, DEX-based; choose a fixed Frontal or Broadside mounting, or spend 1 Module Slot for a Turreted mounting", includedModules: ["Turbolaser Battery or Ion Cannon", "Deflector Shields"] },
  { id: "heavy-freighter", name: "Heavy Freighter", crew: "5–6", moduleSlots: 16, cost: 900000, stats: { str: 16, dex: 8, con: 14, int: 8 }, hp: 100, ac: 12, movement: 40, turning: 45, maxWeapons: 5, criticalThreshold: 30, description: "A 5–6 person starship built for heavy cargo hauling and extensive customization.", freeWeapon: "Light Turbolaser Battery — 0 credits, 1d4 damage, 25nmi range, DEX-based; choose a fixed Frontal or Broadside mounting, or spend 1 Module Slot for a Turreted mounting" },
  { id: "frigate", name: "Frigate", crew: "5–6", moduleSlots: 12, cost: 1500000, stats: { str: 14, dex: 12, con: 12, int: 10 }, hp: 120, ac: 13, movement: 40, turning: 45, maxWeapons: 6, criticalThreshold: 35, description: "A 5–6 person military starship designed for long-range patrol and escort duty.", freeWeapon: "Light Turbolaser Battery — 0 credits, 1d4 damage, 25nmi range, DEX-based; choose a fixed Frontal or Broadside mounting, or spend 1 Module Slot for a Turreted mounting", includedModules: ["Two of: Turbolaser Battery, Ion Cannon, Concussion Missile Battery, Fighter Bay, or Sensor Suite", "Deflector Shields or ECM Suite"] },
];

export type ShipWeaponMount = "frontal" | "broadside" | "turreted";

export const shipWeaponMounts: { id: ShipWeaponMount; name: string; extraSlots: number; description: string }[] = [
  { id: "frontal", name: "Frontal", extraSlots: 0, description: "A 90° arc centered on the ship's forward heading (45° to either side)." },
  { id: "broadside", name: "Broadside", extraSlots: 0, description: "Two 90° arcs, centered on the port and starboard sides. A weapon may fire to either side, but not both in the same turn; its normal firing and reload limits still apply." },
  { id: "turreted", name: "Turreted", extraSlots: 1, description: "A 360° firing arc. Requires one additional Module Slot per weapon, with no increase in purchase price." },
];

export interface ShipModule {
  id: string;
  name: string;
  slots: number;
  cost: number;
  description: string;
}
export const shipModules: ShipModule[] = [
  { id: "light-missile-pod", name: "Light Missile Pod", slots: 1, cost: 60000, description: "Fires three missiles, each dealing 1d4+1 damage at 25nmi range. Each may be individually targeted. Takes one turn to reload. Choose Frontal or Broadside mounting at the listed slot cost, or Turreted mounting for +1 Module Slot." },
  { id: "turbolaser-battery", name: "Turbolaser Battery", slots: 1, cost: 45000, description: "1d8 damage, 100nmi range, STR-based. Choose Frontal or Broadside mounting at the listed slot cost, or Turreted mounting for +1 Module Slot." },
  { id: "ion-cannon", name: "Ion Cannon", slots: 1, cost: 50000, description: "1d4 damage, 50nmi range, STR-based. Deals 3x damage to Shields, and on a critical, cause a Systems Critical. After one day, this System Critical is automatically repaired. Choose Frontal or Broadside mounting at the listed slot cost, or Turreted mounting for +1 Module Slot." },
  { id: "concussion-missile-battery", name: "Concussion Missile Battery", slots: 1, cost: 60000, description: "1d12+4 damage, 30nmi range, DEX-based. Takes one turn to reload after firing. Choose Frontal or Broadside mounting at the listed slot cost, or Turreted mounting for +1 Module Slot." },
  { id: "fighter-bay", name: "Fighter Bay", slots: 1, cost: 20000, description: "Allows the ship to carry one fighter with it and deploy it as needed. May not be used on Fighters." },
  { id: "defensive-ecm", name: "Defensive ECM", slots: 1, cost: 100000, description: "Add +2 AC. May only install 2." },
  { id: "offensive-ecm", name: "Offensive ECM", slots: 2, cost: 100000, description: "Designate one enemy target at no action cost. Its weapon range is reduced by 20nmi. You may change the designated target at no action cost." },
  { id: "reinforced-hull", name: "Reinforced Hull", slots: 1, cost: 45000, description: "Adds 15 HP." },
  { id: "deflector-shields", name: "Deflector Shields", slots: 1, cost: 90000, description: "Adds 20 Shields. This regenerates after 6hrs." },
  { id: "extra-engines", name: "Extra Engines", slots: 2, cost: 80000, description: "Adds +10nmi movement." },
  { id: "smuggler-compartment", name: "Smuggler Compartment", slots: 1, cost: 30000, description: "Allows carrying of 5 tons of cargo or 5 people in a hidden compartment, shielded from scanners." },
  { id: "cargo-bay", name: "Cargo Bay", slots: 1, cost: 20000, description: "Allows carrying of 10 tons of cargo or 10 people." },
  { id: "tractor-beam", name: "Tractor Beam", slots: 4, cost: 220000, description: "Target a ship of your size or smaller within 10nmi and make a contested Strength check. On a success, the target's movement becomes 0, and you may pull it adjacent to your ship." },
  { id: "sensor-suite", name: "Sensor Suite", slots: 2, cost: 55000, description: "Add +2 to Perception checks." },
  { id: "interdictor-field", name: "Interdictor Field", slots: 12, cost: 3000000, description: "Blocks all hyperspace jump attempts in a 1000nmi radius." },
  { id: "repair-systems", name: "Repair Systems", slots: 3, cost: 160000, description: "Repairs 5 HP per day, up to three-quarters of the ship's maximum HP. It may also permanently repair one Systems Critical between port stops." },
  { id: "escape-pods", name: "Escape Pods", slots: 1, cost: 15000, description: "Upon ship destruction, allows all crew members to escape safely." },
  { id: "fire-control-system", name: "Fire Control System", slots: 1, cost: 100000, description: "Add +2 to weapon attacks." },
  { id: "brig", name: "Brig", slots: 1, cost: 18000, description: "Allows for the secure holding of 2 prisoners." },
  { id: "eva-locker", name: "EVA Locker", slots: 1, cost: 12000, description: "Allows for EVA excursions of all crewmembers." },
  { id: "meditation-chambers", name: "Meditation Chambers", slots: 2, cost: 120000, description: "Gain Advantage on all rolls made as part of Force Abilities while inside the Meditation Chambers." },
  { id: "security-systems", name: "Security Systems", slots: 2, cost: 60000, description: "Gain perfect knowledge of all enemy locations within the ship, and gain Advantage on all rolls during the first round of combat within your ship." },
  { id: "cloaking-module", name: "Cloaking Module", slots: 2, cost: 150000, description: "Gain the ability to become Invisible in space for 6 hours. All actions except for movement break this cloak. Cannot be used on anything larger than a Light Freighter or Corvette." },
  { id: "comms-jammer", name: "Comms Jammer", slots: 2, cost: 180000, description: "Block enemy communications within a 1000nmi radius. Active jamming reveals your own position." },
  { id: "hydroponics-bay", name: "Hydroponics Bay", slots: 2, cost: 35000, description: "Increase onboard Supplies by 30." },
  { id: "decoy-launcher", name: "Decoy Launcher", slots: 1, cost: 45000, description: "Launch a decoy to mimic your ship. Roll Dexterity against the target's Perception. On a success, all attacks and Concussion Missiles targeting your ship are diverted to the decoy unless the missiles were launched within 10nmi." },
  { id: "point-defense-battery", name: "Point-Defense Battery", slots: 1, cost: 65000, description: "Once per turn, target a single enemy missile attack and roll a Dexterity saving throw. If higher than the attack roll, negate the attack. Point-defense fire is not restricted by firing arcs and does not require a Turreted mounting. Point-Defense Batteries are defensive modules and do not count toward Max Weapons." },
];

export const shipRules = {
  movementAndFacing: "Track each ship's heading. A ship may move up to its Movement in its current forward direction and may change heading in 45° increments before or during movement. The total absolute heading change during its turn cannot exceed its Turning allowance. Turning in place is permitted and consumes this allowance. Movement is optional.",
  firingSequence: "Resolve all ship movement and turning before firing offensive weapons. Determine range and firing arcs from the ship's final position and heading. Once the ship begins firing, it cannot voluntarily move or turn again that turn. Each weapon retains its normal firing and reload limits. Reactive point-defense fire retains its normal timing.",
  weaponMounting: "When installing an offensive weapon, choose a Frontal, Broadside, or Turreted mounting. Frontal weapons fire within 45° of the forward heading. Broadside weapons fire within 45° of either side (port or starboard), but may only fire to one side per turn. Turreted weapons fire in any direction and cost one additional Module Slot, not additional credits. The free Light Turbolaser Battery and included offensive weapons may use a Frontal or Broadside mounting for no additional slots; converting them to Turreted mountings costs one Module Slot each. A target exactly on an arc boundary is eligible for either adjacent arc. Point-Defense Batteries are exempt from these restrictions.",
  moduleInstallation: "Installing or replacing a ship module requires 1 week of downtime and costs 20% of the incoming module's purchase price. A removed module must either be stored somewhere capable of holding it or abandoned.",
  repairs: "Ships do not regain HP from normal downtime unless they are in port or have Repair Systems. Systems Criticals can normally be permanently repaired only in port; Repair Systems may permanently repair one Systems Critical between port stops.",
  criticalRerolls: "If a Systems Critical cannot further affect the ship, reroll until a valid Systems Critical is generated. If no valid Systems Criticals remain, start a new Fire instead. Each Fire is tracked separately and begins at 1d6 damage.",
};

export interface SystemsCritical {
  roll: number;
  name: string;
  description: string;
}
export const systemsCriticals: SystemsCritical[] = [
  { roll: 1, name: "Disabled Engines", description: "You may no longer move or turn. After one day, this automatically upgrades to Damaged Engines." },
  { roll: 2, name: "Disabled Weapons", description: "Roll among all your weapons, and disable the one selected." },
  { roll: 3, name: "Disabled Generators", description: "You can no longer gain Shields, and gain Disadvantage on Perception checks." },
  { roll: 4, name: "Disabled Comms", description: "You may no longer communicate externally." },
  { roll: 5, name: "Damaged Engines", description: "You now move at half speed." },
  { roll: 6, name: "Damaged Generators", description: "You now recharge Shields at half speed, and may only regenerate up to half of your normal maximum. Gain Disadvantage on Perception Checks." },
  { roll: 7, name: "Damaged Module", description: "Roll among all your modules, and disable the one selected. Anything stored in said module is destroyed." },
  { roll: 8, name: "Fire", description: "At the start of each of the ship's turns, each Fire deals its current damage. A new Fire begins at 1d6 damage. After taking the damage, make a Constitution saving throw with a DC equal to half the ship's Critical Damage Threshold. On a success, that Fire is extinguished. On a failure, increase that Fire's damage by 1d6 for its next turn. Track each Fire separately." },
];

export interface ChangelogChange {
  category: ChangelogCategory;
  description: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  summary: string;
  changes: ChangelogChange[];
}

export const changelog: ChangelogEntry[] = [
  {
    version: "0.3.42",
    date: "2026-12-05",
    summary: "Added collapsible operation-wide clocks.",
    changes: [
      { category: "Website", description: "The persistent Operation Planner clock panel now defaults to compact dials with quick adjustments, can be expanded or minimized to a header, and remembers the display preference locally. Adding a clock opens its settings. No mechanical changes." },
    ],
  },
  {
    version: "0.3.41",
    date: "2026-12-05",
    summary: "Streamlined the Operation Planner based on GM feedback.",
    changes: [
      { category: "Website", description: "Made operation-wide and encounter clocks directly visible, compacted the editor and consolidated redundant fields with backward-compatible saved data migration. Removed the duplicate Resources & Opposition calculator; retained individual encounter EP totals. Moved export into a dedicated action and dialog. No mechanical or site-wide visual changes." },
    ],
  },
  {
    version: "0.3.40",
    date: "2026-12-05",
    summary: "Added the Operation Planner for open-ended GM preparation, retaining the v0.3.38 visual baseline.",
    changes: [
      { category: "Website", description: "Added locally saved operations, interconnected objectives, encounters and opportunities, locations, NPCs, factions, complications, rewards, optional segmented clocks and GM-approved clock effects. Includes Bestiary rosters, existing EP budgets, conditional attrition guidance, templates, backup/import and separate GM and player exports. No mechanical changes." },
    ],
  },
  {
    version: "0.3.38",
    date: "2026-12-03",
    summary: "Restored a distinctive tactical sci-fi visual identity.",
    changes: [
      { category: "Website", description: "Refreshed the homepage, class accents, ability catalogues, talent trees and calculator styling. Added supplied Republic, Separatist, Imperial and Rebel insignia to the Bestiary faction tabs, dossiers and headers. Preserved existing navigation, rules and tools. No mechanical changes." },
    ],
  },
  {
    version: "0.3.37",
    date: "2026-12-03",
    summary: "Refreshed website navigation and presentation, with new onboarding and reference tools.",
    changes: [
      { category: "Website", description: "Added Getting Started, class comparison, searchable rules index with local bookmarks, equipment comparison, persistent sidebar settings and contextual class navigation. Expanded catalogue filters and refreshed the homepage while preserving existing pages and rules. No mechanical changes." },
    ],
  },
  {
    version: "0.3.36",
    date: "2026-12-03",
    summary: "Restored inline rules definitions in guides and references.",
    changes: [
      { category: "Website", description: "Restored glossary tooltips in guides, Quick References, rules, enemy statblocks, character and equipment references, and catalogue pages. Shared rule text preserves glossary links; explicit property labels show context-specific definitions. No rules changed." },
    ],
  },
  {
    version: "0.3.35",
    date: "2026-12-02",
    summary: "Added Player and GM Quick References.",
    changes: [
      { category: "Player Guide", description: "Added a searchable Player Quick Reference for combat, conditions, equipment, skills and resource recovery." },
      { category: "GM Guide", description: "Added a searchable GM Quick Reference for Encounter Points, enemy traits, structural damage and operational adjudication." },
      { category: "Website", description: "Added both references to the grouped navigation and home dashboard, linked them from their respective guides, and included the existing printable reference draft. No rules changed." },
    ],
  },
  {
    version: "0.3.34",
    date: "2026-12-02",
    summary: "Added interactive subclass guides to the Player Guide.",
    changes: [
      { category: "Player Guide", description: "Added a Subclass Guides chapter with a class-grouped selector and individual tactical advice for all sixteen subclasses. Only the selected subclass's guide is displayed. No mechanics changed." },
    ],
  },
  {
    version: "0.3.33",
    date: "2026-12-01",
    summary: "Added a practical Player Guide and grouped website navigation by purpose.",
    changes: [
      { category: "Player Guide", description: "Added advice on preparation, Cover and Exposure, grenades and equipment, teamwork, resource management, objectives and retreat." },
      { category: "Website", description: "Grouped the sidebar and home dashboard into Player Tools, Character Tools, Equipment & Vehicles, GM Tools and Site. Existing page URLs are unchanged." },
    ],
  },
  {
    version: "0.3.32",
    date: "2026-12-01",
    summary: "Streamlined encounter design and environmental destruction guidance.",
    changes: [
      { category: "GM Guide", description: "Simplified EP guidance, expanded battlefield role examples to include Imperial and Rebel forces, and reorganized structural damage rules for readability." },
      { category: "Rules", description: "Clarified Environmental Destruction without changing thresholds, modifiers or condition changes. Moved the ST-X reinforcement-cost clarification to its Bestiary entry. EP contributions, difficulty multipliers and enemy costs are unchanged." },
    ],
  },
  {
    version: "0.3.31",
    date: "2026-12-01",
    summary: "Refined Encounter Point progression and expanded operational attrition guidance.",
    changes: [
      { category: "Encounters", description: "Standard EP now equals the sum of each character's contribution: 5 × level + 0.25 × max(0, level − 5) × (level − 18). Levels 1–5 and 18 retain their previous contributions; intermediate budgets are reduced. Apply difficulty before rounding down. Existing enemy EP costs and difficulty multipliers are unchanged; there are no enemy-count multipliers." },
      { category: "GM Guide", description: "Added a level-by-level EP reference, mixed-level example, guidance on large formations of inexpensive enemies, and operational benchmarks for three and four consecutive Standard encounters without recovery. The revised budgets remain provisional for playtesting." },
      { category: "Website", description: "Updated the Encounter Calculator and glossary to use the revised EP progression, including fractional contributions for mixed-level parties." },
    ],
  },
  {
    version: "0.3.30",
    date: "2026-11-30",
    summary: "Added Flanker and a dedicated page for sixteen Level 5 pregenerated characters.",
    changes: [
      { category: "Fighting Styles", description: "Added Flanker for Troopers and Bounty Hunters: increase critical range by 1 when making weapon attacks against Medium creatures that do not benefit from Cover against the attack." },
      { category: "Character Creation", description: "Added a searchable, class-filtered Pregenerated Characters page with one Level 5 example for each subclass, including combat statistics, equipment, talents, selected abilities, play guidance and downloadable character references." },
    ],
  },
  {
    version: "0.3.29",
    date: "2026-11-29",
    summary: "Reworked and expanded Fighting Styles from six to fifteen choices.",
    changes: [
      { category: "Fighting Styles", description: "Replaced Blaster with Rifleman (+2 ranged weapon accuracy against creatures from which you benefit from physical Cover). Removed the flat +1 accuracy bonus from Close Quarters Shooter and clarified Two-Weapon Fighting's offhand damage bonus. Defense, Heavy Weapon Fighting and Gadgeteer are unchanged." },
      { category: "Fighting Styles", description: "Added Skirmisher, Suppressor, Siege Gunner, Interceptor, Bodyguard, Brawler, Ambusher, Grenadier and Duelist. Fighting Styles remain available to Troopers and Bounty Hunters, with Gadgeteer exclusive to Bounty Hunters. Lightsaber Stances are unchanged." },
    ],
  },
  {
    version: "0.3.28",
    date: "2026-11-29",
    summary: "Added modification compatibility and category filters to the Configuration Calculator.",
    changes: [
      { category: "Equipment Tools", description: "The calculator defaults to upgrades compatible with the selected base equipment, with an option to browse all upgrades and filter weapon and armor modifications by catalogue category. Search combines with the filters; installation prerequisites and remaining slots are still checked separately." },
    ],
  },
  {
    version: "0.3.27",
    date: "2026-11-29",
    summary: "Corrected Point-Defense Battery classification in the Configuration Calculator.",
    changes: [
      { category: "Equipment Tools", description: "Point-Defense Batteries consume Module Slots but do not count toward Max Weapons. Clarified the module description to match this existing rule." },
    ],
  },
  {
    version: "0.3.26",
    date: "2026-11-29",
    summary: "Added the Configuration Calculator and corrected GM Guide equipment price benchmarks.",
    changes: [
      { category: "Equipment Tools", description: "Added a stateless calculator for weapon, armor, speeder and starship configurations with compatibility and capacity checks, cost breakdowns, module and mounting selection, resulting statistics and copyable summaries." },
      { category: "GM Guide", description: "Corrected Bacta Patch (250 credits) and Thermal Detonator (1,250 credits) price benchmarks and clarified Fighter Bay installation costs. No actual equipment prices or combat rules changed." },
    ],
  },
  {
    version: "0.3.25",
    date: "2026-11-29",
    summary: "Expanded the Bestiary’s tactics guidance for all six Boss entries.",
    changes: [
      { category: "Enemies & GM Guidance", description: "Added practical guidance for running the ST-X Super Tactical Droid, Clone Commando, Imperial Inquisitor, Sith Assassin, Jedi Knight, and Rebel SpecForce Operative, including ability timing, squad coordination, positioning and counterplay. No statistics, abilities or EP costs changed." },
    ],
  },
  {
    version: "0.3.24",
    date: "2026-11-29",
    summary: "Completed provisional Encounter Point coverage for all current Bestiary enemies.",
    changes: [
      { category: "Encounters", description: "Assigned EP costs to the six remaining unrated enemies: Clone Combat Engineer (25), MagnaGuard (65), Clone Commando (95), Jedi Knight (150), ST-X Super Tactical Droid (160), and Sith Assassin (180). All 41 current enemies now have provisional EP costs." },
      { category: "GM Guide", description: "Clarified that a four-member Clone Commando squad costs 380 EP and that the ST-X's intrinsic Emergency Reinforcements are included in its own EP cost. Existing enemy stats, abilities and encounter budgets are unchanged." },
    ],
  },
  {
    version: "0.3.23",
    date: "2026-11-29",
    summary: "Added the Rebel Alliance specialist roster and SpecForce squad encounter.",
    changes: [
      { category: "Enemies", description: "Added ten Rebel specialists and a SpecForce Operative with four mutually exclusive specializations. Rebel doctrine emphasizes ambushes, limited ordnance, anti-vehicle warfare and withdrawal rather than conventional infantry or mechanization." },
      { category: "Enemy Traits", description: "Guerrilla Warfare grants all Rebel creatures +2 Initiative." },
      { category: "Combat", description: "Rebel Marksman Prepared Shot and SpecForce Sniper Precision Elimination require an Action to line up a visible target and Concentration until the start of the next turn; moving interrupts the preparation. The shot releases without an additional Action." },
      { category: "Encounters", description: "Assigned provisional EP costs to the Rebel roster. Marksmen cost 25 EP; SpecForce Operatives cost 60 EP each (240 EP for the full four-member squad). Prepared ambushes can be substantially more dangerous than their nominal budget." },
    ],
  },
  {
    version: "0.3.22",
    date: "2026-11-29",
    summary: "Standardized environmental destruction around structural damage thresholds and three terrain conditions, without terrain HP tracking.",
    changes: [
      { category: "Combat Rules", description: "Terrain has Healthy, Damaged and Destroyed conditions. Structural damage thresholds are 5, 10, 20, 30 and 50; individual damaging effects advance one condition at the threshold or two at twice the threshold. Damage never accumulates. Explosives deal double damage to physical Cover before threshold comparisons." },
      { category: "Enemies", description: "TX-225 Crush Obstacle automatically advances adjacent non-Fortified obstacles by one condition. AT-DT Siege Artillery uses twice its damage roll against each affected obstacle's threshold. Creature and Vehicle statistics and EP costs are unchanged." },
      { category: "Equipment & GM Guide", description: "Clarified that environmental damage modifiers apply to threshold comparisons and added the three-condition terrain rules, examples and preparation guidance to Designing Battlefields." },
    ],
  },
  {
    "version": "0.3.21",
    "date": "2026-11-29",
    "summary": "Introduced the Galactic Empire enemy roster: eleven regular enemies and an Imperial Inquisitor boss, with provisional Encounter Points.",
    "changes": [
      {
        "category": "Enemies",
        "description": "Added Stormtroopers, Stormtrooper Sergeants, Heavy Stormtroopers, Imperial Probe Droids, Death Troopers, Purge Troopers, AT-RTs, AT-DPs, TX-225 Occupiers, AT-DTs, AT-STs, and Imperial Inquisitors."
      },
      {
        "category": "Imperial Doctrine",
        "description": "Conventional Imperial infantry gain +1 to attack rolls within 15ft of an operational allied Vehicle. Stormtroopers carry Vibroknives instead of Thermal Detonators. AT-RT pilots benefit from Three-Quarters Cover."
      },
      {
        "category": "Elite Enemies",
        "description": "Death Troopers Concentrate to release a Charged Shot on their next turn; Purge Troopers punish activated abilities and Gadgets within reach, not just Force Abilities."
      },
      {
        "category": "Encounters",
        "description": "Assigned provisional Encounter Point costs to all twelve Imperial enemies. Added Imperial and Vehicle enemy traits. The AT-AT remains reserved for a future special encounter."
      }
    ]
  },
  {
    version: "0.3.20",
    date: "2026-11-29",
    summary: "Added provisional Encounter Points for twelve Republic and Separatist enemies, a point-buy encounter calculator, and GM guidance on encounter budgets.",
    changes: [
      { category: "Encounters", description: "Standard budget equals five times total party level. Easy, Moderate, Hard, Severe and Overwhelming budgets are 50%, 75%, 125%, 150% and 200%+ of Standard respectively, rounded down. No enemy-count multipliers; costs are provisional guidelines." },
      { category: "Enemies", description: "Assigned Encounter Points to six Clone and six Droid units, including ARC Troopers (60 EP). Other enemies remain unrated until their costs are established." },
      { category: "Enemies", description: "Increased Droideka Encounter Point cost from 45 to 55 following provisional combat simulation results. Combat statistics are unchanged." },
      { category: "Website", description: "Added an interactive Encounter Calculator with mixed-level party support, faction filtering, live totals and copyable encounter rosters." },
    ],
  },
  {
    version: "0.3.19",
    date: "2026-11-28",
    summary: "Introduced modular weapon and armor customization and lightweight speeder rules, expanded High Recoil to reward environmental destruction, reduced consumable prices, and adjusted Agent starting equipment.",
    changes: [
      { category: "Armor", description: "Added 2–12 Modification Slots across ten armor types and 32 specialized Armor Modifications for movement, physical interaction, concealment and protection. Grounding Circuit requires a Reaction and a DC 14 Constitution saving throw to replace Stunned with Slowed." },
      { category: "Weapons", description: "Added 2/4/6 Modification Slots to all weapons and 32 specialized Weapon Modifications. Existing weapon drawbacks remain intact, including Loading and Clumsy." },
      { category: "High Recoil", description: "Missed attacks against creatures benefiting from physical Cover deal normal weapon damage to the Cover instead. Spread Shot damages destructible Cover within its cone; terrain damage modifiers apply." },
      { category: "Economy", description: "Reduced the prices of Bacta Patches (250), Bacta Autoinjectors (750), Stim Injectors (1,500), Thermal Detonators (1,250), Concussion Grenades (500), Ion and Incendiary Grenades (750 each), Smoke Grenades (250), and Anti-Grav Chutes (1,000 credits). Item effects are unchanged." },
      { category: "Agent", description: "Agents now start with Fiber Armor instead of Advanced Combat Suit armor. Other starting equipment remains unchanged." },
      { category: "Speeders", description: "Added four speeder chassis and eight Modules, standard travel speeds of 30 mph over rough terrain and 60 mph on roads, and Action-based tactical movement. Destroyed speeders deal the full excess damage to every occupant, without dividing it between occupants." },
    ],
  },
  {
    version: "0.3.18",
    date: "2026-11-28",
    summary: "Added class and subclass playstyle guidance, a transition guide for D&D and SW5e players, a searchable rules glossary, inline rules cross-references, and class level filters. Refined character configurations, clarified resource and ability interactions, and adjusted selected Talents, Gadgets, Force Abilities, and Athletics.",
    changes: [
      { category: "Classes", description: "Added Playstyle guidance to all eight classes and sixteen subclasses, including player preference summaries for each subclass. No mechanical changes." },
      { category: "Player Guide", description: "Added Coming from 5e?, a guide to familiar mechanics, class resources, tactical combat, character progression, Supplies, and other differences for D&D and SW5e players." },
      { category: "Website", description: "Added a searchable rules glossary, inline rules cross-references, and optional class/subclass level filters." },
      { category: "Guardian", description: "Tier 1B Wisdom check DC reduced to 14. Tier 3A Perfect Riposte remains Reaction-free but may activate at most twice between the starts of your turns." },
      { category: "Jedi Consular", description: "Attacks generated by Synergy cannot trigger Synergy again." },
      { category: "Shadow", description: "Unified Impulse explicitly applies to all Actions and Bonus Actions; other requirements remain in effect." },
      { category: "Commando", description: "Sonic Shot costs 2 EC. Its 4 EC Overcharge also inflicts Slowed on failed saves until the start of your next turn." },
      { category: "Vanguard", description: "Maximum Shields from all sources equal ten times character level. Power Redistribution may be reserved for one Reaction-free normal Riot Strike before the start of your next turn; Overcharges remain excluded." },
      { category: "Smuggler", description: "Clarified that ability-generated attacks do not restore Energy. Greasy Fingers saving throw DCs increased to 14 and 16." },
      { category: "Gadgets", description: "Enhanced Sensor Suite wall penetration is limited to 60ft of viewing distance; Sniper Wall-Penetrating Scanners retain normal viewing distance through up to 15ft of combined obstacles." },
      { category: "Powertech", description: "Tier 2B and Tier 4B require ongoing harmful effects from Gadgets used by the Powertech or a Companion Droid; tracking and already-resolved damage do not qualify." },
      { category: "Mercenary", description: "Rocket Punch impact damage increased to 2d8, half on a failed contested Dexterity check. Heat upgrades unchanged." },
      { category: "Juggernaut", description: "Pain upon Pain now uses a Bonus Action." },
      { category: "Alchemist", description: "Tier 1A grants an immediate personal mutation in addition to the existing Evolution selections. Tier 2A and Tier 3A independently grant one personal mutation or eligible Overload; existing bonuses retained. Personal mutation restrictions and Recklessness interaction are now shared rules." },
      { category: "Force Abilities", description: "Force Shove damage reduced from 6d6 to 4d6; all other effects unchanged." },
      { category: "Skills", description: "Athletics now explicitly includes physical athleticism and bodily control as well as feats of raw strength." },
    ],
  },
  {
    version: "0.3.17",
    date: "2026-11-26",
    summary: "Reworked the Agent and its subclasses, revised the Operative Talent Tree, introduced an action economy trade-off for Sentinel defense, added starship facing and weapon firing arcs, redesigned all seven Lightsaber Stances, increased Sorcerer Power Overcharge damage, improved the Marauder’s Rage and triggered ability economy, revised the Boss trait, added Unrelenting, reworked the Shadow’s espionage talents, and added the GM Guide.",
    changes: [
      { category: "Agent", description: "Removed Sneak Attack and Surgical Precision. Added Tradecraft at level 1 and Master Tradecraft at level 11, allowing Expertise to be reassigned among proficient skills on a Long Rest." },
      { category: "Operative", description: "Retained doubled Gadget Slots and Gadget Inventory. Replaced Experienced Killer, Expertise, Efficient Power Sources, and Faceless, Traceless with Gadget Sequence, Exploit Opening, Field Modification, and Ghost Network respectively. Ghost Network retains the evidence-concealment benefits of Faceless, Traceless." },
      { category: "Sniper", description: "Steady Aim now sets movement speed to 0 until the start of the next turn and grants scaling bonus damage (2d8 at level 3 to 9d8 at level 17), ignoring Resistances beginning at level 11. Clarified Trick Shot and allowed Steady Aim to apply to Overwatch attacks. Removed Reflective Micromirrors from the Sniper Gadget list." },
      { category: "Talent Trees", description: "Revised Operative talents: Tier 1 adds limited Short Rest Gadget recovery or expanded inventory with Action-based swapping; Tier 2 retains both existing options; Tier 3 adds party-wide Advantage on a failed save once per turn or prepared cover identity benefits; Tier 4 restricts the additional Bonus Action to Gadgets or grants a reactive Gadget-assisted escape once per Short Rest." },
      { category: "Sentinel", description: "Agile Ward now requires a Bonus Action, competing with Dance of Blades, Dash, and Disengage. Its 10 Focus cost, movement prerequisite, duration, deflection, and reflection rules remain unchanged." },
      { category: "Ships", description: "Added heading-based movement and size-based Turning allowances (Fighter 180°, Light Freighter/Corvette 90°, Heavy Freighter/Frigate 45°). Offensive weapons now fire after movement and turning, using final heading and range. Frontal mounts cover 90°, Broadside mounts cover either of two 90° side arcs using the same weapon, and Turreted mounts cover 360° for one additional Module Slot. Point-Defense Batteries remain unrestricted. Disabled Engines also prevent turning." },
      { category: "Lightsaber Stances", description: "Reworked all seven forms around distinct combat behaviors: Shii-Cho rewards engaging multiple targets; Makashi rewards consecutive hits against one target; Soresu grants AC and rewards holding position; Ataru rewards movement and grants bonus damage; Djem So rewards failed enemy attacks and deflections; Niman rewards alternating Force Abilities and Lightsaber attacks; Vapaad allows a missed Lightsaber attack to be rerolled using a Reaction once per round." },
      { category: "Sorcerer", description: "Power Overcharge now adds 1d10 damage per additional Force Point instead of a flat 4, applied to one affected creature as part of the Force Ability damage roll. The Proficiency Bonus limit remains unchanged, and Lightning bounces still do not apply Power Overcharge." },
      { category: "Marauder", description: "Activating Channel Hatred immediately grants 40 Rage. While Channeling Hatred, Brutal Execution, Frenzied Strike, Bloodthirst, and Predation require no Action and share a limit of one activation per turn. Existing Rage costs, triggers, effects, and attack frequency remain unchanged." },
      { category: "Enemy Traits", description: "Boss retains +4 to all saving throws but attacks against a Stunned Boss have Advantage rather than automatically hitting. Added the optional Unrelenting trait to prevent consecutive turns lost to Stunned or Confused." },
      { category: "Shadow", description: "Reworked the first three Focus-side talents to grant Advantage on Stealth and conceal physical traces, sense suspicion or concealed hostile intentions within 30ft, and resist detection through the Force respectively. The fourth-tier Cloak of Shadows talent and all Impulse-side talents remain unchanged." },
      { category: "GM Guide", description: "Added ten chapters of GM guidance covering operations, encounter and battlefield design, enemies, economy, attrition, Ability Checks, starship combat, and bosses. Encounter and economic benchmarks remain optional and provisional." },
    ],
  },
  {
    version: "0.3.16",
    date: "2026-09-21",
    summary: "Completed the full rules consistency pass and incorporated the associated balance and ship-system updates.",
    changes: [
      { category: "Grammar & Consistency", description: "Grammar, capitalization, terminology, timing, and rules-consistency fixes across classes, subclasses, Force Abilities, Gadgets, skills, conditions, equipment, ship rules, and Talent Trees." },
      { category: "Class Progression", description: "Standardized Ability Score Improvement/Talent Point levels to 4, 8, 12, and 16; removed the unintended Trooper level 6 ASI and restored the missing Smuggler level 16 ASI." },
      { category: "Core Rules", description: "Resource regeneration, venting, and passive gains now default to the end of a creature's turn unless a rule specifies a different timing." },
      { category: "Force Abilities", description: "Force Stasis and Force Suspend now Stun creatures on failed saving throws; Dread Mark may impose Disadvantage on any one saving throw; Force Barrier was redefined as a curved 15ft barrier; Raise Dead received a complete Husk stat block; Siphon Strength can no longer reduce Strength below 1." },
      { category: "Equipment", description: "Sonic Cannon Spread Shot increased to 20ft. Grenades now use the shared 30ft throw/no-saving-throw baseline unless a grenade explicitly states otherwise. Enhanced Sensor Suite now sees through smoke and Aural Dampener uses a 30ft radius." },
      { category: "Powertech", description: "Only Heavy Companion Droid chassis may carry High Recoil weapons. Shielded Chassis now grants fixed Shields by chassis size. The Tier 4 Gadget-payoff talent now turns the first hit each turn against a Gadget-affected enemy into a Critical Hit." },
      { category: "Mercenary", description: "Heat venting and Heat self-damage now explicitly occur at the start of the Mercenary's turn; the Arsenal die-step progression is defined as d4 → d6 → d8 → d10 → d12 → 2d6; Overdrive adds 1d8 to every Arsenal Ability damage instance." },
      { category: "Talent Trees", description: "Applied the accepted mechanical updates to Guardian reflection talents, Shadow Impulse stacking, Commando Energy Cell economy, Vanguard defensive triggers, Gunslinger Reaction movement, Scoundrel Present specialization, Operative stealth scaling, Sniper targeting, Mercenary Heat control, Juggernaut movement resistance, Alchemist damage scaling, and Sorcerer area conversion." },
      { category: "Sniper", description: "Targeting Visor marks now last 1 day." },
      { category: "Ships", description: "Fighter Bay reduced to 20,000 credits; Cloaking Module changed to 2 slots and 150,000 credits; every ship now includes a free Light Turbolaser Battery; module swapping now requires one week and costs 20% of the incoming module; normal downtime repairs require port access unless Repair Systems applies; Fire Criticals now scale using half the ship's Critical Damage Threshold and escalate on failed saving throws; invalid Systems Criticals reroll or create a new Fire." },
    ],
  },
 {
    version: "0.3.15",
    date: "2026-09-05",
    summary: "First playtest balance passthrough.",
    changes: [
      { category: "Guardian", description: "Adjusted Defensive Ward to not cost focus to activate, but require Focus to deflect." },
      { category: "Force Abilities", description: "Normalized many ranges." },
	  { category: "Gadgets and Items", description: "Moved Rebreather and NVGs to Items" },
	  { category: "Gadgets", description: "Buffed Breaching Charge to 20ft" },
    ],
  },
  {
    version: "0.3.14",
    date: "2026-08-21",
    summary: "Refined Force Ability wording and Concentration tags, streamlined styles and skills pages, and updated equipment presentation and values.",
    changes: [
      { category: "Force Abilities", description: "Updated Force Crush, Battle Meditation, Energy Absorption, Dominate Will, Warp Flesh, Dark Infusion, Viral Madness, Static Cage, Force Choke, Deceive Senses, Drain Life, Force Tether, Force Stabilize, Force Sanctuary, Shared Burden, and Force Torment. Added Concentration tags where required." },
      { category: "Force Abilities", description: "Removed selected lower tag-filter options while retaining alignment controls and Concentration filtering." },
      { category: "Styles", description: "Renamed the Stances reference to Styles and removed class-selection blurbs from the Styles page." },
      { category: "Skills", description: "Removed the obsolete Perception special-rule data and UI." },
      { category: "Weapons", description: "Removed weapon subtext from presentation and changed Disruptor Rifle range to 25/900 ft." },
      { category: "Armor", description: "Moved Advanced Combat Suit below Fiber Armor; set it to 13 + Dex and 8,000 credits." },
      { category: "Rules", description: "Moved Resource Regeneration Timing into Core Mechanics." },
      { category: "General", description: "Removed all obsolete terminal labels and source references." },
    ],
  },
  {
    version: "0.3.13",
    date: "2026-08-13",
    summary: "Added collective roll rules.",
    changes: [
      { category: "Rules", description: "Added collective roll rules." },
    ],
  },
  {
    version: "0.3.12",
    date: "2026-08-13",
    summary: "Made minor balance tweaks.",
    changes: [
      { category: "Bounty Hunter", description: "Updated Dead or Alive to adjust for the addition of Stun Rounds." },
      { category: "Enemies", description: "Clone Shieldbearer Shield Generator is now limited to once per battle." },
      { category: "Operative", description: "Arc Projector allows a Constitution save at the end of the first turn to escape Stunned." },
    ],
  },
  {
    version: "0.3.11",
    date: "2026-08-12",
    summary: "Made minor balance tweaks.",
    changes: [
      { category: "Force Abilities", description: "Force Lightning is now an attack; Force Barrier health is reduced to 5 × Jedi level." },
      { category: "Guardian", description: "Perfect Riposte no longer consumes a reaction but may trigger only twice per turn." },
    ],
  },
  {
    version: "0.3.10",
    date: "2026-08-11",
    summary: "Corrected Jedi, Sith, Trooper, enemy, talent, condition, and Force Ability rules text for the current level-18 system.",
    changes: [
      { category: "Jedi Knight", description: "Chaos, yet Harmony now grants 10 Focus once per round when damaged; Emotion, yet Peace now grants immunity to the Frightened condition; Force Abilities Known corrected to a permanent 1-per-level resource." },
      { category: "Jedi Consular", description: "There is no Chaos, There is Harmony now uses Intelligence for Gadgets and Force Ability modifiers for Force Abilities. Standardized Force Ability terminology in Niman, Sage, Shadow, and Guardian content." },
      { category: "Sith Warrior", description: "Channel Hatred now includes its Bonus Action activation, one-minute duration, and early-end condition." },
      { category: "Mercenary", description: "Overdrive now references the dynamic Overheat threshold; Mercenary T3B now checks the Overheated state rather than a hardcoded Heat value." },
      { category: "Agent", description: "Sneak Attack progression now ends at 9d8 at level 17, matching the level-18 progression." },
      { category: "Scoundrel", description: "T4A now grants attack-roll Advantage and a damage reroll instead of invalid Advantage on damage rolls." },
      { category: "Force Abilities", description: "Raise Dead Husk attack and damage now use Force Ability modifier terminology consistently." },
      { category: "Enemies", description: "Expanded Jammed for electronic targets; capped Droideka shield regeneration; added Clone Trooper Thermal Detonator limit and ARC Trooper Ion Charge, Recon Sweep, and Fire Coordination clarifications." },
      { category: "Trooper", description: "Class overview now correctly identifies Energy Cells as powering special shots and subclass abilities." },
    ],
  },
  {
    version: "0.3.9",
    date: "2026-08-11",
    summary: "Data integrity and terminology correction pass for Force abilities, gadgets, Powertech, Mercenary, and weapon entries.",
    changes: [
      { category: "Schema", description: "Gadgets now support Passive action metadata; Operative gadgets now support optional uses metadata." },
      { category: "Force Abilities", description: "Energy Absorption is correctly classified as a Reaction. Force Stabilize wording and HP terminology corrected. Feed on Fear and Scar Soul now use HP terminology." },
      { category: "Sith Inquisitor", description: "Standardized player-facing spell terminology to Force Ability terminology across Sorcerer and Alchemist features." },
      { category: "Powertech", description: "Companion Droid skill proficiency now correctly references Lore instead of nonexistent History." },
      { category: "Gadgets", description: "Grenade Launcher is Passive; Welding Kit tags corrected to Utility and Tool." },
      { category: "Mercenary", description: "Level 10 and level 13 features reordered for correct progression display." },
      { category: "Weapons", description: "Disruptor Rifle stale development note replaced with player-facing precision weapon text." },
      { category: "Alchemist", description: "Grasping Tendrils now consistently uses a Strength or Dexterity saving throw, with Disadvantage on the Overload save." },
    ],
  },
  {
    version: "0.3.6",
    date: "2026-08-10",
    summary: "Comprehensive text fixes across all classes, gadgets, and Force abilities from the v0.3.5 change list.",
    changes: [
      { category: "Jedi Knight", description: "Mobility Expertise: extra damage now applies to first attack after moving only." },
      { category: "Jedi Consular", description: "There is No Emotion: rewritten to offer a choice (double range, double damage/healing, or add target). Cloak of Shadows: ends on attack or ability use. Shroud Minds: limited to 3 targets." },
      { category: "Smuggler", description: "Charming Rogue: AC formula now 10 + DEX + CHA." },
      { category: "Agent", description: "Overwatch: rewritten as 60-foot cone reaction." },
      { category: "Bounty Hunter", description: "Dead or Alive: killing blow grants half movement. Cantina Legend: target becomes immune for 24 hours after effect." },
      { category: "Bounty Hunter", description: "Companion Droid: gadget activation added to command Bonus Action. Uparmoring capped at 3 times." },
      { category: "Bounty Hunter", description: "Gadgeteer: Gadgets only (not abilities). Reinforced Core: threshold raised to 120. Magnetic Exploder: pushes 10ft." },
      { category: "Gadgets", description: "Flamethrower: fire patch lasts 2 turns. Grappling Hook: rewritten. Grenade Launcher: rewritten. Auto-Hacking and Phase-Shift Lockpick: presence clause removed." },
      { category: "Force Abilities", description: "Dominate Will: crit fail removes saves until damage taken. Thought Bomb: completely rewritten with trigger mechanic. Dread Mark: first damage per turn. Viral Madness: spread clause added. Force Choke: bonus action added." },
      { category: "Force Abilities", description: "Force Tether: self-trigger clause added. Force Stabilize: Concentration added, timing fixed. Shared Burden: damage type preserved. Feed on Fear: once-per-round cap. Raise Dead: new stat block." },
      { category: "Force Abilities", description: "Siphon Strength: 1d4 steal. Mind Probe: contested check, Mindbroken on crit fail. Energy Absorption: blaster damage added. Force Projection: FP tier system. Battle Precognition: rewritten." },
      { category: "Sith Inquisitor", description: "Recklessness: +2 spell attacks / +1 DC. Power Overcharge: capped at Proficiency Bonus FP. Ionizing Potential: bounces don't apply Power Overcharge. Through Power I Gain Victory: 3 FP cap, twice per Short Rest." },
      { category: "Talent Trees", description: "Mercenary T2 right: reroll one damage die. Powertech T4 right: first hit vs Frightened is a crit." },
    ],
  },
  {
    version: "0.3.5",
    date: "2026-08-10",
    summary: "Mass text fixes, 4 new Sith talent trees, Marauder/Juggernaut subtable extraction, 2 new Scoundrel Presents, new gadget, Ships & Modules system, Combat Rules page, Supplies rules, Concentration filter on Force Abilities, Gadgets page header update.",
    changes: [
      { category: "Jedi Knight", description: "Force Abilities Known resource added. Sith Warrior and Sith Inquisitor also gain Force Abilities Known resource." },
      { category: "Sentinel", description: "Fluid Assault: clarified 'Lasts for one turn'. Mobility Expertise: 'first attack' clarified." },
      { category: "Guardian", description: "Heightened Guard: corrected to 'Defensive Ward' (was 'Saber Ward')." },
      { category: "Jedi Consular", description: "There is no Emotion, There is Peace: replaced vague doubling with specific menu of effects." },
      { category: "Shadow", description: "Cloak of Shadows: attacking or using an ability ends it. Shroud Minds: now targets up to 3 enemies (not all). Shadow T3 right-hand talent: 'damage die' → 'die size'." },
      { category: "Trooper", description: "Vanguard Free Energy Cell Ability renamed Power Redistribution; clarified it does not apply Overcharges." },
      { category: "Smuggler", description: "Charming Rogue: rewritten as standard unarmored AC formula." },
      { category: "Gunslinger", description: "Quick Turnaround: now only main-hand attack, not both weapons." },
      { category: "Agent", description: "Overwatch: rewritten as 60ft cone Reaction attack." },
      { category: "Bounty Hunter", description: "Dead or Alive: killing blow grants half movement. Cantina Legend: target becomes immune for 24 hours after effect ends. Gadgeteer: now only applies to Gadgets, not Abilities." },
      { category: "Powertech", description: "Companion Droid: command Bonus Action now allows either you or the droid to activate a gadget; uparmoring capped at 3 times. Powertech T4 right-hand talent: first hit per turn only." },
      { category: "Mercenary", description: "Emergency Vent: now explicitly an Action. Reinforced Core: also increases Overheat threshold and self-damage thresholds. Overdrive: removed erroneous 'Generates 10 Heat'. Ionic Tether: movement reduction lasts until start of your next turn. Magnetic Imploder: clarified 10ft radius. Magnetic Exploder: clarified 10ft push. Explosive Dart: clarified Wisdom save. Mercenary T1/T2/T3 talent wording improved." },
      { category: "Sith Warrior", description: "Extra Attack (level 5) removed. Marauder and Juggernaut Channel Hatred abilities extracted into sub-arrays (pick 2 at level 3, +2 at levels 7/10/15). Marauder and Juggernaut talent trees added." },
      { category: "Sith Inquisitor", description: "Sorcerer: Recklessness stacking clarified; Power Overcharge cap increased; Ionizing Potential, Power Overwhelming, Through Power I Gain Victory descriptions updated. Alchemist and Sorcerer talent trees added." },
      { category: "Force Abilities", description: "Force Shove: damage increased and clarified. Force Lightning: save clarified (full damage on fail, half on success). Dominate Will: critical fail no longer grants infinite saves. Thought Bomb: complete rewrite with trigger mechanic. Dread Mark: damage now once per turn; one ability save at Disadvantage. Viral Madness: spread terminates on success. Static Cage: damage once per turn. Force Tether: loop prevention added. Wither: HP floor at 1, lasts until Long Rest. Raise Dead: stat block provided. Siphon Strength: steal 1d4 (was 2d4). Feed on Fear: heals once per round. Scar Soul: now requires Constitution save, Concentration. Force Sanctuary: Concentration added. Shared Burden: rewritten as damage reduction Reaction. Battle Meditation: now Concentration, affects 30ft. Induce Sleep: duration 10 minutes. Mind Probe: requires restrained/unconscious/willing target; full rewrite. Energy Absorption: rewritten with DC and half-damage on fail. Force Projection: tiered FP costs. Precognition: roll quality affects vision. Battle Precognition: intentions may change on material circumstances." },
      { category: "Gadgets", description: "Flamethrower: fire patch lasts 2 turns. Jetpack: duration 1 round. Grappling Hook: rewritten as pull mechanic. Web Launcher: targets cannot move until free. Smoke Projector: lasts 6 turns. Auto-Hacking Device: removed 'does not require presence'. Phase-Shift Lockpick: removed 'does not require presence'. Carbonite Capsule: now costs an Action. Grenade Launcher: clarified it uses grenade's action cost. Rebreather/NVGs/Mag-Boots: actionType changed to Passive. Micro/Macro-Missile: Dexterity save for half damage. Remote Bomb: Dexterity save for half damage. Welding Kit: tags corrected. Electromagnetic Attractor added (2 slots, Unlimited uses)." },
      { category: "Weapons", description: "Stun Rounds property added. Blaster Pistol and Blaster Rifle gain Stun Rounds property." },
      { category: "Scoundrel", description: "Two new Presents: Greasy Fingers (lubricant bomb, prone + drop) and Bouncing Betty (repulsor bomb, airborne for one round)." },
      { category: "Ships", description: "New Ships page: 5 ship classes (Fighter, Light Freighter, Corvette, Heavy Freighter, Frigate), 26 ship modules, 8 Systems Criticals, and Supplies rules." },
      { category: "Combat Rules", description: "New Combat Rules page: Cover, Environmental Destruction, Movement, Turn Structure, Attack Resolution, Terrain, Area Attacks, Line of Sight, Exposure, Death, Exhaustion, Initiative, Specific vs. General, Saving Throws, Damage, Healing, Concentration, Stacking Effects, Sizes." },
      { category: "Force Abilities", description: "Concentration Only toggle added to Force Abilities page filter bar." },
      { category: "Gadgets", description: "Gadgets page header updated with attack modifier formula (DEX + Proficiency) and equip/unequip rules." },
    ],
  },
  {
    version: "0.3.4",
    date: "2026-06-08",
    summary: "Mass class/subclass text fixes across all classes, Mercenary Arsenal restructure, 16 new Force Abilities, 2 new weapons, 1 new weapon property, and new Sniper gadget.",
    changes: [
      { category: "Jedi Knight", description: "ASI features now award 1 Talent Point. Lightsaber Stances level 1 description clarified." },
      { category: "Sentinel", description: "Flow State: clarified 'if you have moved' condition. Improved Focus (level 10): wording clarified. Mobility Expertise (level 13): wording clarified." },
      { category: "Jedi Consular", description: "Force Abilities Known resource added. Level 1 Lightsaber Stance description updated. Level 6, 10, 14 features clarified. ASI features now award 1 Talent Point." },
      { category: "Sage", description: "Level 5 Restorative Balance: clarified that it triggers on any Balance change, not just on landing attacks." },
      { category: "Shadow", description: "Walking the Edge, Shroud Minds, and Island of Calm descriptions clarified." },
      { category: "Trooper", description: "Commando Specialized Shots: clarified they activate as a bonus to an Attack. Extra Extra Attack renamed to Improved Extra Attack; Extra Extra Extra Attack renamed to Superior Extra Attack." },
      { category: "Vanguard", description: "Shield Charge: clarified as an Action. Vanguard Abilities and level-up features: 'abilities' replaced with 'Energy Cell abilities'. Riot Strike: cost changed to 2 EC (Reaction), added overcharge (5 EC)." },
      { category: "Smuggler", description: "Level 2 feature renamed from Hidden Stashes to Quick Hands (+2 Initiative)." },
      { category: "Gunslinger", description: "Quick Turnaround: clarified which attacks grant +1 AC. Double Down: clarified as a choice. Hair Trigger: clarified cannot be used with Fastest Hand Alive." },
      { category: "Scoundrel", description: "Removed Martial Weapon Access level 3 feature (now baseline)." },
      { category: "Agent", description: "Tactical Infiltrator (level 5): now forces one enemy to roll initiative with Disadvantage instead of simply granting Advantage." },
      { category: "Sniper", description: "Crack Shot: clarified 'your weapons'. Sniper's Hide: clarified 'while Hidden'. Trick Shot: added full bounce path rule. Added Reflective Micromirrors gadget (1 slot, 10 uses)." },
      { category: "Bounty Hunter", description: "Fighting Style: now references Stances page. Expert Hunter: 'a target' → 'targets'. Dead or Alive: clarified as normal ranged attacks. Cantina Legend: save DC now includes proficiency bonus. You Know My Name: no longer limited charges." },
      { category: "Powertech", description: "Companion Droid level 3: reformatted as multi-paragraph description. Enhanced Uplink: both droids may be commanded as a single Bonus Action." },
      { category: "Mercenary", description: "Arsenal restructured: start with 2 abilities, gain 2 more at levels 7, 10, and 13. Improved Venting removed; replaced with Improved/Superior/Enhanced Arsenal features. Reinforced Core moved to level 13." },
      { category: "Force Abilities", description: "Added 6 Light abilities: Force Tether, Force Burden, Force Stabilize, Psychometry, Force Sanctuary, Shared Burden." },
      { category: "Force Abilities", description: "Added 3 Neutral abilities: Life Sense, Force Gust, Heightened Awareness." },
      { category: "Force Abilities", description: "Added 7 Dark abilities: Force Torment, Feed on Fear, Scar Soul, Raise Dead, Siphon Strength, Wither." },
      { category: "Weapons", description: "Added Shatter Pistol (1d6, 15/30 ft, Light). Added Bowcaster (2d8, 60/100 ft, High Recoil, Loading). Added Loading weapon property." },
      { category: "Weapons", description: "Removed Simple/Martial weapon classification field from all weapons." },
    ],
  },
  {
    version: "0.3.3",
    date: "2026-05-17",
    summary: "Added 10 talent trees covering all subclasses. Added Trooper level 14 (Holo-Targeting) and level 18 (Relentless Assault) class features.",
    changes: [
      { category: "Talent Trees", description: "Added Sage tree (4 tiers): Balance-spectrum mastery, Centered bonuses, and extreme-state amplification." },
      { category: "Talent Trees", description: "Added Shadow tree (4 tiers): Focus vs Impulse duality — stealth/social/initiative vs lightsaber/intimidation/ability bonuses." },
      { category: "Talent Trees", description: "Added Commando tree (4 tiers): Energy Cell economy, Overcharge cover penetration, resistance shredding, and damage stacking." },
      { category: "Talent Trees", description: "Added Vanguard tree (4 tiers): Shields-gated AC/resistance, movement suppression, cover aura, and ranged opportunity attacks." },
      { category: "Talent Trees", description: "Added Gunslinger tree (4 tiers): Reaction lock, first-blood damage, additional reaction, and multi-hit bonuses." },
      { category: "Talent Trees", description: "Added Scoundrel tree (4 tiers): Single-target present focus, smoke screens, knockback, and Disadvantage exploitation." },
      { category: "Talent Trees", description: "Added Operative tree (4 tiers): Gadget uses, dice upgrades, Stealth expertise, bonus action Hide, and Ghost Protocol." },
      { category: "Talent Trees", description: "Added Sniper tree (4 tiers): Squad Optics, Target Lock tracking, Coordinated Fire, and Steady Aim Mastery." },
      { category: "Talent Trees", description: "Added Powertech tree (4 tiers): Droid AC/Help/Point Defense/Autonomous Unit, gadget vulnerability and suppression." },
      { category: "Talent Trees", description: "Added Mercenary tree (4 tiers): Emergency Vent reserves, Heat tolerance, Rapid Venting, and Meltdown Protocol." },
      { category: "Trooper", description: "Added level 14 class feature: Holo-Targeting — each attack grants all allies +2 to hit against that target for one turn." },
      { category: "Trooper", description: "Added level 18 class feature: Relentless Assault — gain an additional Action each turn." },
    ],
  },
  {
    version: "0.3.2",
    date: "2026-05-17",
    summary: "Replaced Feats system with Talent Trees. Added Sentinel and Guardian trees with 4 tiers and 2 talents per tier. Consular Balance wording and increment fixes applied.",
    changes: [
      { category: "Talent Trees", description: "Replaced Feats with Talent Trees system. Added Sentinel tree (4 tiers, 8 talents): mobility and lightsaber-pressure focused." },
      { category: "Talent Trees", description: "Added Guardian tree (4 tiers, 8 talents): defensive and ally-support focused." },
      { category: "Consular", description: "Fixed Balance description: starts at 50 (not undefined). Updated tier thresholds to use non-overlapping ranges (86–100, 71–85, 56–70, 45–55, 30–44, 15–29, 0–14). Centered state now explicitly named. Saber Ward granted at 0–14 instead of bolt-reflect wording." },
      { category: "Consular", description: "Fixed Shadow feature wording: 'below 40 Balance' (was 'below 40 Focus')." },
    ],
  },
  {
    version: "0.3.1",
    date: "2026-04-27",
    summary: "Extracted inline feature blobs into structured sub-arrays; gadget action economy now displayed.",
    changes: [
      { category: "Agent", description: "Operative subclass gadgets extracted into structured operativeGadgets array, displayed as individual cards on the subclass page." },
      { category: "Trooper", description: "Commando Specialized Shots extracted into commandoShots array with cost and overcharge fields." },
      { category: "Trooper", description: "Vanguard Abilities extracted into vanguardAbilities array with cost and action type fields." },
      { category: "Smuggler", description: "Scoundrel Presents extracted into scoundrelPresents array with cost fields." },
      { category: "Bounty Hunter", description: "Mercenary Arsenal extracted into mercenaryAbilities array with Heat cost and tier threshold fields." },
      { category: "Bounty Hunter", description: "Powertech Companion Droid chassis extracted into droidChassis array with full stat blocks." },
      { category: "UI", description: "Gadgets page now displays actionType badge (e.g. Bonus Action) on each gadget card." },
    ],
  },
  {
    version: "0.3.0",
    date: "2026-04-27",
    summary: "Major rules update: conditions, core clarifications, schema expansions, and multiple class fixes.",
    changes: [
      { category: "Rules", description: "Added Conditions section to Rules page: Confused, Mindbroken, Frozen, Slowed, Stunned, Frightened, Jammed — each with full definitions." },
      { category: "Rules", description: "Added Core Rules Clarifications section: resource regeneration timing, Rage maximum formula (8 × CON score), and saving throw bonus clarification." },
      { category: "Agent", description: "Sniper subclass gadgets (Targeting Visor, Adaptive Camouflage Cloak, Spotter Droid, Wall-Penetrating Scanners) extracted from inline text into a structured sniperGadgets array, now displayed as individual cards on the Sniper subclass page." },
      { category: "Gadgets", description: "All standard gadgets now carry actionType: Bonus Action in the data schema." },
      { category: "Weapons", description: "Removed Sniper Blaster (merged into Sniper Rifle). Renamed weapon proficiency groups from Simple/Martial/All but Lightsabers to Non-Lightsabers." },
      { category: "Trooper", description: "Vanguard level 11 Extra Attack corrected to three attacks." },
      { category: "Bounty Hunter", description: "Powertech Companion Droid: removed redundant base movement line, deduplicated command text. Mercenary Arsenal: clarified Ionic Tether (attack roll), Fragmentation Flechette (cone extends behind primary target), Railgun (stops on miss or full cover), Overdrive (overrides 100 Heat lockout)." },
      { category: "Schema", description: "Expanded LevelFeature, ForceAbility, and Gadget interfaces with new optional fields for richer data entry." },
    ],
  },
  {
    version: "0.2.9",
    date: "2026-04-26",
    summary: "Added credit prices to weapons, items, and armor.",
    changes: [
      { category: "Weapon", description: "Added credit prices to all 22 weapons (lightsabers, blasters, vibroweapons, electroweapons). Prices now display in the table and mobile cards." },
      { category: "Item", description: "Added credit prices to all items. Prices now display on each item card." },
      { category: "Armor", description: "Added credit prices to all 10 armor entries. Prices now display in the table and armor cards." },
    ],
  },
  {
    version: "0.2.8.1",
    date: "2026-03-30",
    summary: "Fixed GitHub Pages SPA routing — page refresh on non-home routes now works.",
    changes: [
      { category: "Infrastructure", description: "Fixed client/public/404.html: the redirect script had a hardcoded /home/ path check (a sandbox artifact) that prevented it from ever firing on the real domain. Replaced with a universal ?p= redirect that works on any host." },
      { category: "Infrastructure", description: "Fixed index.html path restoration script to prepend a leading / when restoring the route from the ?p= query param." },
    ],
  },
  {
    version: "0.2.8",
    date: "2026-03-27",
    summary: "Integrated updated gameData base (v0.2.7 playtesting pass).",
    changes: [
      { category: "Data", description: "Merged latest gameData base including Consular stealth proficiency, Agent AoE clarification, Powertech droid updates, Shadow Forceful Breach fix, Operative gadget updates, Welding Kit, Remote Bomb, Flamethrower rework, and Force Barrier clarification." },
    ],
  },
  {
    version: "0.2.6.2",
    date: "2026-03-23",
    summary: "Added alignment filter to Force Abilities page.",
    changes: [
      { category: "UI", description: "Force Abilities page: added All / Light Side / Dark Side / Universal filter row above the search bar. Filters stack with the existing tag and search filters." },
    ],
  },
  {
    version: "0.2.7",
    date: "2026-03-26",
    summary: "Added suggestions based off of playtesting.",
    changes: [
      { category: "Class", description: "Consular: Gave Consular Stealth and Sleight of Hand proficiency." },
      { category: "Class", description: "Agent: Clarified interaction between Sneak Attack and AoE attacks." },
      { category: "Subclass", description: "Powertech: Clarified droid action economy and droid destruction." },
      { category: "Subclass", description: "Powertech: Changed level 7 ability from shared optics to a droid shield." },
      { category: "Subclass", description: "Shadow: Made Forceful Breach affect attacks, not damage, to differentiate from Driven Strike." },
      { category: "Subclass", description: "Operative: Clarified gadget action economy, removed Bioanalyzer and Portable Background Noise Generator for Arc Projector and Stun Drone." },
      { category: "Gadget", description: "Added Welding Kit to gadgets." },
      { category: "Gadget", description: "Changed Flamethrower to create a patch of fire, rather than a single attack." },
      { category: "Gadget", description: "Added Remote Bomb." },
      { category: "Force Ability", description: "Clarified Force Barrier size." },
      
    ],
  },
  {
    version: "0.2.6.1",
    date: "2026-03-23",
    summary: "Added alignment badges (Light Side / Dark Side / Universal) to all Force abilities.",
    changes: [
      { category: "Force Ability", description: "Added ForceAlignment type (light | dark | universal) and alignment field to the ForceAbility interface." },
      { category: "Force Ability", description: "Populated alignment on all 32 Force abilities: 14 Light Side, 13 Dark Side, 6 Universal." },
      { category: "UI", description: "Force Abilities page now displays a colored alignment badge (sky blue = Light Side, red = Dark Side, slate = Universal) alongside the action type and cost on each ability card." },
    ],
  },
  {
    version: "0.2.6",
    date: "2026-03-23",
    summary: "Added 13 dark side Force abilities and marked 6 abilities as Universal.",
    changes: [
      { category: "Force Ability", description: "Added 13 dark side abilities: Force Lightning, Dominate Will, Force Scream, Burn Memory, Thought Bomb, Dread Mark, Warp Flesh, Dark Infusion, Viral Madness, Static Cage, Force Choke, Deceive Senses, and Drain Life. All tagged Dark Side." },
      { category: "Force Ability", description: "Marked Push / Pull, Force Leap, Saber Throw, Projectile Freezing, Energy Absorption, and Guided Navigation as Universal (accessible to all alignments)." },
    ],
  },
  {
    version: "0.2.5.2",
    date: "2026-03-23",
    summary: "Fixed page refresh white-screen on GitHub Pages for all non-root routes.",
    changes: [
      { category: "Infrastructure", description: "Added 404.html with GitHub Pages SPA redirect trick: deep-route refreshes now encode the path and redirect to index.html instead of showing a blank page." },
      { category: "Infrastructure", description: "Added path-restoration script to index.html so React Router receives the correct route before mounting." },
    ],
  },
  {
    version: "0.2.5.1",
    date: "2026-03-23",
    summary: "Restructured Alchemist Mutagenic Abilities into a dedicated data array.",
    changes: [
      { category: "Subclass", description: "Alchemist: Added MutagenicAbility interface (id, name, description, overload) and moved all 11 Mutagenic Abilities out of the Alchemical Horror description string into a structured mutagenicAbilities array on the subclass." },
      { category: "Subclass", description: "Alchemist: Extended the Subclass interface with an optional mutagenicAbilities field for future subclasses that use selectable ability pools." },
    ],
  },
  {
    version: "0.2.5",
    date: "2026-03-23",
    summary: "Completed Sith Inquisitor with full class features and both subclasses.",
    changes: [
      { category: "Class", description: "Sith Inquisitor: Filled in all proficiencies, saving throws, skill choices, spellcasting ability, and Force Points resource." },
      { category: "Class", description: "Sith Inquisitor: Added all 12 class features across levels 1\u201318 (Lightsaber Stance, Recklessness, Subclass, 4\u00d7 ASI, Peace is a Lie, Through Passion I Gain Strength, Through Strength I Gain Power, Through Power I Gain Victory, Through Victory my Chains are Broken, The Force shall Free Me)." },
      { category: "Subclass", description: "Alchemist: Added Alchemical Horror with all 11 Mutagenic Abilities and Overloads, plus Mutagenic Evolution features at levels 7, 10, and 13." },
      { category: "Subclass", description: "Sorcerer: Added Ionizing Potential, Unlimited Power, and Power Overcharge at level 3; Power Overwhelming at level 7; Overload at level 10; Lightning Storm at level 13." },
    ],
  },
{
    version: "0.2.4.1",
    date: "2026-03-16",
    summary: "Gave Agent their proper ASIs.",
    changes: [
      { category: "Class", description: "Gave Agent a level 4 ASI." },
    ],
  },
{
    version: "0.2.4",
    date: "2026-03-13",
    summary: "Adjusted subclasses based off of beta testing, times two.",
    changes: [
      { category: "Class", description: "Adjusted Knight early focus gain and removed Focus loss on damage to make opening fights feel better." },
      { category: "Subclass", description: "Sage: Adjusted low balance to give extra attack and lose Force free action usage to prioritize rubber-banding." },
      { category: "Subclass", description: "Sage: Gave limited ability to regenerate Force Points off of Short Rests based off of hit dice usage to allow for more freedom while forcing costs." },
	  { category: "Force Ability", description: "Nerfed Force Crush to require one turn of channeling to compensate for the ridiculous damage."},
	  { category: "Force Ability", description: "Nerfed Battle Precognition from all enemies to three enemies to save DM sanity."},
	  { category: "Force Ability", description: "Clarified Saber Throw."},
    ],
  },
  {
    version: "0.2.3.1",
    date: "2026-03-09",
    summary: "Adjusted subclasses based off of beta testing. ",
    changes: [
      { category: "Subclass", description: "Scoundrel: Gave the ability to combine Present effects at level 13." },
      { category: "Class", description: "Consular: Now have attack + force ability at level 5, not extra attack." },
	  { category: "Class", description: "Consular: Gave the ability to enhance abilities via Concentration."},
    ],
  },
  {
    version: "0.2.3",
    date: "2026-03-09",
    summary: "Gave Force Ability knowledge to Consular and nsul.",
    changes: [
      { category: "Class", description: "Knight: Gave 1 Force Ability known per level." },
      { category: "Class", description: "Consular: Gave 1 Force Ability known per level." },
    ],
  },
  {
    version: "0.2.2",
    date: "2026-03-07",
    summary: "Completed Juggernaut subclass with all 12 abilities and level-based bonuses.",
    changes: [
      { category: "Subclass", description: "Juggernaut: Added Channel Hatred passive with damage resistance." },
      { category: "Subclass", description: "Juggernaut: Added 9 Channel Hatred abilities (Pain upon Pain, Master of Terror, Contemptuous Taunt, Implacable Advance, Spiteful Rebuke, Crushing Blow, Executioner's Grip, Overwhelming Hatred)." },
      { category: "Subclass", description: "Juggernaut: Added level-based bonuses (Pain is Fuel at 7, Inescapable Doom at 10, Pain is Power at 13)." },
    ],
  },
  {
    version: "0.2.1",
    date: "2026-03-05",
    summary: "Completed Marauder subclass with all 12 abilities and level-based bonuses.",
    changes: [
      { category: "Subclass", description: "Marauder: Added Channel Hatred passive with free extra attack and expanded critical range." },
      { category: "Subclass", description: "Marauder: Added 8 Channel Hatred abilities (Brutal Execution, Frenzied Strike, Bloodthirst, Crippling Slash, Predation, Whirling Frenzy, Cloak of Pain, Undying Rage)." },
      { category: "Subclass", description: "Marauder: Added level-based bonuses (Overpowering Hatred at 7, Unrelenting Hatred at 10, Unending Hatred at 13)." },
    ],
  },
  {
    version: "0.2.0",
    date: "2026-03-05",
    summary: "Added Sith classes. Sith Warrior fully implemented with Marauder subclass skeleton.",
    changes: [
      { category: "Class", description: "Added Sith Warrior class with Rage, Channel Hatred, and Force Points resources." },
      { category: "Class", description: "Added Sith Inquisitor class skeleton with Alchemist and Sorcerer subclass skeletons." },
      { category: "Subclass", description: "Added Marauder subclass skeleton for Sith Warrior." },
      { category: "Subclass", description: "Renamed Assassin to Alchemist for Sith Inquisitor." },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-03-02",
    summary: "Initial rulebook release. All core classes, subclasses, force abilities, gadgets, weapons, items, and armor published.",
    changes: [
      { category: "General", description: "Published initial rulebook with all 6 classes and 12 subclasses." },
      { category: "General", description: "Added 20 Force Abilities, 29 Gadgets, 17 Weapon Properties, and full Weapons, Items, and Armor tables." },
      { category: "Rule", description: "Established core rules clarifications." },
      { category: "Stance", description: "Published 7 Lightsaber Stances and 6 Fighting Styles." },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// TALENT TREES
// ─────────────────────────────────────────────────────────────────────────────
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

// =============================================================================
// ENEMIES
// =============================================================================

export interface EnemyAction {
  name: string;
  type: "action" | "bonus" | "reaction" | "passive";
  description: string;
}

export interface Enemy {
  id: string;
  /** Provisional encounter cost; undefined means not yet rated. */
  encounterPoints?: number;
  name: string;
  faction: string;
  size: string;
  ac: number;
  hp: number;
  shields?: number;
  speed: string;
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
  traits: string[];
  actions: EnemyAction[];
  tactics: string;
  doctrineNote?: string;
}

export const encounterDifficulties = [
  { name: "Easy", percent: 50 },
  { name: "Moderate", percent: 75 },
  { name: "Standard", percent: 100 },
  { name: "Hard", percent: 125 },
  { name: "Severe", percent: 150 },
  { name: "Overwhelming", percent: 200 },
] as const;

/** Unrounded Standard EP contribution of one character at level 1–18. */
export function encounterPointsForLevel(level: number): number {
  return 5 * level + 0.25 * Math.max(0, level - 5) * (level - 18);
}

/** Sum individual contributions, apply difficulty, then round down once. */
export function calculateEncounterBudget(levels: readonly number[], percent = 100): number {
  return Math.floor(levels.reduce((total, level) => total + encounterPointsForLevel(level), 0) * percent / 100);
}

export const enemies: Enemy[] = [
  // ── DROID FORCES ────────────────────────────────────────────────────────────
  {
    id: "b1-battle-droid",
    encounterPoints: 8,
    name: "B1 Battle Droid",
    faction: "Droid Forces",
    size: "Medium",
    ac: 12,
    hp: 8,
    speed: "30ft",
    str: 8, dex: 10, con: 10, int: 8, wis: 8, cha: 6,
    traits: ["Droid"],
    actions: [
      {
        name: "Blaster Rifle",
        type: "action",
        description: "Ranged Weapon Attack. +3 to hit, 150/600ft range, 1d8+1 damage.",
      },
    ],
    tactics: "B1 Droids form firing lines and concentrate on one target. They rarely seek cover unless commanded.",
  },
  {
    id: "b2-super-battle-droid",
    encounterPoints: 22,
    name: "B2 Super Battle Droid",
    faction: "Droid Forces",
    size: "Medium",
    ac: 15,
    hp: 28,
    speed: "25ft",
    str: 16, dex: 10, con: 16, int: 8, wis: 8, cha: 6,
    traits: ["Droid"],
    actions: [
      {
        name: "Arm Cannon",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, 100/400ft range, 1d10+3 damage.",
      },
      {
        name: "Wrist Rocket",
        type: "action",
        description: "Choose a point within 60 feet. Creatures within 10 feet make a DC 12 Dexterity save, taking 2d6 damage on failure or half on success. Once per combat.",
      },
    ],
    tactics: "B2s advance directly towards targets, firing all the while. Against clustered targets, they will fire their wrist rockets.",
  },
  {
    id: "t1-tactical-droid",
    encounterPoints: 25,
    name: "T-1 Tactical Droid",
    faction: "Droid Forces",
    size: "Medium",
    ac: 13,
    hp: 20,
    speed: "30ft",
    str: 10, dex: 14, con: 10, int: 16, wis: 10, cha: 8,
    traits: ["Droid", "Commander"],
    actions: [
      {
        name: "Networked Leader",
        type: "passive",
        description: "All friendly Droids within 60ft gain +4 Intelligence and act more intelligently — seeking cover, flanking, using grenades to flush enemies from cover, suppressing, and such. Destruction of the Networked Leader will stun all networked droids for 1 turn.",
      },
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +3 to hit, 30/60ft, 1d4+2 damage.",
      },
      {
        name: "Fire!",
        type: "action",
        description: "Command up to three friendly droids within 60ft to immediately fire upon a target. This does not interfere with their turns, and they are free to fire again on their turns.",
      },
      {
        name: "Analyze Weakness",
        type: "action",
        description: "Analyze a target for weakness. All friendly droids within 60ft gain +2 to weapon attacks against this target while the Tactical Droid is alive.",
      },
    ],
    tactics: "The Tactical Droid stays in the back, behind cover, while networking with and supporting its troops. It will only properly engage in combat as a last resort — its best tools are the droids around it, rather than its pistol.",
  },
  {
    id: "bx-commando-droid",
    encounterPoints: 45,
    name: "BX Commando Droid",
    faction: "Droid Forces",
    size: "Medium",
    ac: 17,
    hp: 52,
    speed: "40ft",
    str: 14, dex: 18, con: 14, int: 14, wis: 14, cha: 10,
    traits: ["Droid", "Commando"],
    actions: [
      {
        name: "Infiltration Programming",
        type: "passive",
        description: "+7 to Stealth, +5 to Perception, and may perfectly imitate any heard voice. Gains Advantage against any creature that has not yet acted in combat.",
      },
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per action.",
      },
      {
        name: "Blaster Carbine",
        type: "action",
        description: "Ranged Weapon Attack. 60/240ft, +6 to hit, 1d6+4 damage.",
      },
      {
        name: "Vibrosword",
        type: "action",
        description: "Melee Weapon Attack. 5ft range, +6 to hit, 1d8+4 damage. Vibrocutter.",
      },
      {
        name: "Dodge",
        type: "reaction",
        description: "Gain +3 AC against an incoming attack that would hit. If this causes it to miss, the Commando Droid may move 5ft in any direction.",
      },
    ],
    tactics: "Commando Droids are assassins, striking from surprise, and using stealth and deception to gain advantage. They use both melee and ranged combat freely, and may be equipped with different equipment depending on the mission.",
  },
  {
    id: "droideka",
    encounterPoints: 55,
    name: "Droideka",
    faction: "Droid Forces",
    size: "Large",
    ac: 15,
    hp: 42,
    shields: 20,
    speed: "20ft",
    str: 18, dex: 16, con: 12, int: 8, wis: 8, cha: 6,
    traits: ["Droid"],
    actions: [
      {
        name: "Deflector Shield",
        type: "passive",
        description: "Begins combat with 20 Shields. If not damaged for 2 turns, regenerates 1d8 Shields per turn, up to a maximum of 20 Shields.",
      },
      {
        name: "Stable Firing Position",
        type: "passive",
        description: "If the Droideka has not moved on its turn, it gains +1 to Ranged Weapon Attacks.",
      },
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per action.",
      },
      {
        name: "Twin Blasters",
        type: "action",
        description: "Ranged Weapon Attack. +6 to hit, range 100/400 feet. Hit: 1d10 + 4 damage.",
      },
      {
        name: "Wheel Mode",
        type: "bonus",
        description: "Until the beginning of its next turn, speed becomes 60ft and AC becomes 17, but it cannot attack or use Reactions. All attacks while in Wheel Mode bypass its Shields.",
      },
    ],
    tactics: "Droidekas roll into advantageous positions, deploy their shields, and hold narrow approaches with concentrated fire.",
  },
  {
    id: "dwarf-spider-droid",
    encounterPoints: 40,
    name: "Dwarf Spider Droid",
    faction: "Droid Forces",
    size: "Large",
    ac: 16,
    hp: 60,
    speed: "25ft",
    str: 18, dex: 10, con: 18, int: 8, wis: 8, cha: 6,
    traits: ["Droid"],
    actions: [
      {
        name: "Four-legged Stability",
        type: "passive",
        description: "Advantage on checks and saves made to resist forced movement or being knocked down.",
      },
      {
        name: "Blaster Cannon",
        type: "action",
        description: "Ranged Weapon Attack. +6 to hit, range 150/600 feet. Hit: 1d10 + 4 damage. Blast 5.",
      },
      {
        name: "Stomp",
        type: "action",
        description: "Melee Weapon Attack. +6 to hit, reach 5 feet. Hit: 2d6 + 4 damage. The target must pass a DC 14 Strength save or become Slowed until the end of its next turn.",
      },
    ],
    tactics: "Spider Droids occupy open ground and fire into clustered enemies. They stomp anyone who moves underneath their weapons.",
  },
  {
    id: "magnaguard",
    encounterPoints: 65,
    name: "MagnaGuard",
    faction: "Droid Forces",
    size: "Medium",
    ac: 18,
    hp: 60,
    speed: "35ft",
    str: 18, dex: 16, con: 16, int: 12, wis: 10, cha: 6,
    traits: ["Droid"],
    actions: [
      {
        name: "Unyielding",
        type: "passive",
        description: "Once per combat, upon being reduced to 0 HP, the MagnaGuard is instead reduced to 1 HP.",
      },
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per action.",
      },
      {
        name: "Electrostaff",
        type: "action",
        description: "Melee Weapon Attack. +7 to hit, reach 10 feet. Hit: 1d10 + 4 damage. Electrified.",
      },
      {
        name: "Bodyguard",
        type: "reaction",
        description: "When an adjacent ally is targeted by an attack, the MagnaGuard may impose Disadvantage on that attack.",
      },
    ],
    tactics: "MagnaGuards remain adjacent to their assigned leader and prevent melee attackers from reaching it.",
  },
  {
    id: "st-x-super-tactical-droid",
    encounterPoints: 160,
    name: "ST-X Super Tactical Droid",
    faction: "Droid Forces",
    size: "Medium",
    ac: 16,
    hp: 120,
    speed: "30ft",
    str: 12, dex: 16, con: 16, int: 20, wis: 16, cha: 16,
    traits: ["Droid", "Commander", "Boss"],
    actions: [
      {
        name: "Networked General",
        type: "passive",
        description: "All friendly Droids within 300ft gain +8 Intelligence, +1 AC, +1 on Attack rolls, and act more intelligently. Destruction of the Networked General stuns all networked droids for 2 turns.",
      },
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per action.",
      },
      {
        name: "Advanced Blaster Carbine",
        type: "action",
        description: "Ranged Weapon Attack. +7 to hit, range 150/600 feet. Hit: 1d8 + 4 damage.",
      },
      {
        name: "Fire Everything!",
        type: "action",
        description: "Up to six Networked Droids within 300 feet may use their Reactions to make one weapon attack against a designated target. Cannot be used again until the end of the ST-X's next turn.",
      },
      {
        name: "Analyze Vulnerabilities",
        type: "action",
        description: "Choose up to three enemies within 300 feet. Until the start of the ST-X's next turn, Networked Droids gain +2 on weapon attacks against them and ignore half cover.",
      },
      {
        name: "Call Artillery",
        type: "action",
        description: "Fire an artillery barrage from off the map. Specify six 10ft radius circles within 300ft. After one turn, artillery lands on these spaces, dealing 10d6 damage to all targets in the area.",
      },
      {
        name: "Emergency Reinforcements",
        type: "action",
        description: "Summon either four B1 Battle Droids or a single MagnaGuard onto any open space within 300ft. Four turn cooldown.",
      },
      {
        name: "Tactical Override",
        type: "reaction",
        description: "When an allied Droid within 60 feet misses an attack, the Super Tactical Droid may add +4 to the roll, potentially turning it into a hit.",
      },
    ],
tactics: "The ST-X’s EP cost includes its Emergency Reinforcements. Count its starting retinue and external reinforcements separately. Run the ST-X as a commander, not a duelist. Its basic retinue is six B1s, two B2s, and a MagnaGuard. Keep it behind Cover with the MagnaGuard close and its droids within Networked General range. Use Analyze Vulnerabilities when several droids can exploit it, and Fire Everything! when multiple droids have Reactions available and a clear target. Use Call Artillery to pressure entrenched opponents; mark the threatened areas before impact so the party can respond. Use Emergency Reinforcements to replace losses or restore its bodyguard. Reserve Tactical Override for an important miss. Track the network: destroying the ST-X Stuns its networked droids for two turns, making reaching the commander a worthwhile alternative to clearing the entire retinue.",
    doctrineNote: "The droid forces of the galaxy fundamentally rely on mass, mass, and more mass. An individual B1 battle droid is comparable to a barely-trained militia, at best. Ten billion B1 battle droids, attacking every second of every day for months on end, guided at the platoon level by tactical droids and the strategic level by super tactical droids, combined with the immense power of B2 battle droids, droidekas, and spider droids, however, is a very, very different beast.\n\nThe first priority of any engagement against droids must be the elimination of the tactical droid, if present — it is a major force multiplier, and will act accordingly, doing its best to stay alive over attempting to shoot by itself.",
  },

  // ── CLONES ──────────────────────────────────────────────────────────────────
  {
    id: "clone-trooper",
    encounterPoints: 20,
    name: "Clone Trooper",
    faction: "Clones",
    size: "Medium",
    ac: 15,
    hp: 22,
    speed: "30ft",
    str: 14, dex: 14, con: 14, int: 12, wis: 12, cha: 10,
    traits: ["Clone"],
    actions: [
      {
        name: "Blaster Rifle",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, range 150/600 feet. Hit: 1d8 + 2 damage.",
      },
      {
        name: "Thermal Detonator",
        type: "action",
        description: "Once per combat. Choose a point within 30 feet. After one turn, the Thermal Detonator explodes, dealing 4d6 damage in a 10ft radius.",
      },
    ],
    tactics: "Clone Troopers are the most basic unit of clone armies, but are no less lethal for this. Capable of advanced tactics, cover, flanking, and the usage of thermal detonators to displace enemies, even the most basic trooper is a lethal threat.",
  },
  {
    id: "clone-sergeant",
    encounterPoints: 25,
    name: "Clone Sergeant",
    faction: "Clones",
    size: "Medium",
    ac: 15,
    hp: 30,
    speed: "30ft",
    str: 14, dex: 14, con: 14, int: 14, wis: 14, cha: 12,
    traits: ["Clone", "Commander"],
    actions: [
      {
        name: "Blaster Rifle",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, range 150/600 feet. Hit: 1d8 + 2 damage.",
      },
      {
        name: "Inspire",
        type: "action",
        description: "All friendly clones within 60ft gain Advantage on Wisdom saves and +2 to attack for 3 turns. If the Clone Sergeant dies, these advantages immediately cease and the affected clones instead gain Disadvantage on Wisdom saves for 3 turns.",
      },
      {
        name: "Hold the Line!",
        type: "reaction",
        description: "Whenever an allied clone within 60ft takes damage, the Clone Sergeant may reduce this damage by 1d6.",
      },
    ],
    tactics: "Sergeants are the heart of their squads, inspiring them to better action and providing overall direction, but are not as essential for basic function — each clone is more than independent enough to act without one.",
  },
  {
    id: "clone-heavy-gunner",
    encounterPoints: 30,
    name: "Clone Heavy Gunner",
    faction: "Clones",
    size: "Medium",
    ac: 16,
    hp: 35,
    speed: "25ft",
    str: 16, dex: 12, con: 14, int: 12, wis: 12, cha: 10,
    traits: ["Clone"],
    actions: [
      {
        name: "Heavy Weapon Platform",
        type: "passive",
        description: "Advantage on saves and checks made to resist forced movement while wielding its cannon.",
      },
      {
        name: "Suppressing Fire",
        type: "passive",
        description: "All enemies targeted by this creature must make a DC 14 Wisdom save or lose half their movement for one turn.",
      },
      {
        name: "Blaster Cannon",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, range 150/600 feet. Hit: 1d10 + 3 damage.",
      },
    ],
    tactics: "Heavy Gunners both deal heavy damage to enemies and suppress them, leaving them more vulnerable to grenades, flanking, and other troopers.",
  },
  {
    id: "clone-sharpshooter",
    encounterPoints: 30,
    name: "Clone Sharpshooter",
    faction: "Clones",
    size: "Medium",
    ac: 14,
    hp: 24,
    speed: "30ft",
    str: 10, dex: 18, con: 12, int: 12, wis: 12, cha: 10,
    traits: ["Clone"],
    actions: [
      {
        name: "Camouflaged Position",
        type: "passive",
        description: "If the Sharpshooter has not moved since the beginning of its previous turn, it does not automatically reveal its position upon firing. Instead, it makes a contested Stealth check against the opponent's Perception. On a success, only the general direction is revealed. On a failure, the precise location is revealed.",
      },
      {
        name: "Disruptor Rifle",
        type: "action",
        description: "Ranged Weapon Attack. +6 to hit, range 300/900 feet. Hit: 1d10 + 4 damage.",
      },
      {
        name: "Aim",
        type: "bonus",
        description: "If the Sharpshooter has not moved this turn, it gains +2 on its next Disruptor Rifle attack. That attack scores a critical hit on a 19 or 20.",
      },
    ],
    tactics: "Sharpshooters begin combat at extreme range, attack officers and support characters, and relocate when discovered.",
  },
  {
    id: "clone-shieldbearer",
    encounterPoints: 35,
    name: "Clone Shieldbearer",
    faction: "Clones",
    size: "Medium",
    ac: 18,
    hp: 42,
    speed: "25ft",
    str: 16, dex: 10, con: 18, int: 12, wis: 12, cha: 10,
    traits: ["Clone"],
    actions: [
      {
        name: "Riot Shield",
        type: "passive",
        description: "Serves as half cover for a single friendly hiding behind it. Upon losing 20 HP, the shield is destroyed — the Shieldbearer loses 4 AC, gains 10ft movement, and may no longer serve as cover. Even if healed, the shield is not repaired.",
      },
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +2 to hit, range 30/60 feet. Hit: 1d4 damage.",
      },
      {
        name: "Shield Generator",
        type: "action",
        description: "Grant all allies within 30ft 15 Shields. If the Shieldbearer dies, all of this Shields is immediately lost. Cannot be used if the riot shield is destroyed. May only be used once per battle.",
      },
    ],
    tactics: "Shieldbearers are the defensive bulwark of the clone forces, able to tank the most punishing fire without flinching — at least unless their shields are destroyed. They provide valuable shields to all allies around them.",
  },
  {
    id: "clone-combat-engineer",
    encounterPoints: 25,
    name: "Clone Combat Engineer",
    faction: "Clones",
    size: "Medium",
    ac: 14,
    hp: 25,
    speed: "25ft",
    str: 14, dex: 12, con: 14, int: 12, wis: 12, cha: 10,
    traits: ["Clone"],
    actions: [
      {
        name: "Blast Padding",
        type: "passive",
        description: "Against any area-of-effect damage, the Combat Engineer takes half damage. If they would have taken half damage from a successful save, they instead take no damage.",
      },
      {
        name: "RPS-6 (Concussive Rockets)",
        type: "action",
        description: "Ranged Weapon Attack. +2 to hit, range 100/300 feet. Hit: 1d10+2 damage. Blast 10.",
      },
      {
        name: "RPS-6 (Homing Rockets)",
        type: "action",
        description: "Ranged Weapon Attack. +6 to hit, range 200/400 feet. Hit: 1d8 damage.",
      },
    ],
    tactics: "Combat Engineers use their rocket launchers to devastate enemy armor, strongpoints, and clustered troops, or switch to homing rockets to target particularly agile foes.",
  },
  {
    id: "arc-trooper",
    encounterPoints: 60,
    name: "ARC Trooper",
    faction: "Clones",
    size: "Medium",
    ac: 17,
    hp: 60,
    speed: "35ft",
    str: 16, dex: 18, con: 16, int: 16, wis: 14, cha: 14,
    traits: ["Clone", "Commando"],
    actions: [
      {
        name: "Recon Specialist",
        type: "passive",
        description: "+6 to Piloting, Perception, and Stealth rolls. Gains Advantage against any creature that has not yet acted in combat.",
      },
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per action.",
      },
      {
        name: "Mission Loadout",
        type: "passive",
        description: "At the start of combat, pick one: Demolitions (two Thermal Detonators), Infiltration (one Smoke Projector + Enhanced Sensor Suite), or Forward Observer (Recon Sweep + Fire Coordination).",
      },
      {
        name: "Thermal Detonator (Demolitions)",
        type: "action",
        description: "Choose a point within 30 feet. After one turn, explodes for 4d6 damage in a 10ft radius.",
      },
      {
        name: "Smoke Projector (Infiltration)",
        type: "action",
        description: "Create a 10×10ft cloud of multispectral smoke within 60ft that cannot be seen through except by an Enhanced Sensor Suite. Lasts 2 turns.",
      },
      {
        name: "Blaster Rifle",
        type: "action",
        description: "Ranged Weapon Attack. 150/600 feet, +6 to hit, 1d8+4 damage.",
      },
      {
        name: "Ion Charge",
        type: "action",
        description: "Once per combat. Choose a Droid, vehicle, weapon, Gadget, or electronic system within 30 feet. DC 14 Constitution save — on failure: 2d8 damage and the target becomes Jammed until the end of its next turn. On success: half damage, no other effect.",
      },
      {
        name: "Enhanced Sensor Suite (Infiltration)",
        type: "bonus",
        description: "Gain 60ft Darkvision, see through walls and multispectral smoke for 20ft, and Advantage on Perception checks. Lasts one minute.",
      },
      {
        name: "Recon Sweep (Forward Observer)",
        type: "bonus",
        description: "Select a 30ft radius within 120ft. All creatures, Gadgets, and traps in that area are highlighted for the ARC Trooper for 3 turns.",
      },
      {
        name: "Fire Coordination (Forward Observer)",
        type: "bonus",
        description: "Select one target scanned by Recon Sweep. All allied Clones within 120ft gain +2 to attack rolls against that target for 2 turns.",
      },
    ],
    tactics: "ARC Troopers are a team, first and foremost. Infiltrators use smoke to blind and obscure enemies, while Demolitionists destroy them and Forward Observers provide covering fire and coordination.",
    doctrineNote: "ARC troopers are rarely present on the frontlines — instead, they are most commonly deployed deep behind enemy lines, performing sabotage and reconnaissance to enable the rest of the clones.",
  },
  {
    id: "clone-commando",
    encounterPoints: 95,
    name: "Clone Commando",
    faction: "Clones",
    size: "Medium",
    ac: 19,
    hp: 70,
    speed: "40ft",
    str: 18, dex: 18, con: 18, int: 16, wis: 18, cha: 14,
    traits: ["Clone", "Commando", "Boss"],
    actions: [
      {
        name: "Modular Weapons Systems",
        type: "passive",
        description: "May switch between blaster rifle, sniper rifle, and grenade launcher as a free action.",
      },
      {
        name: "Deep Pockets",
        type: "passive",
        description: "Carries three of the following (multiple copies allowed): Bacta Spray (4d8 heal, Bonus Action), Frag Grenade (3d6 in 10ft, DC16 Dex save for half), Ion Grenade (2d6 in 10ft, doubled vs droids, DC16 Int save or Jammed), Stun Grenade (DC16 Con save or Stunned), Micromine (4d8, DC18 Dex save for half), Dampener Aerosol (10ft cube halves blaster damage, 2 turns, Bonus Action), Kinetic Pulse (20ft cone, DC16 Str save or thrown 20ft + prone).",
      },
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per action.",
      },
      {
        name: "DC-17m ICWS (Blaster)",
        type: "action",
        description: "Ranged Weapon Attack. 80/200 feet. +7 to hit, 1d8+5 damage. May be used twice per Attack action.",
      },
      {
        name: "DC-17m ICWS (Sniper)",
        type: "action",
        description: "Ranged Weapon Attack. 300/900 feet. +7 to hit, 2d12+6 damage.",
      },
      {
        name: "DC-17m ICWS (Grenade Launcher)",
        type: "action",
        description: "Ranged Weapon Attack. 60/100 feet. +5 to hit, 2d6+3 damage. Blast 5.",
      },
      {
        name: "Integrated Vibroblade",
        type: "action",
        description: "Melee Weapon Attack. 5 feet. +7 to hit, 1d10+5 damage. May be used twice per Attack action.",
      },
      {
        name: "ACPA Shotgun",
        type: "action",
        description: "Ranged Weapon Attack. 20/40 feet. +7 to hit, 1d12+5 damage. May be used twice per Attack action.",
      },
    ],
tactics: "Run a four-member squad as versatile, independent soldiers working toward a shared objective (380 EP). Before combat, choose each Commando’s three Deep Pockets consumables and note its equipment. Give the squad complementary positions rather than fixed specializations: use the sniper configuration at long range, blaster fire at ordinary engagement distances, and the grenade launcher against clustered enemies. Switch weapons as circumstances change. Use control consumables to create openings, Dampener Aerosol to protect positions, and Bacta Spray to recover wounded allies. Coordinate attacks without crowding all four into one area, and track each soldier’s consumables and Reactions separately. If the objective is complete or no longer attainable, consider withdrawal rather than fighting to the last soldier. The squad’s strength is adaptability; let successful player tactics force it to adapt.",
    doctrineNote: "Should a target be deemed of sufficient priority, the commandos will be sent in. The assassination of a key target behind enemy lines, the destruction of a vital factory, the sabotage of a starship yard — a single squad of four commandos is a force capable of shaping wars.",
  },

  // ── GALACTIC EMPIRE ─────────────────────────────────────────────────────────
  {
    "id": "stormtrooper",
    "encounterPoints": 20,
    "name": "Stormtrooper",
    "faction": "Galactic Empire",
    "size": "Medium",
    "ac": 15,
    "hp": 24,
    "speed": "30ft",
    "str": 14,
    "dex": 14,
    "con": 14,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Imperial"
    ],
    "actions": [
      {
        "name": "Blaster Rifle",
        "type": "action",
        "description": "Ranged Weapon Attack. +4 to hit, range 150/600ft. Hit: 1d8+2 damage."
      },
      {
        "name": "Vibroknife",
        "type": "action",
        "description": "Melee Weapon Attack. +4 to hit, reach 5ft. Hit: 1d6+2 damage. Vibrocutter."
      }
    ],
    "tactics": "Stormtroopers use Cover, concentrate fire and advance alongside allied Vehicles. They switch to their Vibroknives to flush enemies out of defensive positions in close quarters."
  },
  {
    "id": "stormtrooper-sergeant",
    "encounterPoints": 25,
    "name": "Stormtrooper Sergeant",
    "faction": "Galactic Empire",
    "size": "Medium",
    "ac": 15,
    "hp": 32,
    "speed": "30ft",
    "str": 14,
    "dex": 14,
    "con": 14,
    "int": 14,
    "wis": 14,
    "cha": 12,
    "traits": [
      "Imperial",
      "Commander"
    ],
    "actions": [
      {
        "name": "Blaster Rifle",
        "type": "action",
        "description": "Ranged Weapon Attack. +4 to hit, range 150/600ft. Hit: 1d8+2 damage."
      },
      {
        "name": "Direct Fire",
        "type": "action",
        "description": "Designate a visible enemy within 120ft. Allied Imperial infantry and Vehicles within 60ft gain +2 to attack rolls against that target until the start of the Sergeant’s next turn. Multiple instances of Direct Fire do not stack."
      },
      {
        "name": "Armored Advance",
        "type": "reaction",
        "description": "When an allied Imperial Vehicle moves, one willing allied Imperial infantry unit within 10ft of that Vehicle may immediately move up to 10ft without provoking Opportunity Attacks."
      }
    ],
    "tactics": "Sergeants coordinate infantry and mechanized support, concentrating fire against priority targets and advancing alongside armor."
  },
  {
    "id": "heavy-stormtrooper",
    "encounterPoints": 30,
    "name": "Heavy Stormtrooper",
    "faction": "Galactic Empire",
    "size": "Medium",
    "ac": 16,
    "hp": 35,
    "speed": "25ft",
    "str": 16,
    "dex": 12,
    "con": 14,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Imperial"
    ],
    "actions": [
      {
        "name": "Blaster Cannon",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, range 150/600ft. Hit: 1d10+3 damage. High Recoil."
      },
      {
        "name": "Demolition Bolts",
        "type": "passive",
        "description": "Deals double damage to terrain and objects, including physical Cover damaged on missed attacks through High Recoil."
      },
      {
        "name": "Suppressing Fire",
        "type": "passive",
        "description": "Creatures targeted by this unit’s attacks must succeed on a DC 14 Wisdom saving throw or have their movement speed halved until the end of their next turn."
      }
    ],
    "tactics": "Heavy Stormtroopers dismantle defensive positions and suppress enemies so allied infantry and Vehicles can advance."
  },
  {
    "id": "imperial-probe-droid",
    "encounterPoints": 15,
    "name": "Imperial Probe Droid",
    "faction": "Galactic Empire",
    "size": "Medium",
    "ac": 13,
    "hp": 14,
    "speed": "40ft (Flying)",
    "str": 8,
    "dex": 14,
    "con": 10,
    "int": 16,
    "wis": 10,
    "cha": 6,
    "traits": [
      "Droid"
    ],
    "actions": [
      {
        "name": "Reconnaissance Suite",
        "type": "passive",
        "description": "+6 to Perception checks and Advantage on checks made to detect Hidden creatures."
      },
      {
        "name": "Data Transmission",
        "type": "passive",
        "description": "May immediately communicate the positions of detected creatures to allied Imperial units within communications range. Cannot transmit while Jammed."
      },
      {
        "name": "Integrated Blaster",
        "type": "action",
        "description": "Ranged Weapon Attack. +4 to hit, range 60/240ft. Hit: 1d6+2 damage."
      },
      {
        "name": "Targeting Feed",
        "type": "action",
        "description": "Designate a visible enemy within 120ft. The next attack made against that enemy by an allied Imperial Vehicle before the start of the Probe Droid’s next turn gains +2 to its attack roll."
      },
      {
        "name": "Surveillance Sweep",
        "type": "bonus",
        "description": "Make a Perception check to search for Hidden creatures."
      }
    ],
    "tactics": "Probe Droids avoid direct combat when possible, transmit discoveries and prioritize supporting allied Vehicles over firing their own weapons."
  },
  {
    "id": "at-rt",
    "encounterPoints": 35,
    "name": "AT-RT",
    "faction": "Galactic Empire",
    "size": "Large",
    "ac": 15,
    "hp": 35,
    "speed": "45ft",
    "str": 18,
    "dex": 14,
    "con": 16,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Vehicle"
    ],
    "actions": [
      {
        "name": "Exposed Pilot",
        "type": "passive",
        "description": "The pilot is a Stormtrooper with 24 HP and AC 15, benefiting from Three-Quarters Cover while mounted. The pilot may be targeted separately. If the pilot is incapacitated, the walker becomes inoperable. Pilot and walker share one turn and one set of Actions, Bonus Actions and Reactions. The pilot is included in the AT-RT’s EP cost. If the walker is destroyed, the full excess damage is dealt to its pilot; a surviving pilot may continue fighting as a Stormtrooper."
      },
      {
        "name": "Terrain Adaptation",
        "type": "passive",
        "description": "Non-obstructing rubble and uneven ground do not count as Difficult Terrain for the AT-RT."
      },
      {
        "name": "Light Blaster Cannon",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, range 100/400ft. Hit: 1d10+3 damage. High Recoil."
      },
      {
        "name": "Kick",
        "type": "action",
        "description": "Melee Weapon Attack. +5 to hit, reach 5ft. Hit: 1d8+4 damage."
      }
    ],
    "tactics": "AT-RTs pursue retreating enemies, flank defensive positions and traverse terrain unsuitable for heavier Vehicles."
  },
  {
    "id": "at-dp",
    "encounterPoints": 50,
    "name": "AT-DP",
    "faction": "Galactic Empire",
    "size": "Huge",
    "ac": 16,
    "hp": 65,
    "speed": "35ft",
    "str": 20,
    "dex": 10,
    "con": 18,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Vehicle"
    ],
    "actions": [
      {
        "name": "Frontal Armor",
        "type": "passive",
        "description": "Gains +2 AC against attacks originating within its forward 90° arc."
      },
      {
        "name": "Walker Stability",
        "type": "passive",
        "description": "Advantage on checks and saving throws made to resist forced movement or being knocked Prone."
      },
      {
        "name": "Heavy Laser Cannon",
        "type": "action",
        "description": "Ranged Weapon Attack. +6 to hit, range 150/600ft. Hit: 1d12+3 damage. High Recoil."
      },
      {
        "name": "Stomp",
        "type": "action",
        "description": "Melee Weapon Attack. +6 to hit, reach 5ft. Hit: 2d6+5 damage. The target must succeed on a DC 14 Strength saving throw or become Prone."
      }
    ],
    "tactics": "AT-DPs patrol streets, secure checkpoints and hold open approaches, turning their frontal armor towards the greatest threat."
  },
  {
    "id": "tx-225-occupier",
    "encounterPoints": 60,
    "name": "TX-225 Occupier",
    "faction": "Galactic Empire",
    "size": "Huge",
    "ac": 18,
    "hp": 85,
    "speed": "25ft",
    "str": 22,
    "dex": 8,
    "con": 20,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Vehicle"
    ],
    "actions": [
      {
        "name": "Armored Advance",
        "type": "passive",
        "description": "Friendly infantry directly behind the Occupier may benefit from Cover provided by its hull."
      },
      {
        "name": "Assault Cannons",
        "type": "action",
        "description": "Ranged Weapon Attack. +6 to hit, range 60/240ft. Hit: 2d8+4 damage. High Recoil."
      },
      {
        "name": "Breaching Vehicle",
        "type": "passive",
        "description": "Deals double damage to terrain and objects, including Cover damaged through High Recoil, when determining whether terrain meets its damage threshold."
      },
      {
        "name": "Crush Obstacle",
        "type": "action",
        "description": "Choose an adjacent destructible obstacle with a structural damage threshold below 50 (not Fortified). Automatically advance its condition by one stage. If the obstacle is destroyed, the Occupier may move through its former position using its remaining movement if the route is physically traversable. No damage roll is made; Breaching Vehicle does not multiply this condition change."
      }
    ],
    "tactics": "Occupiers lead infantry advances through urban environments, breaking barricades and providing moving Cover."
  },
  {
    "id": "death-trooper",
    "encounterPoints": 65,
    "name": "Death Trooper",
    "faction": "Galactic Empire",
    "size": "Medium",
    "ac": 17,
    "hp": 65,
    "speed": "35ft",
    "str": 16,
    "dex": 18,
    "con": 18,
    "int": 14,
    "wis": 14,
    "cha": 12,
    "traits": [
      "Commando"
    ],
    "actions": [
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "This creature may attack twice per Action."
      },
      {
        "name": "Blaster Rifle",
        "type": "action",
        "description": "Ranged Weapon Attack. +7 to hit, range 150/600ft. Hit: 1d8+4 damage."
      },
      {
        "name": "Combat Vibroknife",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, reach 5ft. Hit: 1d6+4 damage. Vibrocutter."
      },
      {
        "name": "Charged Shot",
        "type": "action",
        "description": "Designate a visible creature within weapon range (150/600ft) and Concentrate until the start of your next turn. If Concentration is maintained, make a ranged weapon attack against that creature at +7 to hit, dealing 5d10+4 damage on a hit. The attack ignores Half Cover and Three-Quarters Cover; normal line of sight and Exposure rules still apply. Charging consumes the entire Action and cannot be substituted for one attack through Extra Attack. Releasing the shot requires no additional Action. The charge is visibly and audibly apparent."
      },
      {
        "name": "Concussion Grenade",
        "type": "action",
        "description": "Once per combat. Choose a point within 30ft. Creatures within 10ft must make a DC 14 Strength saving throw, taking 2d4 damage and being pushed 10ft away from the point on failure. On success, they take half damage and are not moved."
      }
    ],
    "tactics": "Death Troopers threaten priority targets with telegraphed Charged Shots, forcing enemies to disrupt their Concentration or seek protection. They use concussion grenades to break defensive formations."
  },
  {
    "id": "purge-trooper",
    "encounterPoints": 65,
    "name": "Purge Trooper",
    "faction": "Galactic Empire",
    "size": "Medium",
    "ac": 17,
    "hp": 65,
    "speed": "35ft",
    "str": 18,
    "dex": 16,
    "con": 16,
    "int": 12,
    "wis": 16,
    "cha": 12,
    "traits": [
      "Commando"
    ],
    "actions": [
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "This creature may attack twice per Action."
      },
      {
        "name": "Electrostaff",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, reach 10ft. Hit: 1d10+4 damage. Electrified."
      },
      {
        "name": "Cortosis Weave",
        "type": "passive",
        "description": "Deflecting attacks made with this Electrostaff cannot trigger immediate retaliatory attacks."
      },
      {
        "name": "Anti-Force Training",
        "type": "passive",
        "description": "Advantage on saving throws against Force Abilities."
      },
      {
        "name": "Punishing Interruption",
        "type": "reaction",
        "description": "When a hostile creature within the Purge Trooper’s melee reach activates an ability or Gadget, the Purge Trooper may make one Electrostaff attack against that creature immediately after the ability resolves, provided it remains within reach. This includes Force Abilities, Gadgets and other activated class abilities, but not ordinary weapon attacks, ordinary movement or passive features."
      }
    ],
    "tactics": "Purge Troopers close the distance and use their extended reach to punish hostile ability usage, particularly by Force-sensitive targets."
  },
  {
    "id": "at-dt",
    "encounterPoints": 75,
    "name": "AT-DT",
    "faction": "Galactic Empire",
    "size": "Huge",
    "ac": 16,
    "hp": 70,
    "speed": "20ft",
    "str": 20,
    "dex": 8,
    "con": 18,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Vehicle"
    ],
    "actions": [
      {
        "name": "Artillery Cannon",
        "type": "action",
        "description": "Choose a point between 40ft and 300ft away within line of sight. All creatures within 10ft make a DC 15 Dexterity saving throw, taking 4d6 damage on failure or half on success."
      },
      {
        "name": "Siege Artillery",
        "type": "passive",
        "description": "For each destructible object or section of terrain within the Artillery Cannon’s area, compare twice the original 4d6 damage roll to its structural damage threshold. This already includes the general explosive damage multiplier against Cover; do not double it again. Advance its condition according to Environmental Destruction. Do not track HP or accumulate damage."
      },
      {
        "name": "Firing Platform",
        "type": "passive",
        "description": "Cannot fire its Artillery Cannon during a turn in which it has moved, or move after firing that turn. Cannot fire against points within 40ft."
      },
      {
        "name": "Loading",
        "type": "passive",
        "description": "After firing its Artillery Cannon, the AT-DT must reload using a Bonus Action before firing again."
      }
    ],
    "tactics": "AT-DTs bombard enemy positions from behind infantry formations and rely on escorts to keep enemies beyond their minimum firing range."
  },
  {
    "id": "at-st",
    "encounterPoints": 85,
    "name": "AT-ST",
    "faction": "Galactic Empire",
    "size": "Huge",
    "ac": 17,
    "hp": 95,
    "speed": "40ft",
    "str": 22,
    "dex": 14,
    "con": 20,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Vehicle"
    ],
    "actions": [
      {
        "name": "Twin Laser Cannons",
        "type": "action",
        "description": "Ranged Weapon Attack. +7 to hit, range 150/600ft. Hit: 2d10+4 damage. High Recoil."
      },
      {
        "name": "Auxiliary Blaster",
        "type": "bonus",
        "description": "Ranged Weapon Attack. +6 to hit, range 60/240ft. Hit: 1d8+3 damage. Must target a different creature from the Twin Laser Cannons if both are fired on the same turn."
      },
      {
        "name": "Concussion Launcher",
        "type": "action",
        "description": "Two uses per combat. Choose a point within 90ft. Creatures within 10ft must make a DC 15 Strength saving throw, taking 3d6 damage and being pushed 10ft away from the point on failure. On success, they take half damage and are not moved."
      },
      {
        "name": "Stomp",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, reach 5ft. Hit: 2d8+6 damage. The target must succeed on a DC 15 Strength saving throw or become Prone."
      },
      {
        "name": "Elevated Weapons",
        "type": "passive",
        "description": "The AT-ST’s ranged weapons are positioned 15ft above the ground for determining elevation and line of sight. Apply the normal elevation rules to the listed attack bonuses."
      }
    ],
    "tactics": "AT-STs advance alongside infantry, engaging multiple opponents with elevated weapons and using concussion weapons to break up formations."
  },
  {
    "id": "imperial-inquisitor",
    "encounterPoints": 130,
    "name": "Imperial Inquisitor",
    "faction": "Galactic Empire",
    "size": "Medium",
    "ac": 18,
    "hp": 120,
    "speed": "35ft",
    "str": 16,
    "dex": 18,
    "con": 16,
    "int": 14,
    "wis": 14,
    "cha": 18,
    "traits": [
      "Boss",
      "Fast"
    ],
    "actions": [
      {
        "name": "Spinning Saberstaff",
        "type": "action",
        "description": "Melee Weapon Attack. +9 to hit, reach 5ft. Hit: 2d8+4 damage. Melting, Double Strike. The listed attack bonus includes Melting."
      },
      {
        "name": "Sweeping Assault",
        "type": "action",
        "description": "Two uses per combat. Make one Spinning Saberstaff attack against every enemy within 5ft. Double Strike does not apply to these attacks."
      },
      {
        "name": "Force Pull",
        "type": "bonus",
        "description": "Three uses per combat. One creature within 30ft must succeed on a DC 16 Strength saving throw or be pulled up to 15ft towards the Inquisitor."
      },
      {
        "name": "Oppressive Presence",
        "type": "bonus",
        "description": "Two uses per combat. Enemies within 10ft must succeed on a DC 16 Wisdom saving throw or become Frightened until the end of their next turn."
      },
      {
        "name": "Force Leap",
        "type": "bonus",
        "description": "Leap up to 20ft into the air without consuming movement."
      },
      {
        "name": "Spinning Deflection",
        "type": "reaction",
        "description": "When targeted by a Blaster attack, roll 1d20+8. If the result equals or exceeds the attack roll, the Inquisitor takes no damage."
      }
    ],
"tactics": "Run the Inquisitor as a mobile threat to several characters at once. Roll Initiative twice for Fast, and use its two turns to close distance, change elevation with Force Leap, and pressure different positions. Use Force Pull to bring a separated opponent into reach or create an opportunity for Double Strike against two different targets. Save Sweeping Assault for when several enemies are adjacent, and use Oppressive Presence when nearby opponents are likely to retaliate. These Bonus Actions compete for the same opportunity on each turn. Use Spinning Deflection against threatening blaster attacks. The Inquisitor is strongest against clustered opponents; a party that spreads out, controls its movement or forces it to spend turns closing distance can limit its area pressure."
  },

  // ── FORCE USERS ─────────────────────────────────────────────────────────────
  {
    id: "sith-assassin",
    encounterPoints: 180,
    name: "Sith Assassin",
    faction: "Force Users",
    size: "Medium",
    ac: 18,
    hp: 110,
    speed: "40ft",
    str: 14, dex: 20, con: 16, int: 14, wis: 12, cha: 8,
    traits: ["Sith", "Boss", "Fast"],
    actions: [
      {
        name: "Predatory Opening",
        type: "passive",
        description: "Gains Advantage on initiative rolls and crits on 19–20.",
      },
      {
        name: "Cull the Weak",
        type: "passive",
        description: "After reducing an enemy to 0 HP or landing a critical strike, choose one: Brutal Execution (enemies within 10ft DC 16 Wisdom save or Frightened until end of next turn), Frenzied Strike (move 30ft without opportunity attacks, next Lightsaber attack has Advantage), or Bloodthirst (regain HP equal to half the triggering attack's damage).",
      },
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per action.",
      },
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +9 to hit, reach 5 feet. Hit: 1d8 + 5 damage. Melting.",
      },
      {
        name: "Crippling Slash",
        type: "action",
        description: "Make one Lightsaber attack. On a hit, deals an additional 1d8 damage and the target's speed becomes 0 until the end of its next turn. Once per round.",
      },
      {
        name: "Force Shroud",
        type: "action",
        description: "Become Invisible for one minute. The effect ends immediately after attacking, dealing damage, or using another ability. Once per combat.",
      },
      {
        name: "Mark for Death",
        type: "bonus",
        description: "Choose one creature within 60 feet. Until the beginning of the Assassin's next turn, it has Advantage on its first attack against that creature, but attacks against other creatures have Disadvantage.",
      },
      {
        name: "Contemptuous Reflection",
        type: "reaction",
        description: "When targeted by a Blaster attack after landing a Lightsaber attack since the end of its previous turn, roll 1d20 + 9. If the result equals or exceeds the attack roll, the Assassin takes no damage.",
      },
    ],
tactics: "Run the Assassin as a hunter with a specific target or a clear reason to change targets. Open from stealth when circumstances allow, use Mark for Death against the intended victim, and exploit the two independent Fast turns to maintain pressure. Use Crippling Slash to stop an opponent from escaping or reaching allies. Each critical hit or reduction of an enemy to 0 HP triggers Cull the Weak: choose Frenzied Strike to pursue another target, Brutal Execution to disrupt nearby enemies, or Bloodthirst when recovery matters. Reserve Force Shroud for a retreat or a change of position when it is pinned down; attacking or using another ability ends it. Track the attack prerequisite for Contemptuous Reflection. Protecting the marked character, denying melee access, and preventing the Assassin from chaining Cull the Weak triggers are valuable responses.",
  },
  {
    id: "jedi-knight-enemy",
    encounterPoints: 150,
    name: "Jedi Knight",
    faction: "Force Users",
    size: "Medium",
    ac: 18,
    hp: 110,
    speed: "35ft",
    str: 14, dex: 18, con: 14, int: 12, wis: 18, cha: 14,
    traits: ["Jedi", "Boss", "Fast"],
    actions: [
      {
        name: "Inspiring Presence",
        type: "passive",
        description: "All allied creatures within 60ft gain +1 to attack rolls and +2 to all saving throws.",
      },
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per action.",
      },
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +9 to hit, reach 5 feet. Hit: 1d8 + 5 damage. Melting.",
      },
      {
        name: "Force Shove",
        type: "action",
        description: "Two uses per combat. One creature within 30 feet makes a DC 16 Strength save. On failure: 4d6 damage and pushed up to 15 feet. On success: half damage and not moved.",
      },
      {
        name: "Force Leap",
        type: "bonus",
        description: "Leap up to 20ft in the air. Does not consume movement.",
      },
      {
        name: "Saber Ward",
        type: "reaction",
        description: "When targeted by a Blaster attack, roll 1d20 + 8. If the result equals or exceeds the attack roll, the Jedi takes no damage and may make a reflected attack against a creature within the original weapon's range: +9 to hit, 1d8 + 5 damage.",
      },
    ],
tactics: "Run the Jedi Knight as a vanguard protecting its allies or an objective. Keep friendly troops within Inspiring Presence range when practical, and use the two Fast turns to intercept threats, engage approaching enemies, or return to a threatened position. Use Force Leap to cross obstacles and Force Shove to displace an opponent threatening an ally or controlling a route; save its two uses for meaningful opportunities. When no intervention is needed, use Extra Attack to maintain melee pressure. Reserve Saber Ward for dangerous blaster attacks and direct reflected fire toward a credible threat. The Jedi should not abandon those it is protecting merely to pursue a vulnerable enemy. Players who threaten its objective from different directions or separate it from its allies can force difficult choices without needing to defeat it outright.",
  },
  // ── REBEL ALLIANCE ──────────────────────────────────────────────────────────
  {
    "id": "rebel-ambusher",
    "encounterPoints": 20,
    "name": "Rebel Ambusher",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 13,
    "hp": 18,
    "speed": "35ft",
    "str": 10,
    "dex": 16,
    "con": 12,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Ambush",
        "type": "passive",
        "description": "During the first round of combat, gain Advantage on weapon attacks against creatures that have not yet taken their first turn. The first successful weapon attack during that round deals an additional 1d10 damage."
      },
      {
        "name": "Shard Cannon",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, range 20/50ft. Hit: 1d10+3 damage."
      },
      {
        "name": "Vibroknife",
        "type": "action",
        "description": "Melee Weapon Attack. +5 to hit, reach 5ft. Hit: 1d6+3 damage. Vibrocutter."
      },
      {
        "name": "Disengage",
        "type": "bonus",
        "description": "Take the Disengage action."
      }
    ],
    "tactics": "Conceal yourself near enemy routes, strike at close range and withdraw before opponents can bring superior firepower to bear."
  },
  {
    "id": "rebel-pathfinder",
    "encounterPoints": 15,
    "name": "Rebel Pathfinder",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 13,
    "hp": 16,
    "speed": "40ft",
    "str": 12,
    "dex": 16,
    "con": 10,
    "int": 16,
    "wis": 14,
    "cha": 10,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Reconnaissance Specialist",
        "type": "passive",
        "description": "+6 to Perception and Stealth checks. Moving through nonhazardous natural difficult terrain costs no additional movement."
      },
      {
        "name": "Blaster Carbine",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, range 60/240ft. Hit: 1d6+3 damage."
      },
      {
        "name": "Forward Observation",
        "type": "bonus",
        "description": "Once per combat. Designate a visible creature within 120ft. The next ranged weapon attack made against that creature by another allied Rebel before the start of your next turn gains +2 to its attack roll."
      },
      {
        "name": "Search",
        "type": "bonus",
        "description": "Make a Perception check to detect Hidden creatures."
      }
    ],
    "tactics": "Locate patrols, identify ambush positions and guide allied cells through difficult terrain. Avoid direct combat when possible."
  },
  {
    "id": "rebel-marksman",
    "encounterPoints": 25,
    "name": "Rebel Marksman",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 13,
    "hp": 18,
    "speed": "30ft",
    "str": 10,
    "dex": 16,
    "con": 12,
    "int": 14,
    "wis": 14,
    "cha": 10,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Precision Blaster Rifle",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, range 300/900ft. Hit: 1d10+3 damage."
      },
      {
        "name": "Prepared Shot",
        "type": "action",
        "description": "Once per combat. Designate a visible creature within weapon range (300/900ft) and Concentrate until the start of your next turn. If Concentration is maintained, make a ranged weapon attack against that creature at +7 to hit, dealing 3d10+3 damage on a hit. This attack ignores Half Cover. Normal line of sight and Exposure rules still apply. Moving while lining up the shot breaks Concentration. Charging consumes the entire Action; releasing the shot requires no additional Action. The preparation is visibly apparent. The use is expended when charging begins."
      },
      {
        "name": "Camouflage",
        "type": "passive",
        "description": "Gain Advantage on Stealth checks while stationary in a prepared concealed position."
      }
    ],
    "tactics": "Prioritize officers and support personnel. Begin lining up Prepared Shot from a protected position; relocate or withdraw after firing rather than trade shots indefinitely."
  },
  {
    "id": "rebel-rocketeer",
    "encounterPoints": 35,
    "name": "Rebel Rocketeer",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 13,
    "hp": 22,
    "speed": "30ft",
    "str": 16,
    "dex": 12,
    "con": 14,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Anti-Armor Rocket Launcher",
        "type": "action",
        "description": "2 uses per combat. Ranged Weapon Attack. +5 to hit, range 150/400ft. Hit: 3d8+3 damage. Loading, High Recoil. Deals double damage against Vehicles and speeders."
      },
      {
        "name": "Blaster Pistol",
        "type": "action",
        "description": "Ranged Weapon Attack. +3 to hit, range 30/60ft. Hit: 1d4+1 damage."
      }
    ],
    "tactics": "Concentrate rockets against Vehicles and armored strongpoints. Withdraw after expending both rockets."
  },
  {
    "id": "rebel-grenadier",
    "encounterPoints": 25,
    "name": "Rebel Grenadier",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 13,
    "hp": 20,
    "speed": "30ft",
    "str": 14,
    "dex": 14,
    "con": 12,
    "int": 12,
    "wis": 10,
    "cha": 10,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Fragmentation Rocket",
        "type": "action",
        "description": "Two uses per combat. Choose a point within 100ft. All creatures within 10ft make a DC 13 Dexterity saving throw, taking 3d6 damage on failure or half on success. Loading."
      },
      {
        "name": "Concussion Grenade",
        "type": "action",
        "description": "Once per combat. Choose a point within 30ft. All creatures within 10ft make a DC 13 Strength saving throw, taking 2d4 damage and being pushed 10ft away from the point on failure. On success, half damage and no movement."
      },
      {
        "name": "Blaster Pistol",
        "type": "action",
        "description": "Ranged Weapon Attack. +4 to hit, range 30/60ft. Hit: 1d4+2 damage."
      }
    ],
    "tactics": "Target clustered infantry and destructible Cover; use concussion grenades to dislodge enemies."
  },
  {
    "id": "rebel-demolitionist",
    "encounterPoints": 25,
    "name": "Rebel Demolitionist",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 13,
    "hp": 18,
    "speed": "30ft",
    "str": 12,
    "dex": 14,
    "con": 12,
    "int": 16,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Demolitions Specialist",
        "type": "passive",
        "description": "+6 to Technology checks involving explosives. Carries two Demolition Charges, which may be deployed before combat if sufficient preparation time and access are available."
      },
      {
        "name": "Deploy Charge",
        "type": "action",
        "description": "Place one remaining Demolition Charge at an adjacent point or object."
      },
      {
        "name": "Remote Detonation",
        "type": "bonus",
        "description": "Detonate one deployed charge within 120ft. All creatures within 10ft of the charge must make a DC 14 Dexterity saving throw, taking 4d6 damage on failure or half on success. The charge deals four times its original damage roll to destructible terrain within its area, including the normal explosive damage multiplier."
      },
      {
        "name": "Blaster Pistol",
        "type": "action",
        "description": "Ranged Weapon Attack. +4 to hit, range 30/60ft. Hit: 1d4+2 damage."
      }
    ],
    "tactics": "Prepare the battlefield, destroy Cover, open or obstruct routes and damage enemies occupying selected positions. Prepared charges substantially increase encounter danger; take placement and warning into account when setting difficulty."
  },
  {
    "id": "rebel-saboteur",
    "encounterPoints": 25,
    "name": "Rebel Saboteur",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 13,
    "hp": 18,
    "speed": "35ft",
    "str": 10,
    "dex": 16,
    "con": 12,
    "int": 16,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Infiltration Specialist",
        "type": "passive",
        "description": "+6 to Technology and Stealth checks."
      },
      {
        "name": "Ion Disruptor",
        "type": "action",
        "description": "Two uses per combat. Choose one Droid, Vehicle, weapon, Gadget or electronic system within 60ft and line of sight. DC 14 Constitution saving throw or the target becomes Jammed until the end of its next turn (the end of its wielder’s next turn for carried equipment). If targeting a Droid or Vehicle, it additionally takes 2d8 damage on failure or half on success. The wielder makes the save for carried equipment; the GM adjudicates saves and duration for unattended systems."
      },
      {
        "name": "Blaster Carbine",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, range 60/240ft. Hit: 1d6+3 damage."
      },
      {
        "name": "Smoke Grenade",
        "type": "bonus",
        "description": "Once per combat. Choose a point within 30ft. A 10ft-radius smoke cloud obscures normal vision until the start of this creature’s next turn. Advanced sensors are unaffected."
      }
    ],
    "tactics": "Disable dangerous Vehicles and equipment to create opportunities for allies to attack or escape."
  },
  {
    "id": "rebel-heavy-gunner",
    "encounterPoints": 30,
    "name": "Rebel Heavy Gunner",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 14,
    "hp": 28,
    "speed": "25ft",
    "str": 16,
    "dex": 12,
    "con": 14,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Blaster Cannon",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, range 150/600ft. Hit: 1d10+3 damage. High Recoil."
      },
      {
        "name": "Suppressing Fire",
        "type": "passive",
        "description": "Creatures targeted by the Blaster Cannon must succeed on a DC 14 Wisdom saving throw or have their movement speed halved until the end of their next turn."
      },
      {
        "name": "Covering Fire",
        "type": "reaction",
        "description": "When an enemy within the Blaster Cannon’s normal range makes an Opportunity Attack against an allied Rebel, impose Disadvantage on that attack, provided you have line of sight to the attacker."
      }
    ],
    "tactics": "Establish protected firing positions and suppress pursuing enemies while allied specialists reposition or withdraw.",
    "doctrineNote": "Heavy Gunners are uncommon in Rebel cells; their heavy equipment is less suitable for highly mobile operations."
  },
  {
    "id": "rebel-field-medic",
    "encounterPoints": 20,
    "name": "Rebel Field Medic",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 13,
    "hp": 20,
    "speed": "30ft",
    "str": 12,
    "dex": 14,
    "con": 12,
    "int": 16,
    "wis": 14,
    "cha": 12,
    "traits": [
      "Guerrilla Warfare"
    ],
    "actions": [
      {
        "name": "Combat Medicine",
        "type": "passive",
        "description": "+6 to Medicine checks."
      },
      {
        "name": "Blaster Pistol",
        "type": "action",
        "description": "Ranged Weapon Attack. +4 to hit, range 30/60ft. Hit: 1d4+2 damage."
      },
      {
        "name": "Bacta Patch",
        "type": "bonus",
        "description": "Two uses per combat. Restore 2d4+2 HP to yourself or an adjacent living creature."
      },
      {
        "name": "Bacta Autoinjector",
        "type": "action",
        "description": "Once per combat. Restore 4d4+4 HP to yourself or an adjacent living creature."
      },
      {
        "name": "Casualty Evacuation",
        "type": "passive",
        "description": "Movement speed is not reduced when dragging a willing or Unconscious creature of your size or smaller."
      }
    ],
    "tactics": "Prioritize casualties and evacuation; remain behind allied positions until medical assistance is required."
  },
  {
    "id": "rebel-cell-commander",
    "encounterPoints": 30,
    "name": "Rebel Cell Commander",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 14,
    "hp": 26,
    "speed": "35ft",
    "str": 12,
    "dex": 16,
    "con": 14,
    "int": 16,
    "wis": 14,
    "cha": 16,
    "traits": [
      "Guerrilla Warfare",
      "Commander"
    ],
    "actions": [
      {
        "name": "Blaster Carbine",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, range 60/240ft. Hit: 1d6+3 damage."
      },
      {
        "name": "Opening Volley",
        "type": "action",
        "description": "Once per combat, during the first round. Choose up to two allied Rebels within 60ft who can hear you. Each may immediately use its Reaction to make one weapon attack against a target of its choice. Limited-use weapons expend a use as normal; Loading weapons must already be loaded."
      },
      {
        "name": "Fall Back!",
        "type": "bonus",
        "description": "Choose up to two allied Rebels within 60ft who can hear you. Each may immediately use its Reaction to move up to 10ft without provoking Opportunity Attacks. Existing Exposure is unaffected."
      }
    ],
    "tactics": "Coordinate concentrated opening attacks against priority targets and organize withdrawal once the cell commits its ordnance or achieves its objective."
  },
  {
    "id": "rebel-specforce-operative",
    "encounterPoints": 60,
    "name": "Rebel SpecForce Operative",
    "faction": "Rebel Alliance",
    "size": "Medium",
    "ac": 16,
    "hp": 50,
    "speed": "40ft",
    "str": 16,
    "dex": 18,
    "con": 14,
    "int": 16,
    "wis": 16,
    "cha": 14,
    "traits": [
      "Guerrilla Warfare",
      "Commando",
      "Boss"
    ],
    "actions": [
      {
        "name": "Special Forces Training",
        "type": "passive",
        "description": "+7 to Stealth and +6 to Perception checks."
      },
      {
        "name": "Specialization",
        "type": "passive",
        "description": "Choose exactly one: Infiltrator, Sniper, Demolitionist or Commander. Only abilities prefixed with that specialization are available, in addition to shared abilities. A complete squad contains one of each (240 EP total)."
      },
      {
        "name": "Blaster Pistol",
        "type": "action",
        "description": "Ranged Weapon Attack. +7 to hit, range 30/60ft. Hit: 1d4+4 damage."
      },
      {
        "name": "Combat Vibroknife",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, reach 5ft. Hit: 1d6+4 damage. Vibrocutter."
      },
      {
        "name": "Infiltrator — Extra Attack",
        "type": "passive",
        "description": "This creature may attack twice per Action."
      },
      {
        "name": "Infiltrator — Shock Assault",
        "type": "passive",
        "description": "During the first round, weapon attacks against creatures that have not yet taken their first turn have Advantage. The first successful weapon attack that round deals an additional 2d6 damage."
      },
      {
        "name": "Infiltrator — Assault Shard Cannon",
        "type": "action",
        "description": "Ranged Weapon Attack. +7 to hit, range 20/50ft. Hit: 1d10+4 damage."
      },
      {
        "name": "Infiltrator — Evasive Maneuver",
        "type": "bonus",
        "description": "Take the Dash or Disengage action."
      },
      {
        "name": "Infiltrator — Smoke Grenade",
        "type": "bonus",
        "description": "Once per combat. Choose a point within 30ft. A 10ft-radius smoke cloud obscures normal vision until the start of this creature’s next turn. Advanced sensors are unaffected."
      },
      {
        "name": "Sniper — Long-Range Training",
        "type": "passive",
        "description": "Sniper Rifle attacks do not suffer Disadvantage from long range."
      },
      {
        "name": "Sniper — Sniper Rifle",
        "type": "action",
        "description": "Ranged Weapon Attack. +7 to hit, range 300/900ft. Hit: 2d12+4 damage."
      },
      {
        "name": "Sniper — Precision Elimination",
        "type": "action",
        "description": "Once per combat. Designate a visible creature within weapon range (300/900ft) and Concentrate until the start of your next turn. If Concentration is maintained, make a ranged weapon attack against that creature at +9 to hit, dealing 4d12+4 damage on a hit. This attack ignores Half Cover and Three-Quarters Cover. Normal line of sight and Exposure rules still apply. Moving while lining up the shot breaks Concentration. Charging consumes the entire Action; releasing the shot requires no additional Action. The preparation is visibly apparent. The use is expended when charging begins."
      },
      {
        "name": "Sniper — Concealed Position",
        "type": "passive",
        "description": "If you have not moved since the beginning of your previous turn, firing your rifle does not automatically reveal your precise position. Make a contested Stealth check against the opponent’s Perception. On success, only the general direction is revealed."
      },
      {
        "name": "Demolitionist — Heavy Anti-Armor Launcher",
        "type": "action",
        "description": "3 uses per combat. Ranged Weapon Attack. +7 to hit, range 150/400ft. Hit: 3d10+3 damage. Loading, High Recoil. Deals double damage against Vehicles and speeders."
      },
      {
        "name": "Demolitionist — Demolition Charges",
        "type": "passive",
        "description": "Carries two Demolition Charges, which may be deployed before combat if sufficient preparation time and access are available."
      },
      {
        "name": "Demolitionist — Deploy Charge",
        "type": "action",
        "description": "Place one remaining Demolition Charge at an adjacent point or object."
      },
      {
        "name": "Demolitionist — Remote Detonation",
        "type": "bonus",
        "description": "Detonate one deployed charge within 120ft. All creatures within 10ft of the charge must make a DC 16 Dexterity saving throw, taking 5d6 damage on failure or half on success. The charge deals four times its original damage roll to destructible terrain within its area, including the normal explosive damage multiplier."
      },
      {
        "name": "Demolitionist — Blast Padding",
        "type": "passive",
        "description": "Take half damage from area effects. If a successful saving throw would already reduce damage by half, instead take no damage."
      },
      {
        "name": "Commander — Extra Attack",
        "type": "passive",
        "description": "This creature may attack twice per Action."
      },
      {
        "name": "Commander — Command Carbine",
        "type": "action",
        "description": "Ranged Weapon Attack. +7 to hit, range 60/240ft. Hit: 1d8+4 damage."
      },
      {
        "name": "Commander — Coordinated Strike",
        "type": "action",
        "description": "Once per combat. Choose up to two allied SpecForce Operatives within 60ft who can hear you. Each may immediately use its Reaction to make one weapon attack. Limited-use weapons expend a use as normal; Loading weapons must already be loaded. This consumes your entire Action."
      },
      {
        "name": "Commander — Tactical Repositioning",
        "type": "bonus",
        "description": "Choose an allied SpecForce Operative within 60ft who can hear you. It may immediately use its Reaction to move up to 20ft without provoking Opportunity Attacks. Existing Exposure is unaffected."
      },
      {
        "name": "Commander — Exploit Opening",
        "type": "reaction",
        "description": "When an allied SpecForce Operative within 60ft makes a weapon attack against a creature that another SpecForce Operative has already damaged this round, grant +2 to the attack roll. Declare before the attack is rolled."
      }
    ],
"tactics": "Run one operative of each specialization as a coordinated squad (240 EP), with independent Initiative, turns and Reactions. Establish positions and any predeployed charges before combat; do not assume Surprise or preparation without the opportunity. The Infiltrator exploits Shock Assault early and uses mobility or smoke to reposition. The Sniper lines up Precision Elimination from a protected position; telegraph the charge and track Concentration. The Demolitionist uses limited rockets against Vehicles and charges to compromise terrain, accounting for friendly fire. The Commander uses Coordinated Strike when useful attacks are available, then repositions allies or supports their attacks with Exploit Opening. Check the 60ft command ranges and available Reactions. As specialists fall or ordnance runs out, change the squad’s plan and consider withdrawal. Each loss removes a distinct capability; do not compensate by giving another operative its abilities.",
    "doctrineNote": "A full SpecForce squad is four operatives, one per specialization, costing 240 EP. Individual operatives cost 60 EP."
  },
];

// =============================================================================
// ENEMY TRAITS
// =============================================================================

export interface EnemyTrait {
  id: string;
  name: string;
  description: string;
}

export const enemyTraits: EnemyTrait[] = [
  { id: "guerrilla-warfare", name: "Guerrilla Warfare", description: "This creature gains a +2 bonus to Initiative rolls." },
  {
    "id": "imperial",
    "name": "Imperial",
    "description": "While within 15ft of an operational allied Vehicle, this creature gains +1 to attack rolls. This bonus does not stack with proximity to additional Vehicles."
  },
  {
    "id": "vehicle",
    "name": "Vehicle",
    "description": "A piloted or remotely operated mechanical combat platform. Vehicles are immune to poison and effects that specifically affect organic bodies. They are susceptible to Jammed and effects that specifically target Vehicles, but do not count as Droids unless they also possess the Droid trait. Unless specified otherwise, statistics represent the entire operational platform including its crew, which cannot be targeted independently. Vehicles with directional abilities may change facing freely during their turns; their facing remains fixed outside their turns. Walkers can be knocked Prone."
  },
  {
    id: "droid",
    name: "Droid",
    description: "This creature is a droid, and thus is immune to poison and anything that affects flesh specifically.",
  },
  {
    id: "clone",
    name: "Clone",
    description: "This creature is a clone, and thus greatly prefers to fight alongside its brethren. Gain +2 to Wisdom saves while another Clone is within 10ft.",
  },
  {
    id: "commando",
    name: "Commando",
    description: "This creature is a special forces operative, and is typically found away from the front lines, doing high-value tasks like sabotage.",
  },
  {
    id: "boss",
    name: "Boss",
    description: "This creature is an extremely dangerous target, requiring very experienced and well-prepared teams to even think of fighting. It gains +4 to all saving throws. Attacks against it while Stunned have Advantage rather than automatically hitting.",
  },
  {
    id: "unrelenting",
    name: "Unrelenting",
    description: "After losing a turn to Stunned or Confused, the creature immediately recovers from both conditions and cannot be affected by either condition again until the end of its next turn.",
  },
  {
    id: "fast",
    name: "Fast",
    description: "This creature is extremely fast, and is able to act more frequently than others. It rolls initiative twice, and acts fully on both of its turns per round.",
  },
  {
    id: "commander",
    name: "Commander",
    description: "This creature commands and buffs others of its kind, increasing their combat effectiveness.",
  },
];

// =============================================================================
// GM GUIDE — optional guidance for running Blades & Blasters
// =============================================================================

export interface GMGuideChapter {
  id: string;
  title: string;
  /** Markdown body, including headings, tables, lists, and battlefield diagrams. */
  description: string;
}

export const gmGuide: GMGuideChapter[] = [
  {
    "id": "running-blades-and-blasters",
    "title": "Running Blades & Blasters",
    "description": "Blades & Blasters is a tactical roleplaying game in which preparation, positioning, equipment and the management of resources determine what a party can accomplish. The GM presents the galaxy, its inhabitants and the consequences of the party's decisions. The rules establish what the characters can do; the circumstances of the adventure determine which of those capabilities matter.\n\n## Balance Across an Operation\n\nCharacters possess different strengths and weaknesses. Some excel in short engagements, others remain effective over prolonged operations, and others specialize in overcoming obstacles without engaging in combat at all. These differences are intentional.\n\nA Marauder or Sorcerer may expend considerable resources to resolve an encounter rapidly, while a Jedi Knight may remain effective across successive engagements. A Shadow may circumvent an encounter entirely. A Powertech can configure their Companion Droid for combat, infiltration or technical support. A Sage that is played skillfully may achieve a higher peak than a less mechanically demanding character.\n\nConsider each character’s actual build as well as their Subclass. Equipment, chassis, skills and talents can substantially change the circumstances in which a character excels. Across an operation, aim to give everyone opportunities to shine. Specialists can excel in their preferred situations while relying on their allies in others.\n\n| Design principle | Application |\n|---|---|\n| Preparation matters | Give the party useful information before selecting equipment or committing resources. |\n| Position matters | Establish distances, cover, routes and objectives before resolving combat. |\n| Resources matter | Track expenditure and permit recovery according to the actual circumstances and rest rules. |\n| Specialization matters | Let distinct builds accomplish tasks in distinct ways. |\n| Consequences matter | Preserve the effects of losses, successes, delays and decisions beyond the immediate encounter. |\n\n## Establishing the Campaign\n\nBefore beginning a campaign, establish the era, region, affiliations and general nature of the party's activities. A campaign following a Republic special operations unit will present different restrictions, resources and opportunities from one following independent bounty hunters or fugitives from the Empire.\n\nDiscuss the following with the players before they create their characters:\n\n- The expected mixture of combat, exploration, intrigue and starship operations.\n- Whether the party will have access to military equipment, a patron, a starship or faction support.\n- Whether characters are expected to operate openly or conceal their identities and affiliations.\n- The approximate pace of operations and opportunities to recover and resupply.\n- The consequences of character death, equipment loss and failed objectives, and the group's limits concerning disturbing themes.\n\nIf a character's central feature will rarely be usable in the planned campaign, communicate that before character creation. A range of Classes and Subclasses can contribute to the same campaign.\n\n## Information and Fairness\n\nPlayers can make meaningful tactical and strategic decisions only when they understand their circumstances. Describe what their characters can reasonably perceive, including the presence of cover, visible threats, distances, restrictions on equipment and the urgency of an objective. Allow reconnaissance, contacts, skills and abilities to reveal additional information.\n\nWhen a plan is likely to have a foreseeable consequence, communicate it before resolving the decision. If firing on a facility would expose the party's presence, if resting would give a fleeing target time to escape, or if a combat droid would be refused admission to a diplomatic reception, the players should have an opportunity to account for that information.\n\nShare readily apparent environmental information freely; reserve checks for genuinely uncertain discoveries. A character does not need to roll Perception to notice a plainly visible blast door. A concealed access panel may require a check or an appropriate ability.\n\n## Danger, Retreat and Failure\n\nNot every threat in the galaxy is intended to be defeated by the party. A military installation may contain far more personnel than the party could reasonably overcome, and a capital ship may be beyond the capabilities of an unmodified freighter.\n\nCommunicate overwhelming danger through intelligence reports, visible enemy numbers, demonstrations of capability or warnings from allies. Provide opportunities to recognize the threat before an irreversible engagement. Where circumstances allow, retreat, surrender, deception, negotiation and evasion are legitimate solutions.\n\nIf the party retreats, consider whether enemies pursue, what equipment or objectives must be abandoned, and how the situation changes. Resolve an escape according to the available routes, the party’s efforts and the opposition’s response.\n\nA failed objective need not end a campaign. A lost prototype may become the subject of a pursuit; a compromised informant may need to be rescued; an unsuccessful defense may force the party to evacuate. Let failure have meaningful consequences without automatically stripping the players of all agency.\n\n## Preparing and Running a Session\n\nPrepare the objective, opposition, environment and likely developments. Review the characters' relevant abilities, particularly those that interact with the intended environment. Establish what the opposition knows and how it will respond if the situation changes. Prepare enough information to adjudicate an unexpected approach rather than preparing only a predetermined sequence of encounters.\n\nDuring play, distinguish what has actually occurred from what might occur. Apply the rules consistently, announce uncertain rulings, and note issues that need clarification after the session. If an ability performs differently from expectations, discuss possible adjustments after the session.\n\nAfter the session, record outstanding objectives, expended resources, relevant equipment damage, surviving opposition and consequences. Ask whether each player had meaningful decisions and whether any encounter was resolved too easily, too slowly or through an unexpected interaction. Use those observations to prepare the next operation."
  },
  {
    "id": "designing-operations",
    "title": "Designing Operations",
    "description": "An operation is a series of connected challenges undertaken by a party in pursuit of an objective. It may encompass a single session or several sessions and may involve combat, exploration, investigation, diplomacy, espionage or any combination thereof. Defeating enemies is often a means to an end rather than an end in itself. A party that obtains its objective without drawing a weapon may have executed a flawless operation.\n\n## Mission Archetypes\n\nThese archetypes describe objectives, not prescribed solutions. An operation may combine several archetypes, and its nature may change in response to the party's decisions or those of its opposition.\n\n### Assault\n\nOvercome a hostile force, seize a defended position or establish control over a location. Assault emphasizes combat effectiveness, preparation and the ability to overcome defenses. Reinforcements, fortified positions and collateral damage may complicate the operation. Examples include capturing a military outpost, breaking a blockade or liberating an occupied settlement. Capturing a command center or forcing a withdrawal may suffice without destroying every enemy.\n\n### Infiltration\n\nGain unauthorized access to a restricted location, organization or system. Stealth, deception and preparation are important; checkpoints, surveillance, patrols and equipment restrictions complicate access. Examples include establishing a cover identity in a syndicate or entering an intelligence facility undetected. Detection may result in increased suspicion or a change of approach rather than immediate failure.\n\n### Extraction\n\nRecover a person, object or piece of information and deliver it to safety. Mobility, protection and coordination are important, particularly when the target is injured or difficult to transport. Examples include rescuing a captured officer, recovering a damaged astromech or stealing a prototype starfighter. Reaching the target is only the beginning of the operation.\n\n### Sabotage\n\nDisable, destroy or compromise an opposing asset. Redundant systems, dispersed objectives, hazards and deadlines may complicate the task. Examples include disabling a shield generator, interrupting communications or rendering a production facility inoperable. Destruction, technical interference and deception may all accomplish the objective.\n\n### Defense\n\nProtect a location, individual or asset against hostile forces. Defense emphasizes survivability, battlefield control and sustained effectiveness. The party may need to hold several positions or endure successive waves of enemies. Examples include holding an evacuation site or protecting a damaged ship during repairs. Delay and survival may suffice without defeating the attacking force.\n\n### Pursuit\n\nLocate, intercept or capture a moving target. Tracking, mobility, information and movement control are particularly relevant. False trails, changing transportation and obstacles may complicate the pursuit. Examples include catching a fugitive, intercepting a courier or stopping a fighter from escaping. Killing a target that must be captured alive constitutes failure.\n\n### Investigation\n\nUncover information necessary to understand or resolve a situation. Observation, deduction, contacts and access to information are important. Unreliable witnesses, concealed evidence and competing investigators may complicate the inquiry. Examples include tracing a mysterious transmission or exposing a covert organization. Provide multiple avenues to essential information rather than requiring a single successful check.\n\n### Expedition\n\nTraverse dangerous or unfamiliar territory to reach an objective. Endurance, navigation, preparation and Supplies are important. Examples include crossing hostile terrain after a crash, exploring an abandoned station or locating an ancient temple. Isolation and opportunities to resupply may be as consequential as individual threats.\n\n### Diplomacy\n\nSecure cooperation, negotiate an agreement or influence an organization. Trust, competing interests, leverage and information determine what is possible. Examples include negotiating military assistance or resolving a dispute between settlements. Establish what the other parties want and what concessions they can offer; a single Persuasion check should not ordinarily resolve an entire negotiation.\n\n### Escort\n\nAccompany and protect an individual, group or asset throughout a journey. Route selection, anticipation of threats and sustained protection are important. Examples include escorting humanitarian cargo, protecting a senator or providing starfighter cover for a transport. The protected asset must reach its destination; the party's survival alone is insufficient.\n\n## Encounter Archetypes\n\nMission archetypes establish the broader objective. Encounter archetypes describe the immediate challenge. Not every encounter requires Initiative, and not every combat requires elimination of the opposition.\n\n| Encounter | Immediate objective | Example |\n|---|---|---|\n| Elimination | Defeat a hostile force. | Destroy a squad of battle droids. |\n| Breakthrough | Reach a location beyond enemy defenses. | Pass a fortified checkpoint. |\n| Holdout | Survive or maintain a position for a duration. | Hold a hangar until a transport arrives. |\n| Protection | Preserve an allied creature or object. | Prevent destruction of a generator. |\n| Interception | Prevent a target from reaching a destination. | Stop a courier before departure. |\n| Disruption | Interrupt an action or disable a system. | Prevent a transmission. |\n| Escape | Reach safety or disengage. | Retreat from an advancing army. |\n| Capture | Subdue a target without killing it. | Apprehend a fugitive. |\n| Evasion | Avoid detection or engagement. | Bypass a patrol. |\n| Access | Overcome a physical, technical or social barrier. | Open a sealed security door. |\n\nMultiple objectives may exist simultaneously. Establish when an objective is achieved, what happens if it is not achieved and whether fighting must continue afterward.\n\n## Constructing an Operation\n\n**Primary objective.** Establish what must be accomplished, leaving the means largely to the party. Distinguish essential objectives from optional opportunities.\n\n**Operational environment.** Establish the location, population, terrain, transportation, available support and equipment restrictions. Provide opportunities to learn foreseeable restrictions before committing to an approach.\n\n**Opposition.** Establish motivations, capabilities, available resources and knowledge. A patrol that fails to report may be investigated; a disabled communications array may prevent reinforcement requests. Opponents need not fight to the death.\n\n**Operational pressure.** Determine whether circumstances make indefinite preparation or resting undesirable. This may be a deadline, pursuit, environmental hazard, resource shortage or changing political situation. Not every operation requires time pressure.\n\n**Optional objectives.** Offer opportunities to acquire equipment, information, allies, safer routes or other benefits at some cost in time, risk or resources. Some objectives may involve moral or personal concerns rather than material rewards.\n\n**Resolution.** Establish the consequences of complete success, partial success and failure. Consider which outcomes carry forward into later adventures.\n\n## Operational Pressure and Escalation\n\nThe following are optional GM tools, not additional mandatory rules.\n\n### Alert Level\n\n| Stage | Typical response |\n|---|---|\n| Unaware | Normal activity and security procedures. |\n| Suspicious | Personnel investigate irregular activity. |\n| Searching | Patrols and checks increase. |\n| Alerted | Hostile activity is confirmed; defenders respond. |\n| Lockdown | Access and escape routes become restricted. |\n| Full Response | Available reinforcements or specialized forces deploy. |\n\nChange the Alert Level in response to actual evidence and communication. An isolated guard who cannot report an intruder does not automatically alert the entire installation. Concealing evidence or misdirecting an investigation may reduce the alert. The response should reflect the opposition's actual capabilities. Tie escalation to events in the fiction, including established deadlines.\n\n### Countdowns\n\nA Countdown represents progress toward a specific event: reinforcements arrive, a transmission completes, a vessel departs or a structure collapses. Measure it in rounds, minutes or hours as appropriate. Establish when it advances, what can delay it and what happens upon completion. Communicate urgency when characters would reasonably know of it.\n\n### Attrition\n\nTrack existing resources, including HP, Hit Dice, Supplies, class resources, consumable equipment and damaged assets. Consider the availability of resting locations and resupply. The existing resources are generally sufficient to represent attrition.\n\n### Trust and Suspicion\n\nAn NPC or faction's willingness to cooperate may change through reliable conduct, assistance, credible information, exposed deception or broken agreements. Trust need not be numerical. Record significant developments and how they affect what the NPC or faction is willing to do.\n\n## Multiple Approaches and Changing Objectives\n\nPrepare an environment and its inhabitants rather than a mandatory sequence of encounters. A party tasked with disabling a communications installation might assault it, infiltrate it, deceive its personnel, interfere with its systems or attack it from space. Each approach has different requirements and consequences. An unexpected solution that bypasses a prepared encounter can be a satisfying outcome in its own right.\n\nAn operation to steal an experimental fighter might begin as an Investigation, continue as Infiltration and Sabotage, then become Extraction. If the party is discovered, Infiltration may become Assault. If the fighter launches before the party reaches it, Extraction may become Pursuit. These developments should arise from the actual situation rather than being mandatory stages.\n\n## Designing for Different Characters\n\nA combat-focused Powertech may excel in open combat but struggle to bring an armed Heavy Chassis into a secure facility. A Powertech with a Light or Medium Chassis and suitable skill and Gadget selections may instead specialize in reconnaissance, infiltration or hacking. A Shadow may circumvent a patrol, a Marauder may overwhelm an enemy during a short engagement, and a Jedi Knight may remain effective during a prolonged operation. Allow these strengths and limitations to matter without making a specific Subclass essential to success.\n\nAvoid repeatedly denying access to defining character abilities. Give characters not directly involved in specialized activities parallel responsibilities: managing a cover identity, observing security, protecting an extraction route or coordinating transport. The entire party need not occupy the same room to contribute, but prolonged solo scenes should not routinely leave the other players waiting.\n\n## Example Operations\n\n### Silence the Array\n\n*Sabotage, Infiltration, Assault.* An Imperial installation has intercepted intelligence concerning an upcoming Rebel operation.\n\n**Objective:** Prevent transmission. **Pressure:** A scheduled transmission occurs in two hours; a confirmed intrusion may prompt an early transmission. **Optional objectives:** Recover intercepted messages, rescue a detained informant, destroy a backup transmitter. **Complications:** Redundant power, a separate backup transmitter and a returning patrol. **Approaches:** Assault, infiltration, technical sabotage, deception or starship attack. **Resolution:** Complete success prevents transmission and permits safe extraction; partial success allows some intelligence to reach command; failure compromises the upcoming Rebel operation.\n\n### The Last Transport\n\n*Defense, Extraction, Escort.* A settlement is being evacuated ahead of an approaching Separatist army.\n\n**Objective:** Ensure remaining civilians reach safety. **Pressure:** Enemy forces are advancing; the transport cannot remain indefinitely. **Optional objectives:** Recover medical supplies, locate isolated civilians, secure a second transport. **Complications:** A damaged loading mechanism, separated civilians and threatened approaches. **Approaches:** Defensive positions, delaying actions, repairs or an alternate evacuation route. **Resolution:** Complete success evacuates everyone; partial success leaves some civilians or assets behind; failure prevents the transport's departure or delivery of its passengers to safety.\n\n### A Place at the Table\n\n*Diplomacy, Investigation, Infiltration.* A neutral government is considering granting military access to a hostile faction.\n\n**Objective:** Prevent the agreement. **Pressure:** Ratification occurs at an upcoming assembly. **Optional objectives:** Secure logistical support, expose corruption, identify covert representatives. **Complications:** Conflicting interests, influential rivals and restricted military equipment. **Approaches:** Negotiate, uncover evidence, offer incentives or expose interference. **Resolution:** Complete success defeats the agreement; partial success delays or limits access; failure permits a hostile military presence.\n\n### Beneath the Ashes\n\n*Expedition, Investigation, Pursuit.* A rival expedition seeks a Force-related relic in ruins on a volcanic world.\n\n**Objective:** Recover the relic before the rival expedition escapes. **Pressure:** Supplies, environmental deterioration and rival progress. **Optional objectives:** Recover historical records, rescue stranded explorers, establish a safe route. **Complications:** Obstructed routes, unreliable communications and unknown mechanisms. **Approaches:** Advance rapidly, establish a sustainable route, discover alternate entrances, negotiate or intercept the rival expedition. **Resolution:** Complete success recovers the relic safely; partial success recovers other information or assets; failure allows the rival expedition to escape, creating a possible recovery operation.\n\n## Concluding an Operation\n\nRecord the outcome of each objective, surviving allies and opposition, resources and equipment lost, information discovered and changes in reputation. A costly victory may leave the party vulnerable. A failed operation may establish a new threat. A successful operation may create opportunities that would otherwise have been inaccessible.\n\n## Operation Preparation Template\n\n| Element | GM notes |\n|---|---|\n| Mission and primary objective | What must be achieved? |\n| Environment and access | Where, with what restrictions and routes? |\n| Opposition | Who is present, what do they want and what can they do? |\n| Pressure | What changes, when, and why? |\n| Optional objectives | Benefits and trade-offs? |\n| Possible approaches | What information makes alternatives viable? |\n| Encounter objectives | What ends each encounter? |\n| Retreat and recovery | Where can the party withdraw, rest or resupply? |\n| Resolution | Success, partial success, failure and consequences? |"
  },
  {
    "id": "building-encounters",
    "title": "Building Encounters",
    "description": "An encounter's difficulty is determined by more than the number and strength of the enemies present. The battlefield, objectives, starting positions, enemy coordination, remaining party resources and available equipment all influence the outcome. A group of battle droids advancing across open ground presents a different challenge from the same group defending a narrow passage under the direction of a Tactical Droid.\n\n## Establishing Difficulty\n\nChoose an objective and the consequences of failing it before choosing enemies. Determine whether the encounter is intended to consume limited resources, present a significant threat, or communicate that the party should avoid an engagement.\n\n### Encounter Points (EP)\n\nA Standard encounter budget equals the sum of the individual EP contributions of all player characters. For each character of level L, calculate **5 × L + 0.25 × max(0, L − 5) × (L − 18)**. The contribution is 5 × L at levels 1–5 and at level 18, and is reduced at intermediate levels. Use the following table or the Encounter Calculator.\n\n| Character level | EP contribution | Character level | EP contribution |\n|---:|---:|---:|---:|\n| 1 | 5 | 10 | 40 |\n| 2 | 10 | 11 | 44.5 |\n| 3 | 15 | 12 | 49.5 |\n| 4 | 20 | 13 | 55 |\n| 5 | 25 | 14 | 61 |\n| 6 | 27 | 15 | 67.5 |\n| 7 | 29.5 | 16 | 74.5 |\n| 8 | 32.5 | 17 | 82 |\n| 9 | 36 | 18 | 90 |\n\nSum the individual contributions, including fractions, for mixed-level parties. Multiply that unrounded sum by the intended difficulty percentage, then round down to a whole point. Do not round individual contributions or the Standard subtotal before applying the difficulty percentage. For example, five level 5 characters have a Standard budget of 125 EP. Four characters of levels 5, 8, 12 and 16 contribute 25, 32.5, 49.5 and 74.5 EP respectively, for an unrounded total of 181.5 EP. Their Standard budget is 181 EP; their Severe budget is 272 EP.\n\n| Intended difficulty | Budget | Design goal |\n|---|---:|---|\n| Easy | 50% | Demonstrate competence or gain an advantage with limited expenditure. |\n| Moderate | 75% | Requires meaningful decisions and some expenditure or risk. |\n| Standard | 100% | A substantial encounter for a reasonably prepared party. |\n| Hard | 125% | Requires coordination, preparation or substantial resources. |\n| Severe | 150% | Significant risk of failure or incapacitation. |\n| Overwhelming | 200%+ | Direct victory may be unreasonable; avoidance or a different objective may be appropriate. |\n\nBuild the encounter by adding the EP costs of its enemies. You do not need to spend the entire budget, and enemy numbers do not modify their costs. Count separately deployed troops and external reinforcements, but do not count reinforcements already included in an enemy’s EP cost. EP costs are provisional guidelines, not guaranteed difficulty ratings. EP are not used to award experience or determine treasure.\n\nUse the Encounter Calculator to assemble your roster. You may reserve part of the budget for reinforcements, including those the party can prevent from arriving.\n\nConsider terrain, initiative, action economy, enemy coordination and the party’s condition when setting the budget. Large formations of inexpensive enemies can be particularly dangerous because of the number of attacks they make. At higher budgets, consider mixing infantry with specialists, commanders, elite troops and Vehicles.\n\n## Evaluating the Party\n\nNote the party's size, level, AC, HP, relevant equipment and resources. Consider the number of attacks and other consequential activities the party can perform each round. Include companions, allies and class abilities that generate additional attacks. Consider whether ranged characters can engage immediately, whether melee characters can reach the opposition and whether specialists can use the abilities on which their builds depend.\n\nStandard encounters assume a reasonably prepared party. Three consecutive Standard encounters without opportunities for recovery constitute a dangerous operation. Four consecutive Standard encounters constitute a potentially lethal operation, with a substantial risk of character death. Consider the party's remaining HP, resources, equipment and individual character levels when determining subsequent encounter budgets.\n\nA party without its normal equipment or with injured allies may require a substantially different approach. In mixed-level parties, lower-level characters may be especially vulnerable even when the total budget is appropriate. These operational benchmarks are guidance, not guaranteed outcomes or a required number of encounters.\n\n## Selecting Enemies\n\nUse enemy roles as a means of creating tactical problems. These roles are descriptive and grant no additional abilities.\n\n| Role | Battlefield purpose | Examples |\n|---|---|---|\n| Line infantry | Occupy positions and provide ordinary firepower. | B1 Battle Droid; Clone Trooper; Stormtrooper |\n| Assault unit | Advance and threaten clustered or entrenched targets. | B2 Super Battle Droid; Rebel Grenadier; Heavy Stormtrooper |\n| Commander | Improve or direct subordinate units. | T-1 Tactical Droid; Clone Sergeant; Stormtrooper Sergeant; Rebel Cell Commander |\n| Defender | Shield allies or obstruct access. | Clone Shieldbearer; MagnaGuard |\n| Suppressor | Limit movement or pressure exposed targets. | Clone Heavy Gunner; Rebel Heavy Gunner |\n| Marksman | Threaten exposed or isolated targets from range. | Clone Sharpshooter; Rebel Marksman |\n| Specialist | Introduce a particular defensive or offensive problem. | Clone Combat Engineer; Droideka; Purge Trooper; Rebel Saboteur; Rebel Rocketeer |\n| Reconnaissance | Scout positions and identify targets for allies. | Imperial Probe Droid; Rebel Pathfinder |\n| Ambusher | Strike from concealment and reposition. | BX Commando Droid; Rebel Ambusher |\n| Support | Sustain allies or provide specialized assistance. | Rebel Field Medic |\n| Armored support | Break fortified positions and support infantry advances. | AT-ST; TX-225 Occupier; AT-DT |\n| Elite | Challenge the party through individual strength. | MagnaGuard; ARC Trooper; Death Trooper |\n| Coordinated boss squad | Challenge the party through complementary equipment, independent turns and team coordination. | Clone Commando squad; Rebel SpecForce squad |\n\nStart with a coherent enemy group. Add specialized enemies whose abilities complement the objective. A small number of complementary roles often creates more interesting decisions than numerous unrelated enemies.\n\n## Action Economy and Synergy\n\nCount expected hostile turns as well as enemies. Fast creatures have two full turns per round, while certain commanders generate additional subordinate attacks outside those subordinates' turns. A T-1 Tactical Droid can order up to three allied droids to fire without preventing their normal attacks, and its destruction Stuns its networked droids for one turn. A Clone Sergeant can enhance its squad, but clones remain capable of independent action.\n\nThe effect of such support depends on what is nearby and still alive. A commander with no subordinates is not the same threat as a commander protected behind a firing line. Conversely, a Shieldbearer granting Shields to several allies may significantly increase the time necessary to defeat a group.\n\n## A Practical Threat Estimate\n\nFor a first approximation, estimate the likely damage dealt by each side in an ordinary round. A creature making one attack with a 50% hit chance and 8 average damage produces about 4 expected damage before critical hits, cover and other modifiers. Four such creatures produce roughly 16 expected damage if all can attack. If they concentrate that damage on one character, the risk is quite different from distributing it across the party.\n\nAlso estimate the first round in which the party can eliminate an enemy, the number of rounds needed to achieve the objective, and whether a single enemy ability could deny multiple characters their turns. Check the effect of favorable or unfavorable initiative. This is a diagnostic, not a formula for encounter difficulty. It omits control, movement, healing, mitigation and resource expenditure unless those are accounted for separately.\n\n### Worked example: droid patrol\n\nFour B1 Battle Droids have 32 total HP, AC 12 each, and a single rifle attack at +3 dealing 1d8+1. Against AC 15, a normal d20 roll of 12 or higher hits, giving a 45% hit chance before other modifiers. The four attacks deal about 9.9 expected damage before the additional damage from critical hits, assuming every droid has a valid target. As droids are destroyed, this output falls.\n\nAdding a T-1 Tactical Droid brings the group to 52 total HP and introduces an additional turn, improved tactics and possible extra attacks. The commander's destruction may incapacitate the surviving networked droids for a turn. The encounter is now as much about access to a priority target as it is about raw damage.\n\n## Example Encounter Packages\n\nThe following legacy examples predate Encounter Points and are not calibrated to the new budgets. They are starting compositions for a party of four, assuming ordinary level-appropriate equipment and meaningful access to the battlefield. They are **illustrative design benchmarks, not validated difficulty ratings**. Adjust according to the party, resources and terrain. The upper-level packages are especially provisional; the current bestiary does not provide calibrated enemies for every level band. For large forces, consider distinct positions, allied forces or staged responses.\n\n| Party level | Lighter starting package | Baseline to evaluate | Escalated package | Overwhelming situation to signal |\n|---|---|---|---|---|\n| 1 | 2 B1s | 3–4 B1s | 4 B1s and 1 B2 | Entrenched platoon with a Tactical Droid and heavy support |\n| 5 | 4 B1s | 6 B1s and 1 B2 | T-1, 6 B1s and 2 Droidekas | Whole fortress garrison responding simultaneously |\n| 9 | 2 Clone Troopers and 1 Heavy Gunner | Clone Sergeant, 3 Troopers and 1 Shieldbearer | Sergeant, 4 Troopers, Shieldbearer, Heavy Gunner and Sharpshooter | Multiple coordinated squads with no safe approach |\n| 13 | 1 ARC Trooper and 2 Clone Troopers | 2 ARC Troopers, Sergeant and 3 Troopers | 3 complementary ARC Troopers, Sergeant and 2 specialist clones | A large combined-arms force with continuous reinforcements |\n| 17 | 1 MagnaGuard and 1 BX Commando Droid | ST-X, 2 MagnaGuards and 4 B1s | ST-X, 2 MagnaGuards, 2 Droidekas and 2 BX Commando Droids in coordinated groups | Fleet-supported army defending a strategic objective |\n\nA level label is an invitation to evaluate a package, not a guarantee of its difficulty. For upper-level groups, test against actual player sheets; the same package may be trivial for one party and dangerous for another. The overwhelming examples describe the situation and opposing capacity, not a prescribed statblock encounter.\n\nThe level 5 droid examples draw on the routes and generator-room encounter in The Fall, which is written for three to four level 5 characters. The adventure's final command-room battle also includes NPC allies and explicit restrictions on a boss's abilities. Account for those details when adapting the battle to another situation.\n\n## Adjusting an Encounter\n\nAdjust before the encounter by changing enemy composition, access to cover, starting distance, visibility, reinforcement timing or the objective. Removing a commander or a control specialist may change the encounter more than removing two ordinary infantry. Reducing travel distance may substantially improve melee participation. Giving the party advance knowledge may turn a difficult encounter into a manageable one without changing any statblocks.\n\nDuring an encounter, allow the established situation to develop. A patrol that is genuinely nearby may respond; enemies may withdraw or surrender; reinforcements may be prevented by the party. Let successful tactics and effective builds deliver their benefits. If the fight proves easier than expected, use that experience when planning future encounters.\n\n## Checking Results\n\nAfter an encounter, consider rounds spent, resources expended, incapacitations, objective success, and whether the party had meaningful alternatives. Record unusual interactions and distinguish a favorable set of rolls from a persistent balance concern. A specialist performing exceptionally well in a favorable encounter does not by itself justify changing the class."
  },
  {
    "id": "designing-battlefields",
    "title": "Designing Battlefields",
    "description": "The battlefield is an active part of combat. Cover, line of sight, elevation, terrain, Exposure and environmental destruction affect how characters approach an encounter. Use the Combat Rules to resolve these mechanics; this page describes how to create environments in which they matter.\n\n## Scale and Starting Positions\n\nEstablish the size of the battlefield, meaningful distances and the characters' initial locations. Vary the starting distances between encounters. A cramped corridor, hangar, open valley and rooftop provide different opportunities to long-range specialists, melee combatants and area attackers.\n\nIf characters have an opportunity to scout, ambush or choose their approach, let that affect their starting positions. An approaching party need not always begin in a single cluster. A prepared enemy may occupy cover or have a clear sightline, while an unaware patrol may be caught in an unfavorable position.\n\nConsider how many turns a melee character needs to reach an opponent, how far a ranged character can attack, and which enemies can reach the objective before the party. Treat map boundaries as the limits of the displayed area unless there is an established barrier.\n\n## Cover and Lines of Sight\n\nProvide several useful positions rather than a single optimal location. Place cover so that its value depends on the direction of attack. Consider whether enemies can approach from another angle, whether a character can leave cover safely, and whether allies can support one another from different positions.\n\nDistinguish cover that can be destroyed from permanent features such as thick structural walls. Describe material, dimensions and the current condition of relevant objects. When an ability destroys cover, update the battlefield immediately. A barricade destroyed early in a battle may open a route or expose an entire position to fire.\n\nApply the cover, Exposure and environmental-destruction rules as appropriate. Clarify the amount of cover and relevant line of sight before a character commits to an attack or movement.\n\n## Environmental Destruction — Three Conditions\n\nFor relevant destructible objects or sections of terrain, the structural damage threshold and current condition are all you need to track. Ordinary terrain has no individual HP pool.\n\n| Structural strength | Damage threshold | Examples |\n|---|---:|---|\n| Fragile | 5 | Windows, furniture |\n| Light | 10 | Wooden doors, crates |\n| Standard | 20 | Barricades, metal doors |\n| Reinforced | 30 | Durasteel walls, reinforced bulkheads |\n| Fortified | 50 | Bunker walls, blast doors |\n\n| Condition | Effect |\n|---|---|\n| Healthy | Normal Cover and structural functionality. |\n| Damaged | Reduced Cover or compromised functionality, as appropriate to the object's actual condition. |\n| Destroyed | No meaningful Cover or structural functionality. |\n\n### Resolving Structural Damage\n\nCompare the damage from each attack or damaging effect to the object's threshold after applying any relevant environmental damage modifiers.\n\n| Damage | Structural effect |\n|---|---|\n| Below the threshold | No change. |\n| At least the threshold, but less than twice it | Advance one condition. |\n| At least twice the threshold | Advance two conditions. |\n\nStop at Destroyed. Damage does not accumulate between attacks or effects. For example, a Healthy barricade with a threshold of 20 becomes Damaged from a single 20-damage hit or Destroyed from a single 40-damage hit. A hit dealing less than 20 damage has no structural effect.\n\n### Explosives and Other Abilities\n\nExplosions from grenades, rockets and artillery damage destructible Cover in their area. Explosives deal double damage to physical Cover for the threshold comparison, unless the ability already includes that multiplier. Other environmental damage modifiers apply normally. Effects limited to particular targets, such as the secondary damage from Blast or Explosive Bolts, affect objects only if another feature allows it.\n\nAbilities that explicitly change or destroy terrain override these rules. Apply the TX-225 Occupier's Crush Obstacle and the AT-DT's Siege Artillery as written. Equipment and weapon properties that modify environmental damage apply before the threshold comparison.\n\n### Changing the Battlefield\n\nReassess Cover and line of sight whenever terrain changes. Damaged terrain may offer less protection or impaired functionality; destroyed terrain may leave rubble or hazards. Track only relevant obstacles or sections of terrain, not entire buildings. Some structures may be indestructible.\n\nCreatures, military Vehicles and speeders use their own HP and AC, not structural conditions. Shields and other abilities with their own explicit rules continue to use those rules.\n\n## Routes, Elevation and Terrain\n\nA battlefield should generally provide multiple meaningful ways to approach the objective, when the location plausibly allows it. A main entrance may be direct but exposed; a service corridor may be safer but longer; an elevated walkway may provide a clear sightline but be difficult to reach.\n\nEstablish the locations of stairs, ladders, ramps, drops, difficult terrain and hazards. Indicate elevation changes and explain how characters may traverse them. A gap or ledge becomes a tactical feature when characters can plan around it, not when it is revealed only after someone attempts to move.\n\nA chokepoint is useful when holding or bypassing it matters. A long narrow corridor may favor defenders, while a wide open courtyard may favor maneuvering and ranged fire. Vary these conditions over an operation.\n\n## Interactive Features and Objectives\n\nInclude interactive features when they follow naturally from the environment: control terminals, blast doors, lifts, cranes, power conduits, movable cargo or emergency systems. Establish the actions or checks required, whether the effect is immediate and what the feature can accomplish. Follow any existing equipment or ability rules that apply.\n\nTactical features are especially useful when they create interesting choices. A blast door may cut off reinforcements but also close the party's escape route. A lift may provide access to an elevated position at the cost of time. An alternative route may allow a character to reach a vulnerable objective without confronting its defenders directly.\n\n## Example Battlefields\n\nThese examples illustrate how layout, routes and objectives can create different tactical challenges. Adapt their dimensions to your encounter.\n\n### Hangar assault\n\nA 60ft by 40ft hangar contains cargo, a raised walkway and a control terminal. The party enters from the west and must secure the terminal or the exit on the east. Cover provides several approach routes while the central floor allows longer-range fire. A marksman can use the walkway; a mobile character can take a shorter exposed route; a technical specialist can contest the terminal.\n\n\n### Corridor breakthrough\n\nA 40ft by 25ft section of a vessel contains a central bulkhead with a door and a service route to the south. The defenders hold the direct route. The party may attack through the doorway or use the service access if it is available. Short ranges make maneuvering and forced movement especially relevant. Decide beforehand whether the service access is open, locked or traversable.\n\n\n### Open interception\n\nAn 80ft by 50ft exterior site includes scattered rock cover and a fleeing target heading toward an east-side landing zone. The party enters from the west. Define the target's route, speed and departure deadline before combat. The encounter tests interception rather than elimination; support characters may assist by controlling routes or securing transport.\n\n## Presenting and Updating the Battlefield\n\nBefore Initiative, show or describe visible terrain, cover, approximate distances, access points and the objective. Hidden creatures and concealed features remain hidden according to the rules and circumstances. During combat, mark Damaged and Destroyed terrain, changed routes, occupied positions and new hazards. If using theater of the mind, maintain enough shared positional information to resolve range, cover, Exposure and area attacks consistently; sketch a map when relative positions become disputed.\n\n## Battlefield Preparation Checklist\n\n- Where are the objective, initial positions and exits?\n- Which sightlines and routes are open, blocked or conditional?\n- What cover is available, from which directions, and can it be destroyed?\n- Which elevations, hazards and terrain affect movement?\n- Can different characters reach or influence the objective through different means?\n- What changes if the opposition is alerted, a device is disabled or a route is destroyed?"
  },
  {
    "id": "running-enemies",
    "title": "Running Enemies",
    "description": "Enemies are inhabitants of the galaxy with their own objectives, knowledge and capabilities. The GM should use their tactics and doctrine notes as a guide to their behavior rather than treating every enemy as an interchangeable source of damage.\n\n## Objectives and Information\n\nBefore combat, determine what the enemy wants. A patrol may seek to identify an intruder or summon assistance; a guard may seek to protect a terminal; a bounty hunter may need to capture a target alive. These objectives determine when the enemy attacks, withdraws, negotiates or changes its position.\n\nEnemies act on information available to them. A trained soldier may recognize a heavily armed droid as a threat, but does not automatically know its exact HP, Gadget inventory or the abilities of its controller. An opponent that witnesses a Jedi reflect blaster fire may adapt. An opponent that has not seen that ability may behave differently.\n\nDistinguish information available to individuals from information available to a coordinated group. Enemies may share observations through orders, commlinks or other means. Disabling those means of communication can be a meaningful tactical achievement.\n\n## Doctrine and Typical Behavior\n\n| Enemy | Typical behavior |\n|---|---|\n| B1 Battle Droid | Forms firing lines and concentrates fire; rarely seeks cover without orders. |\n| B2 Super Battle Droid | Advances directly and uses its wrist rocket against clustered targets. |\n| T-1 Tactical Droid | Stays protected, directs subordinate attacks and identifies weaknesses. |\n| Clone Trooper | Uses cover, coordinates with allies and uses grenades to displace targets. |\n| Clone Sergeant | Supports and coordinates the squad rather than acting solely as an attacker. |\n| Clone Heavy Gunner | Uses sustained fire and suppression to limit enemy movement. |\n| Clone Sharpshooter | Favors distant, concealed positions; targets valuable opponents and relocates when discovered. |\n| Clone Shieldbearer | Protects allies and grants Shields; becomes less effective when its shield is destroyed. |\n| Imperial infantry | Advance with allied Vehicles, concentrate fire, and use heavy weapons or close-quarters attacks to displace enemies. |\n| Imperial Vehicles | Provide specialized firepower, armor, reconnaissance support or artillery; exploit their distinct capabilities and limitations. |\n| Death Trooper | Telegraphs a powerful Charged Shot and forces opponents to disrupt Concentration or seek protection. |\n| Purge Trooper | Closes into reach to punish activated abilities and Gadgets. |\n| Clone Commando | Operates in coordinated four-member special operations squads with complementary loadouts. |\n| Rebel specialists | Coordinate opening attacks, commit limited ordnance, then withdraw. Prepared demolition charges and Surprise can greatly increase danger. |\n| Rebel SpecForce | Four complementary specialists; disruption of a charged sniper shot or removal of one operative reduces the squad’s effectiveness. |\n| Independent bounty hunter | Pursues the contract while weighing risk, payment and survival. |\n| Wildlife | Responds according to hunger, fear, territoriality or other behavior appropriate to the creature. |\n\nRead the statblock's actual tactics and actions. The table is a summary for the listed examples, not a substitute for their rules or a universal behavior assigned to a faction.\n\n## Selecting Actions and Targets\n\nSelect actions that advance the enemy's objective. A defender may prioritize a character approaching the protected asset. A commander may spend its turn directing others instead of firing its own weapon. A marksman may target a visible officer or threatening support character. An opponent that cannot damage a heavily protected target efficiently may reposition or change targets.\n\nUse competent tactics when the enemy's training and knowledge justify them. Let enemy tactics reflect their training, information and ability to communicate. Intelligent enemies may also make mistakes, disagree, hesitate or choose self-preservation.\n\nA companion that occupies a battlefield position and poses a credible threat may be attacked or obstructed according to the same circumstances as other combatants. Its priority as a target depends on the threat it poses and what the enemies know.\n\n## Reinforcements and Communication\n\nDetermine the location and response time of nearby forces before the encounter when practical. A guard must be able to raise an alarm before distant reinforcements know what has happened. A damaged comms array, concealed intrusion or false report may affect the response.\n\nIf reinforcements are likely, give perceptible indications when appropriate: an alarm, an intercepted order, approaching engines or the arrival of a scout. Use the established force and travel time rather than adding enemies indefinitely until the party is overwhelmed.\n\nIf the party prevents an alarm or blocks an approach, honor that achievement.\n\n## Morale, Withdrawal and Surrender\n\nThere is no need for a mandatory morale roll. Instead, establish circumstances under which an enemy would reconsider fighting. Organic soldiers may withdraw when a commander is lost, when escape remains possible and the objective is no longer achievable, or when continuing would serve no purpose. Droids may behave differently according to their programming and command structure.\n\nAn enemy's willingness to surrender depends on its objective, training, orders, expected treatment and circumstances. A fanatic may fight to the death; a mercenary may abandon a losing contract; a patrol may retreat to report the intrusion.\n\nOffer surrender or negotiation when it follows naturally from the situation. If the party accepts, determine how prisoners, weapons, information and transport are handled. Taking a prisoner may achieve an objective while introducing a new logistical problem.\n\nAn encounter can end once meaningful opposition ceases, even if hostile creatures remain alive. If the party has secured its objective and the remaining enemies withdraw, there is no need to resolve unnecessary combat rounds.\n\n## Managing Multiple Enemies\n\nGroup identical statblocks in your notes, record individual HP and conditions where necessary, and keep track of commander ranges and limited-use abilities. Mark expended grenades, destroyed shields and other changes that affect future decisions. Plan a broad intent for the opposition each round, then adapt individual turns to the actual situation. Follow normal Initiative and turn rules; administrative grouping should not grant additional actions or alter timing.\n\nIf an interaction is unclear, make a consistent ruling for the encounter and revisit it afterward. Use the enemies’ established capabilities when responding to successful player tactics."
  },
  {
    "id": "rewards-and-economy",
    "title": "Rewards & Economy",
    "description": "Credits allow characters to acquire better equipment, purchase consumables, maintain assets and eventually operate their own starships. The rate at which the party acquires wealth influences which capabilities become available and when. The economy is another avenue of campaign progression.\n\n## Equipment Prices as Benchmarks\n\nThe listed prices provide a useful indication of the scale of different investments. These examples are drawn from the equipment and ship tables; consult those tables for the full costs and effects.\n\n| Equipment | Credits |\n|---|---:|\n| Bacta Patch | 250 |\n| Thermal Detonator | 1,250 |\n| Mechanic's Kit | 2,500 |\n| Blaster Pistol | 3,500 |\n| Blaster Rifle | 6,000 |\n| Lightsaber | 9,000 |\n| Heavy Beskar Armor | 18,000 |\n| Fighter Bay module | 20,000 |\n| Fighter | 125,000 |\n| Light Freighter | 350,000 |\n| Corvette | 600,000 |\n| Heavy Freighter | 900,000 |\n| Frigate | 1,500,000 |\n\nA few thousand credits can substantially improve a character's personal equipment. The same amount is a small contribution toward purchasing a starship. When awarding a large sum, consider both individual purchases and what the party might acquire by pooling its credits.\n\n## Starting Equipment and Wealth\n\nCharacters start with **1,500 credits each**, in addition to their ordinary starting equipment. A four-character party therefore begins with 6,000 credits in total if it pools all of its starting funds. This is the standard starting amount, not an optional wealth benchmark.\n\nDetermine starting assets according to the campaign. A military unit may receive standard-issue weapons and armor; a Jedi may begin with a Lightsaber; an independent group may own, borrow or lease a transport. Begin by granting the equipment appropriate to character creation and the campaign premise, rather than requiring characters to spend their entire budget acquiring the means to use their class features.\n\nThe following **optional campaign starting benchmarks** are proposed guidance, not mandatory character creation rules or tested wealth-by-level requirements. For campaigns beginning above level 1, the amounts below are suggested supplemental individual budgets beyond the standard 1,500 credits and ordinary starting equipment; they are not recurring awards at each level. Select the band appropriate to the campaign and specify which assets are already owned.\n\n| Starting campaign | Individual additional budget | Typical party asset |\n|---|---:|---|\n| Level 1, inexperienced | None by default (1,500 starting credits each) | Passage or access to a borrowed vehicle |\n| Level 5, established | 4,000–10,000 | A borrowed, issued or jointly owned transport |\n| Level 9, veteran | 10,000–20,000 | A customized transport, possibly fighter access |\n| Level 13, senior | 20,000–40,000 | A well-equipped ship or access to multiple fighters |\n| Level 17, elite | 40,000–80,000 | Significant faction support or established fleet assets |\n\nAn asset is not necessarily owned. A Republic officer may command a vessel but cannot sell it; a fugitive may use a borrowed ship but must eventually return it. These distinctions allow high-value assets to appear in an adventure without giving the party their full purchase price in freely spendable wealth.\n\n## Mission Compensation\n\nDetermine payment by considering the employer's resources, the value of the objective, the danger, required expertise and expected expenses. A minor delivery and an operation of strategic military importance should not necessarily provide comparable rewards.\n\nThe following suggested ranges are illustrative starting points for **total party payment per completed operation**, before expenses and division among characters. They are not established setting-wide rates or level-based entitlements. Adjust for campaign length and desired progression.\n\n| Job | Suggested party payment |\n|---|---:|\n| Local delivery, minor investigation or routine assistance | 2,000–6,000 |\n| Ordinary bounty, guarded cargo delivery or recovery job | 6,000–15,000 |\n| Dangerous extraction, specialist sabotage or valuable bounty | 15,000–40,000 |\n| Extended expedition or major military contract | 40,000–100,000 |\n| Exceptional strategic operation | 100,000+ or a major asset/faction reward |\n\nAt the standard starting wealth, a 2,000–6,000-credit minor job provides 500–1,500 credits per character in a four-character party before expenses. Even a modest reward can therefore be significant early in a campaign. A 20,000-credit payment shared among four characters provides 5,000 credits each before expenses. That can buy several useful consumables or finance a substantial share of an armor upgrade. If pooled, it could instead purchase a Fighter Bay, but not cover its 4,000-credit installation charge or purchase the fighter itself. Make clear whether the payment is individual or collective.\n\nNot every operation requires a financial reward. A faction may provide repairs, intelligence, transport, military equipment or access to a specialist. Characters pursuing personal objectives may receive no contract payment at all. If a campaign is primarily noncommercial, establish how equipment progression remains possible through patronage, salvage or other appropriate sources.\n\n## Progression by Asset Milestone\n\nChoose how quickly the party should be able to acquire the assets central to the campaign. Work backward from the prices and the expected number of operations rather than awarding credits solely according to character level.\n\nFor example, an existing carrier needs one Fighter Bay per carried fighter. A Fighter costs 125,000 credits and its bay costs 20,000, with a 4,000-credit installation cost under the module rules. Four fighters and four new bays therefore represent 596,000 credits before fighter modifications or other carrier upgrades. This assumes the carrier is already owned and has sufficient Module Slots. At 30,000 credits of net party savings per operation, this represents about twenty operations if everything is saved. Granting two issued fighters or an already-equipped carrier can shorten that progression substantially without changing the listed prices.\n\n| Desired campaign milestone | Consider providing |\n|---|---|\n| Personal equipment upgrades | Moderate credit rewards, accessible markets and meaningful choices |\n| Independent travel | A transport as a reward, loan or starting asset |\n| First fighter | A significant payment, salvage opportunity or faction allocation |\n| Full player squadron | Several asset milestones, carrier access and a means to service the craft |\n| Major ship customization | Access to shipyards, downtime and high-value contracts |\n\n## Salvage and Sale\n\nEquipment that survives an encounter may be recovered if the party has the time, access and carrying capacity to do so. Determine its condition, whether it is identifiable or restricted, and whether a buyer exists. The condition of recovered equipment determines whether it can be used or needs repair.\n\nAn entire military vessel is not freely convertible into credits. Recovering, transporting, repairing, registering and selling it may be an operation in itself. The same principle applies to large quantities of captured military equipment.\n\nA consistent approach to resale gives players a reason to recover valuable equipment. If using a simple resale convention, agree on it in advance. As optional bookkeeping guidance, a legitimate buyer might offer about half the listed price for ordinary, intact used equipment; damaged, restricted or highly sought-after items may command very different prices. This is a suggested convention, not an existing universal sale rule.\n\n## Maintenance, Loss and Downtime\n\nFollow the equipment and ship rules for consumables, damage, repairs and installation. Ship modules take one week of downtime to install or replace and cost 20% of the incoming module's purchase price to install. Normal downtime restores ship HP only in port or with Repair Systems, and permanent Systems Critical repairs are normally performed in port, with the stated Repair Systems exception.\n\nIf the party expects to maintain independent ships, provide reasonable access to ports or an established means of repair. Replacement costs can create meaningful setbacks while still leaving a path to recovery. Faction loans, spare assets, repair opportunities or recovery operations can create consequences without removing participation.\n\nFuel, upkeep or taxes may be useful in some campaigns. Discuss such expenses in advance and keep their bookkeeping proportionate to their gameplay value.\n\n## Availability and Restrictions\n\nA listed purchase price does not establish that every item is available in every location. A frontier settlement may sell ordinary equipment but lack heavy weapons or rare armor. A major shipyard may have access to advanced modules but require permits, faction connections or delivery time. Possessing an item also does not guarantee permission to carry it everywhere.\n\n| Environment | Typical equipment considerations |\n|---|---|\n| Active warzone | Military arms may be common among authorized forces. |\n| Frontier settlement | Personal arms may be tolerated; specialist stock may be limited. |\n| Commercial spaceport | Heavy weapons, combat droids and military cargo may attract scrutiny. |\n| Government building | Weapons and military equipment may be restricted or prohibited. |\n| Military installation | Credentials, authorized loadouts and inspections may be necessary. |\n| Criminal-controlled territory | Local authority and faction interests determine access. |\n\nThese examples are not universal laws of the galaxy. Establish the restrictions appropriate to the era, location and faction. Communicate foreseeable restrictions before the party commits to a plan. Permit legitimate alternatives, such as obtaining authorization, using a different route, leaving conspicuous equipment in secure storage or arranging support outside the restricted area.\n\nApply local equipment restrictions consistently to characters, Companion Droids and NPCs, taking their actual appearance, equipment and purpose into account."
  },
  {
    "id": "resting-and-attrition",
    "title": "Resting & Attrition",
    "description": "Blades & Blasters uses several different resource economies. The length of an operation and the opportunities to rest influence the relative effectiveness of its characters. Treat recovery as an important aspect of adventure design rather than assuming a complete reset between every encounter.\n\n## Resource Economies\n\n| Class | Key resource considerations |\n|---|---|\n| Jedi Knight | Focus generated through successful hits can be exchanged for Force Points; ordinary FP recovery is on a Long Rest. |\n| Jedi Consular | Long Rest FP pool, with subclass-specific recovery or Focus/Impulse interactions. Sage effectiveness depends substantially on Balance management. |\n| Trooper | Energy Cells and Action Surge recover on a Short Rest. |\n| Smuggler | Energy regenerates through its specified passive and hit-based mechanisms. |\n| Agent | Gadget uses recover on a Long Rest, with applicable talent exceptions. Prepared inventory and equipment selection matter. |\n| Bounty Hunter | Gadget uses recover on a Long Rest; the Powertech depends on its Companion Droid and the Mercenary manages Heat. |\n| Sith Warrior | Rage is gained in combat and decays; Channel Hatred charges and ordinary FP recovery depend on Long Rests. |\n| Sith Inquisitor | Long Rest FP pool with subclass-specific resource interactions. Recklessness trades defense for offensive power. |\n\nRefer to the relevant class and talent rules for exact timing, caps and exceptions. Unless otherwise specified, the core rule places resource regeneration, venting and passive gains at the end of a creature's turn; specific features may establish different timing.\n\n## Supplies and Resupply\n\nSupplies are consumed during Long Rests to gain the full benefits of the rest. Characters can carry up to 5 Supplies; a ship has storage for 50, with applicable module increases. Supplies automatically replenish upon entering a port, city or other major market. Use the existing rest and Supplies rules to determine expenditure and recovery; this guidance does not add a separate ration or upkeep system.\n\nThe practical limitation is access. A group operating from a ship near a settlement may have little difficulty resupplying. A group stranded in hostile mountains may need to reach a cache, make an alliance or secure transport before replenishing its resources.\n\nTrack Supplies where they influence choices, especially during isolation. Ordinary Supplies replenish automatically where the rule applies.\n\n## Opportunities to Rest\n\nDetermine whether a location provides a credible opportunity for a Short or Long Rest and what may happen while time passes. An abandoned room may be safe while a facility is unaware of the party but dangerous once a search begins. A temporary truce may provide a recovery opportunity. A fortified campsite may be available after the party establishes a perimeter.\n\nCommunicate foreseeable consequences. If the target may depart during the proposed rest, tell the party when it would know that. If the location is insecure, explain the apparent risk. Let the security of the location and the opposition’s activities determine whether a rest is interrupted.\n\nWhen a rest is completed, apply the actual rest rules. Class resources recover according to their listed rules, including any special features.\n\n## Pacing an Operation\n\nThe following are illustrative patterns, not quotas for an adventuring day.\n\n| Pattern | Example | Design effect |\n|---|---|---|\n| Short, intense | One dangerous engagement followed by safe recovery | Finite burst resources can be spent aggressively. |\n| Staged | Two challenges, a Short Rest opportunity, then another challenge | Short Rest resources and planning become valuable. |\n| Extended | Several challenges, limited recovery, final extraction | Endurance, encounter avoidance and resource allocation become important. |\n| Uncertain | No reliable information about the next engagement | Flexible resources and conservative preparation gain value. |\n| Mixed | Investigation, access, combat, optional recovery, pursuit | Noncombat solutions can conserve resources for decisive moments. |\n\nA campaign consisting exclusively of one combat followed by a Long Rest will favor characters with powerful finite resources. A campaign consisting exclusively of extremely prolonged combat without recovery may excessively penalize those same characters. Vary operation structure and allow the party's decisions to influence when recovery is possible.\n\nA challenge need not be a combat encounter to consume or conserve resources. A Force Ability, a Gadget or a consumable might bypass a barrier, avoid an injury or prevent a future engagement.\n\n## An Example: Expedition Under Pursuit\n\nThe party begins with ordinary carried Supplies and a known refuge two days away. An early encounter threatens HP and class resources. A hidden route requires investigation or traversal rather than combat. A damaged transport offers a possible shortcut if repaired. The enemy is searching the region but does not know the party's location.\n\nResting at a defensible site may be possible, but allows the search to advance according to its established progress. Finding a safe route may allow the party to avoid an encounter entirely. Reaching a major market replenishes Supplies under the normal rules. The GM should establish these opportunities and risks rather than predetermine how many resources each character must spend.\n\n## Tracking Between Sessions\n\nMaintain a record of HP, Hit Dice, relevant class resources, remaining Supplies, consumables, damaged equipment, ship Systems Criticals and outstanding objectives. Where useful, note elapsed in-world time and the next event likely to occur. Carry these records into the next session if the party has not rested in the fiction.\n\nConsider the condition of the party when preparing the next encounter. Provide recovery opportunities where they make sense, but allow players to decide how much time and risk they are willing to accept to use them. See the operational difficulty benchmarks in Building Encounters when planning consecutive Standard encounters without recovery."
  },
  {
    "id": "adjudicating-checks",
    "title": "Adjudicating Checks",
    "description": "Ability Checks resolve uncertain actions whose outcomes matter. They should establish what happens in the fiction, not replace the party's decisions about what it wishes to accomplish. A character with suitable equipment, knowledge or an applicable ability may accomplish a task without a check when there is no meaningful uncertainty.\n\n## Choosing a Skill\n\nUse the skill definitions in Blades & Blasters rather than assuming they correspond to those in other d20 systems. In particular, Perception uses Intelligence, Insight uses Wisdom, and Piloting uses Dexterity.\n\n| Ability | Associated skills |\n|---|---|\n| Strength | Athletics |\n| Dexterity | Piloting, Sleight of Hand, Stealth |\n| Intelligence | Investigation, Lore, Perception, Technology |\n| Wisdom | Animal Handling, Insight, Medicine, Survival |\n| Charisma | Deception, Intimidation, Performance, Persuasion |\n\nPerception notices a concealed panel; Investigation draws conclusions from its wiring and associated evidence; Technology operates or repairs the mechanism. Insight may reveal that a guard appears uneasy, whereas Persuasion may convince the guard to provide assistance. Athletics covers deliberate physical feats and bodily control, including vaulting, landing safely and maintaining balance during strenuous movement; Dexterity still governs reflexes and fine motor control. Select the skill according to the action described, not merely the desired outcome. Features that explicitly substitute another ability, grant Expertise or otherwise alter checks take precedence.\n\n## Determining Whether a Check Is Necessary\n\nA check is useful when the character can plausibly succeed, there is meaningful uncertainty and the outcome will affect subsequent play. Consider the character's preparation, equipment, access, time and the opposition. Routine, reliable actions need no roll. For impossible actions, explain the limitation and let the player consider alternatives.\n\nA technician repairing ordinary equipment in a workshop may succeed without a roll. Attempting a similar repair during a pursuit, with damaged tools or incomplete information, may require a Technology check. An NPC who already wants to help the party may require no Persuasion check; an NPC whose interests conflict with the party's may require a credible offer before a check is even possible.\n\n## Selecting a Difficulty\n\nThe following are suggested DC benchmarks for discretionary checks where no existing rule or ability supplies a DC. They are not a replacement for contested checks, specific DCs or other established rules.\n\n| DC | Difficulty | Illustrative task |\n|---:|---|---|\n| 5 | Trivial under pressure | Locate an obvious route in a distracting environment. |\n| 10 | Straightforward | Identify familiar equipment with limited time. |\n| 15 | Challenging | Trace an unfamiliar fault in a damaged mechanism. |\n| 20 | Difficult | Maintain a convincing false identity under detailed questioning. |\n| 25 | Exceptional | Interpret highly incomplete evidence concerning a sophisticated system. |\n| 30 | Extraordinary | Attempt a particularly demanding task with a plausible means of success. |\n\nSet the DC according to the task itself. A character who has invested in Expertise should become exceptionally reliable at tasks within that specialty. Increase difficulty when the actual challenge is harder, such as when the opposition has stronger security, more information or a more sophisticated system.\n\n## Establishing Consequences\n\nBefore a check, establish the intended action and what failure would mean. Communicate foreseeable consequences to the players. Different approaches to the same objective may involve different risks, costs and DCs.\n\nA failed check may mean that the action cannot be completed under the present circumstances. It may also mean a delay, an alarm, an incomplete result, expenditure of a consumable or a new complication where those consequences are appropriate to the attempted action. Where a rule specifies the result of failure, use that result.\n\nFor example, an operative attempting to open a security door might face three distinct options: use legitimate credentials without a check, bypass the mechanism with a Technology check that risks detection, or destroy the door through the relevant combat rules at the cost of noise and visible damage. Each option has a distinct cost and does not require the same roll.\n\n## Investigation and Essential Information\n\nPrepare multiple avenues to important information so a failed check can change the approach without necessarily ending the operation. A character may discover a destination through intercepted communications, a cooperative witness or recovered records. The approach can determine how much time is spent, whether the opposition is alerted or how much additional information is obtained.\n\nDistinguish noticing evidence from interpreting it. Characters can find a report without automatically understanding its significance. A successful investigation may connect several pieces of evidence or reveal additional information, not merely provide access to the next encounter.\n\n## Social Interaction\n\nEstablish an NPC's interests, fears, obligations and the limits of their authority. Persuasion is not mind control; a successful check does not require an NPC to perform an impossible action or abandon every deeply held commitment. Deception requires a plausible account, and Intimidation requires credible leverage. An appropriate ability may explicitly override these ordinary limitations; apply its actual effects.\n\nCharacters can draw on expertise their players may not personally possess. A player can explain what their character wants to achieve and the approach being used, then rely on the character's abilities. Reward a useful plan without penalizing a player for not personally being a skilled negotiator or technician.\n\n## Repeated and Cooperative Attempts\n\nIf a character can repeat a task indefinitely without any changing conditions or meaningful cost, consider resolving it without repeated rolls. If time, materials or the risk of detection matter, establish how another attempt changes those circumstances. Use separate attempts when they represent distinct, plausible contributions.\n\nWhen characters cooperate, use the applicable rules for assistance. Give separate checks to distinct responsibilities when those responsibilities matter: one character may maintain a cover identity while another examines a terminal. Give each participant a role suited to the plan.\n\n## Adjudicating Unusual Abilities\n\nRead the full feature or Force Ability before resolving an unusual interaction. Check its range, target, duration, action cost, conditions, Concentration requirements and limitations. Specific rules take precedence over general rules. Resolve explicitly granted capabilities directly, within the limits of the ability.\n\nIf the rules do not resolve an unusual situation, establish a ruling based on the circumstances and apply it consistently. Explain uncertain rulings, record them for later review and keep their consequences consistent for the current encounter."
  },
  {
    "id": "running-starship-combat",
    "title": "Running Starship Combat",
    "description": "Starship combat in Blades & Blasters emphasizes maneuvering, weapon placement, squadron operations and the consequences of damage to expensive assets. Starfighters are intended to be highly effective combat vessels. Larger ships provide transportation, durability, heavier armament, logistical support and the ability to deploy fighters.\n\nPlayers can control individual craft or share a ship. The ship’s normal action and weapon limits apply regardless of how many characters are aboard.\n\n## Establishing the Engagement\n\nBefore Initiative, establish the ships present, their positions, headings, current damage, modules and relevant weapon mountings. Determine the objective of each side and what conditions permit disengagement. A blockade runner attempting to reach a hyperspace route has different priorities from a warship attempting to eliminate an enemy squadron.\n\nCommunicate observable distances, heading, approaching threats and known obstacles. Characters can learn more about opposing modules or damage through relevant abilities and observations.\n\n## Movement and Weapon Arcs\n\n| Ship | Movement per turn | Turning allowance |\n|---|---:|---:|\n| Fighter | 100nmi | 180° |\n| Light Freighter | 60nmi | 90° |\n| Corvette | 60nmi | 90° |\n| Heavy Freighter | 40nmi | 45° |\n| Frigate | 40nmi | 45° |\n\nShips move in their current forward direction and turn in 45° increments before or during movement, spending their total Turning allowance. They may also turn without moving. Resolve all voluntary movement and turning before firing offensive weapons; determine range and firing arcs from the final position and heading. Once a ship begins firing, it cannot voluntarily move or turn again that turn.\n\n| Mounting | Firing arc | Additional Module Slots |\n|---|---|---:|\n| Frontal | 90°, centered on forward heading | 0 |\n| Broadside | Two 90° side arcs, one centered on each side | 0 |\n| Turreted | 360° | 1 per weapon |\n\nA Broadside weapon may fire to either side, but not both in the same turn. It retains its normal firing and reload limits. A target exactly on a boundary is eligible for either adjacent arc. Point-Defense Batteries are exempt from the firing-arc restrictions and retain their reactive timing.\n\nTrack heading with an arrow or oriented ship token. Mark the four principal 90° arcs around each ship when needed. Broadside weapons allow a vessel to threaten either side, but firing them at a target directly ahead or behind generally requires turning and potentially changing its intended course. Turreted weapons exchange valuable Module Slots for freedom of fire. Frontal weapons support pursuit and direct attack runs.\n\n### Worked movement example\n\nA Corvette faces north with an enemy on its eastern side. If the Corvette maintains its heading, an appropriate Broadside weapon can engage the enemy, assuming range and other requirements are met. Turning 90° east instead uses its full Turning allowance and makes the enemy eligible for a Frontal shot if the final positions support it. The Corvette may then move forward along its new heading before firing, but cannot turn back to the north after firing that turn.\n\nA Frigate in the same situation cannot turn 90° in one turn. It must plan its heading across successive turns, use an appropriate mounting or rely on supporting craft. An agile Fighter can change its facing much more rapidly. These differences are intentional and should influence how enemies maneuver.\n\n## Starfighter Operations\n\nA Fighter Bay carries and deploys one fighter and uses one Module Slot on a non-Fighter ship. A party operating from a carrier can use its individual fighters to pursue, intercept, flank or protect other vessels. Fighters have a basic hyperdrive, but carrier support remains valuable for transportation, organization, recovery and access to repair facilities.\n\nA squadron of fighters can be a serious threat to a larger vessel. A coordinated squadron represents considerable financial investment and provides multiple independent sources of movement and firepower. An unsupported large vessel may be vulnerable to agile opponents. Point-Defense Batteries can negate individual missile attacks under their stated rules; they are not a general immunity to fighter attacks.\n\nA squadron should face meaningful risks. Fighters are individually fragile and may be expensive to replace. Establish how craft are recovered, where damaged ships can be repaired and what support the party can access. Track the equipment and modules actually installed, including whether Escape Pods are present. Crew survival after destruction depends on the applicable rules and available means of escape.\n\n## Larger Ships and Shared Assets\n\nA larger ship is more than a collection of weapons. Cargo Bays, Smuggler Compartments, Hydroponics Bays, Sensor Suites, Repair Systems and other modules can significantly affect an operation. Provide opportunities for these investments to matter outside direct combat.\n\nA vessel carrying refugees may prioritize escape over firepower; an escort ship may position to defend a convoy; a carrier may deploy its fighters to engage a threat while keeping its own vessel away from the heaviest fighting. These decisions should reflect the objectives and capabilities of the ships rather than forcing every ship to behave as a duelist.\n\nWhen the party shares a ship, let the players discuss their plan and choose who handles movement, weapons and other ship actions each turn. They can rotate responsibilities or keep the same roles. Use the existing ship rules; a larger crew does not increase the ship’s action allowance. Individual fighters can broaden participation as the party acquires more resources.\n\n## Damage and Operational Consequences\n\nTrack ship HP, Shields and Systems Criticals according to the ship rules. Disabled Engines prevent both movement and turning. Disabled Weapons, Generators, Comms and damaged modules can radically change the purpose of an engagement. A carrier that loses a Fighter Bay may lose equipment stored within it under the relevant Systems Critical rule; distinguish already deployed craft from those still stored.\n\nResolve Fires individually using their actual escalating damage and saving throw rules. Damaged or disabled systems should remain relevant after the immediate encounter until repaired or recovered as specified. Ordinary downtime does not repair a ship outside port unless it has Repair Systems; permanent Systems Critical repairs are ordinarily made in port, subject to the module's exception.\n\nModule installation or replacement takes one week and costs 20% of the incoming module's purchase price. Access to a shipyard, time and money therefore matter even after the party has won a battle.\n\n## Example Space Encounters\n\n| Encounter | Objective | Tactical consideration |\n|---|---|---|\n| Fighter interception | Prevent a courier from reaching an escape point. | Starting range, heading, speed and cutoff routes. |\n| Convoy escort | Deliver transports to safety. | Enemy target selection, protective positioning and the convoy's course. |\n| Blockade running | Reach an established departure route. | Gaps in firing arcs, obstacles and pursuit. |\n| Carrier defense | Keep the carrier operational during an evacuation. | Fighter recovery, missile threats and vulnerable systems. |\n| Disabled vessel recovery | Secure and extract a damaged ship or its crew. | Time, towing or rescue capabilities and approaching opposition. |\n| Capital ship assault | Disable a specific asset or force an enemy withdrawal. | Supporting craft, weapon range, turning limits and alternative objectives. |\n\nLet hostile fleets reflect the situation. Give the party enough information to recognize dangerous opposition and choose achievable objectives. A successful escape, a completed rescue or an enemy vessel rendered unable to pursue may constitute a decisive victory without destruction of the opposition.\n\n## Preparing a Space Encounter\n\nRecord ship positions and headings, installed weapons and mounts, relevant modules, current HP and Shields, available support, the objective and the conditions for disengagement. Establish how the situation changes if a vessel is disabled or reinforcements arrive. Include a means for the party to pursue a different objective when direct victory is neither necessary nor reasonable."
  },
  {
    "id": "running-bosses",
    "title": "Running Bosses",
    "description": "A boss encounter presents an exceptionally dangerous opponent or an important tactical problem. A boss need not be an isolated enemy with an enormous HP pool. Commanders, duelists, heavily protected targets and opponents threatening a time-sensitive objective can create very different encounters using the existing rules.\n\n## Enemy Traits\n\nUse the actual enemy statblock and trait descriptions when preparing a boss. The following traits serve distinct purposes.\n\n| Trait | Effect and purpose |\n|---|---|\n| Boss | +4 to all saving throws. Attacks against the creature while Stunned have Advantage rather than automatically hitting. Makes a dangerous target more resistant to many control effects and reduces its vulnerability when Stunned. |\n| Unrelenting | After losing a turn to Stunned or Confused, the creature immediately recovers from both conditions and cannot be affected by either again until the end of its next turn. Prevents consecutive turns lost to those conditions. |\n| Fast | Rolls Initiative twice and acts fully on both turns each round. Increases pressure and changes action economy. |\n| Commander | Describes a creature that commands and buffs its allies; its actual statblock establishes the effects. |\n\nBoss and Unrelenting are separate traits and can appear independently. Boss does not grant universal immunity to Stunned, and Unrelenting does not prevent all forms of crowd control. A Commander does not receive generic additional attacks simply from bearing that trait.\n\n## Choosing a Boss Structure\n\n### Duelist\n\nAn individually dangerous enemy uses mobility, defenses and powerful attacks to challenge the party. Boss and Fast may support this structure where appropriate. The existing Jedi Knight and Sith Assassin enemies have both traits. Their two turns per round must be included when estimating damage and control effects.\n\nGive the party ways to exploit positioning and the opponent's actual limitations. A duel need not prevent other party members from contributing, even when one character has a personal stake in it.\n\n### Military Commander\n\nA commander is dangerous because of its supporting force. The ST-X Super Tactical Droid has Boss and Commander and relies on its network and abilities. Its supporting troops can threaten multiple positions while protecting it. The party may choose to isolate or defeat the commander, disable its support or achieve an objective without destroying the entire force.\n\nReview the actual commander abilities and ranges. If an ability cannot logically be used in the environment, communicate the limitation where relevant. The Fall explicitly restricts the Super Tactical Droid's Artillery Strike inside the fortress and includes allied NPC support; those details are part of that encounter's balance.\n\n### Coordinated Boss Squad\n\nA coordinated squad can be a boss in its own right. Four Clone Commandos, for example, are intended to be substantially more dangerous together than a lone Jedi Knight or Sith Assassin. Complementary loadouts, independent turns and a shared objective make such encounters distinct from duels. Reconnaissance and opportunities to isolate individual members can give the party ways to approach the threat.\n\n### Persistent Threat\n\nAn opponent with Unrelenting can withstand repeated attempts to deny its turns. Use the trait when consecutive incapacitation would undermine the intended encounter, but leave ordinary control effects meaningful. Unrelenting can also be assigned to an otherwise appropriate non-Boss enemy as an optional encounter-design choice; it is not automatically part of the existing statblocks.\n\n### Protected or Objective-Based Boss\n\nAn enemy may be protecting an important asset, operating behind defenses or threatening a time-sensitive objective. The party may need to disable a shield, reach a control room, protect an allied target or prevent an escape. The enemy's defeat is not necessarily the only possible solution.\n\n## Managing Crowd Control\n\nControl abilities are valuable precisely because they can change the course of combat. The existing traits and conditions help keep control abilities useful while making certain bosses more resilient.\n\nIf an enemy with Unrelenting loses a turn due to Stunned or Confused, end both conditions immediately after that lost turn and track the immunity until the end of its next turn. For a Fast creature, track its actual individual turns rather than treating an entire round as a single turn. Confused does not necessarily cause a creature to lose every turn; apply its rolled behavior and the specific Unrelenting trigger. If an interaction is ambiguous, explain the ruling to the group.\n\nFor a Stunned Boss, attacks gain Advantage instead of automatically hitting. The other effects of Stunned still apply, subject to any relevant trait. A successful control ability may therefore create a meaningful opening without guaranteeing that every subsequent attack hits.\n\n## Action Economy and Support\n\nA lone enemy may be vulnerable to the combined actions of an entire party. Fast, Unrelenting, greater HP and supporting enemies address different challenges; combining them can increase difficulty substantially.\n\nEstimate how many turns the enemy will receive, the likely damage it can deal, the number of party turns it may deny and the rate at which the party can defeat it. Include its support, terrain and the party's remaining resources. Use the existing statblock before designing additional abilities.\n\nFor an overwhelming threat, use the situation to communicate the scale of the danger. If the intended encounter is a difficult but achievable fight, make sure there is a plausible path to victory for the actual party.\n\n## Developments During a Boss Encounter\n\nA boss may change its behavior in response to injuries, the destruction of cover, loss of allies or progress toward its objective. A commander may withdraw after losing its network. A duelist may pursue a fleeing target. A protected enemy may emerge when its defenses are disabled.\n\nThese developments need not require a new phase subsystem. Establish the enemy's capabilities, motivations and any scripted events beforehand, and resolve changes through existing actions and rules. If the enemy possesses a genuinely new capability, describe or telegraph it when the characters could reasonably perceive it. A quick victory can be a rewarding result of strong preparation or teamwork.\n\n## Boss Preparation Checklist\n\n- What makes this enemy dangerous: its individual attacks, control, speed, support or objective?\n- Which traits does it actually possess, and how do they affect its turns and vulnerability?\n- What information and preparation are available to the party?\n- Can characters influence the encounter through movement, protection, control or alternative objectives?\n- What causes the enemy to retreat, surrender, change priorities or summon assistance?\n- What constitutes success, and what are the consequences if the party must withdraw?\n\nAfter the encounter, judge its effectiveness by the decisions it created, the risks the party faced and the resources required to achieve the objective. A boss defeated quickly through effective preparation and coordination is not automatically a failed encounter."
  }
];


// ── PLAYER ONBOARDING ───────────────────────────────────────────────────────
// PLAYER GUIDE — optional advice for players, not additional rules
export const playerGuide: GMGuideChapter[] = [
  {
    "id": "before-the-operation",
    "title": "Before the Operation",
    "description": "Your character is part of a team, not a self-contained solution to every problem. Read your Class and Subclass features, especially how your resources are spent and recovered. Know what your equipment does before the fight starts.\n\n- Find out what the objective is, what opposition you expect, and whether you will be able to resupply or rest.\n- Bring equipment appropriate to the mission. A long-range rifle is less useful in a cramped corridor; a close-range weapon may leave you struggling in an open hangar.\n- Carry medical supplies and a few useful consumables if you can afford them. Coordinate who brings tools, grenades and specialist equipment.\n- Check your weapon and armor properties, selected Gadgets, Force Abilities and talents. The Configuration Calculator can help plan modifications.\n\nYou do not need to build for maximum damage. Someone who can scout, open a secured door, repair equipment or get an ally out of trouble may prevent a fight altogether."
  },
  {
    "id": "positioning-and-cover",
    "title": "Positioning and Cover",
    "description": "## Do not stand in the open\n\nHalf Cover grants +2 AC and +2 to saving throws against area effects. Three-Quarters Cover grants +4 to both. Use it. Ask the GM what Cover you have against the enemies that can actually attack you, not just the closest enemy.\n\n**Exposure matters.** Stepping into sight, attacking and retreating behind a wall does not erase the enemy's ability to shoot at the position you exposed during your turn. Plan a route that keeps you protected as much as possible.\n\n- Move to a position where you can attack without giving the entire opposing force a clear shot at you. Use elevation: being at least 5ft above a target grants +1 to ranged attack rolls and +10ft range to applicable attacks and abilities.\n- Spread out enough that a single grenade cannot catch the whole party, while staying close enough to support each other.\n- Flank enemy Cover, force enemies out of position, or destroy the obstacle if that serves your objective.\n- Have another position in mind. Cover can be damaged or destroyed, particularly by explosives and specialized weapons.\n\nRanged attacks have Disadvantage when an enemy can make melee attacks against you. If you need to leave melee reach, consider Disengaging to avoid an Opportunity Attack. Do not assume that having high AC makes it safe to fight an entire enemy formation alone."
  },
  {
    "id": "weapons-and-consumables",
    "title": "Weapons, Grenades and Gadgets",
    "description": "## Use the right tool for the job\n\nRead the weapon's range and properties. High Recoil weapons use Strength rather than Dexterity; Loading weapons require a Bonus Action to reload. Choose attacks that suit the distance, target and situation, rather than relying on the same attack every turn.\n\nGrenades are particularly useful when several enemies are clustered together or behind destructible Cover. Throwing one normally takes your Action, so look for opportunities where it will accomplish more than your ordinary attacks.\n\n| Equipment | When to consider using it |\n| --- | --- |\n| Thermal Detonator | Several enemies clustered together or destructible Cover that needs to be breached. |\n| Concussion Grenade | Displace enemies from useful positions or push them away from a route. |\n| Ion Grenade | Droids and Shields, against which it deals double damage. |\n| Incendiary Grenade | Make a position or approach dangerous for several turns. |\n| Smoke Grenade | Obscure normal vision while repositioning; advanced sensors are unaffected. |\n| Bacta Patch or Autoinjector | Restore HP before a character is incapacitated, or help an incapacitated ally when the item can be administered. |\n\nArea effects normally affect allies as well as enemies. Check the whole area before committing to a grenade, Force Ability or Gadget, and account for any Cover that might be destroyed. Smoke does not automatically erase existing Exposure.\n\nDo not save every consumable for a hypothetical later emergency. An item that prevents a character from being incapacitated now can be worth much more than its price."
  },
  {
    "id": "fight-as-a-team",
    "title": "Fight as a Team",
    "description": "A group of ordinary enemies can be dangerous because each surviving enemy gets its own turn. Eliminating several threats early is often better than spreading damage across the entire opposition.\n\n- Coordinate targets. Finish vulnerable enemies when practical, but prioritize commanders, dangerous area attacks or other immediate threats when necessary.\n- Combine abilities. Displace enemies into a better position for an ally's attack, use conditions to create openings, or protect a character maintaining Concentration. Read the exact condition and ability rules rather than assuming they work like those in another game.\n- Use your movement, Action, Bonus Action and Reaction deliberately. Some abilities replace an Attack rather than an entire Action; Extra Attack can make those combinations especially valuable. Reactions refresh at the beginning of your next turn and are normally used outside your turn.\n- Pay attention to Initiative. An enemy about to act may be a more urgent target than one that has already taken its turn. Surprise is particularly valuable because surprised enemies skip their first turn and cannot react until the second round.\n\nBefore ending your turn, ask: Am I protected? Have I helped accomplish the objective? Have I left myself or an ally exposed to an obvious threat?"
  },
  {
    "id": "resources-and-recovery",
    "title": "Resources and Recovery",
    "description": "## Avoid getting knocked out\n\nReaching 0 HP is more than a temporary interruption. A character who regains consciousness normally gains a stack of Exhaustion, imposing −2 to all dice rolls per stack. A Long Rest removes two stacks. Healing a character at 0 HP restores consciousness and ends their death saves, but does not normally avoid that Exhaustion.\n\nManage your class resources according to how they recover. A Trooper's Energy Cells recover on a Short Rest, while an Agent's Gadgets recover on a Long Rest. Some other resources replenish through combat or passive regeneration. Do not assume every character can afford to spend resources at the same pace.\n\nKeep track of HP, remaining resources, consumables and Supplies between encounters. Long Rests require Supplies for their full benefits; each character can carry five, and starships can store additional Supplies.\n\nThree consecutive Standard encounters without opportunities for recovery constitute a dangerous operation. Four constitute a potentially lethal operation, with a substantial risk of character death. Do not assume a party that won its last fight can safely win another. Arrange recovery, resupply or withdrawal before the party reaches its limits."
  },
  {
    "id": "objectives-and-retreat",
    "title": "Objectives and Retreat",
    "description": "The goal of an operation is not necessarily to defeat every enemy. If you need to recover a prisoner, steal information or escape a facility, prioritize that objective rather than turning every room into a firefight.\n\nUse reconnaissance to identify threats and alternative approaches. Deception, negotiation, infiltration, technical skills and Force Abilities may let you avoid unnecessary battles. Ask what your character can reasonably perceive and whether a plan has obvious consequences before committing to it.\n\nNot every enemy is intended to be defeated. If a situation turns against you, coordinate a withdrawal while the party still has enough movement, HP and resources to escape. Cover allies, protect the vulnerable and choose an escape route. A retreat that preserves the party can be the right decision even when the original objective is lost.\n\nSuccess means accomplishing the mission and living with its consequences, not necessarily eliminating all opposition."
  },
  {
    "id": "subclass-guides",
    "title": "Subclass Guides",
    "description": "Choose your Subclass below for practical advice on positioning, abilities, resources and teamwork. Examples assume you have selected the relevant ability, talent or equipment and reached the level required to use it. These suggestions are not additional rules."
  }
];

// Practical subclass-specific advice for the Player Guide. No mechanical rules are defined here.
export interface PlayerSubclassAdvice {
  summary: string;
  sections: { title: string; description: string }[];
}

export const playerSubclassGuides: Record<string, PlayerSubclassAdvice> = {
  "sentinel": {
    "summary": "Mobile melee offense; build momentum and keep your options open.",
    "sections": [
      {
        "title": "Get into the fight",
        "description": "Use Mobility Training to reach a valuable target or leave a bad position. Take ordinary Lightsaber attacks to build Focus before committing to expensive Force Abilities. Avoid crossing the entire battlefield just to chase a wounded enemy."
      },
      {
        "title": "Choose your Bonus Action",
        "description": "Dance of Blades is a strong choice when you can safely attack again. If you have moved at least 20ft and expect incoming blaster fire, consider Agile Ward instead. Dash or Disengage when positioning is more valuable than another attack."
      },
      {
        "title": "Manage Focus",
        "description": "Flow State rewards remaining above 50, 70 and 90 Focus. Check which threshold you will fall below before converting Focus to Force Points or paying for Agile Ward. Once the immediate danger passes, rebuild Focus through hits."
      },
      {
        "title": "Work with the party",
        "description": "Threaten enemies firing on your back line. From Level 7, Immobilizing Strikes can make pursuit or retreat harder for a target. You are mobile, not invulnerable: stay within supporting distance and use Cover when possible."
      }
    ]
  },
  "guardian": {
    "summary": "Defensive frontline combat; protect allies and turn incoming attacks against the enemy.",
    "sections": [
      {
        "title": "Establish a protected position",
        "description": "Stand where the enemy must pass you or where incoming projectiles will travel through your Defensive Ward. Check actual firing angles with the GM. Simply standing near an ally does not guarantee that the Ward intercepts attacks aimed at them."
      },
      {
        "title": "Choose between attacking and guarding",
        "description": "Use Lightsaber attacks to build Focus when there is little incoming fire. Defensive Ward costs your Action, so use it when intercepting several dangerous shots or protecting a vulnerable ally is worth more than attacking. Its radius increases at Level 13."
      },
      {
        "title": "Preserve your defenses",
        "description": "Inner Stillness becomes available above 50 Focus and improves above 70 and 90. Reflecting a projectile through Defensive Ward costs 15 Focus and returns Focus as described in the feature. Do not spend yourself below an important threshold merely to return a weak shot. Save your Reaction for a worthwhile counterattack."
      },
      {
        "title": "Protect the team",
        "description": "A good Guardian keeps allies alive and gives them useful positions from which to act. Cover an extraction route, hold a doorway, or protect a wounded character. Do not confuse personal durability with protecting the rest of the party."
      }
    ]
  },
  "sage": {
    "summary": "Hybrid Force and Lightsaber combat; plan around the Balance thresholds.",
    "sections": [
      {
        "title": "Decide what your next turn needs",
        "description": "You begin at 50 Balance. Successful Lightsaber strikes raise Balance by 10 and each Force Point spent lowers it by 5 under the normal resource rules. Think about the resulting threshold before each attack or cast, including the possibility that an attack misses."
      },
      {
        "title": "Use Centered deliberately",
        "description": "At 45–55 Balance you regenerate Force Points in combat; from Level 7, Meditative Healing also rewards being Centered. At 50, a successful normal strike followed by spending 2 Force Points would return you to 50. This is a planning example, not a guaranteed sequence. Check the actual costs and current Balance."
      },
      {
        "title": "Use both sides of Balance",
        "description": "Higher Balance favors Force Abilities; lower Balance favors Lightsaber combat. From Level 5, Synergy can pair attacks with Force Abilities, but Restorative Balance grants Extra Attack instead while below 40 Balance. At very low Balance casting becomes costly or unavailable. Later Balanced Spirit changes the arithmetic, so reassess your routine."
      },
      {
        "title": "Plan the operation",
        "description": "Bring a mix of damage, protection, healing or control appropriate to your party. One with the Force lets you spend Hit Dice during a Short Rest to regain Force Points, including when at full HP. Decide whether healing or recovering Force reserves matters more."
      }
    ]
  },
  "shadow": {
    "summary": "Espionage, infiltration and precision offense; decide when combat is necessary.",
    "sections": [
      {
        "title": "Scout before committing",
        "description": "Use your Perception and Investigation Expertise to locate threats and alternative routes. Cloak of Shadows, Dampened Field and Blanken Mind can help you bypass obstacles when their restrictions permit. Do not reveal yourself by attacking unless the objective warrants it."
      },
      {
        "title": "Balance Focus and Impulse",
        "description": "Spending either replenishes the other. Equal pools grant Centered movement. At 0 Focus you cannot use Force Points, and at 0 Impulse your Lightsaber attacks have Disadvantage. Avoid accidentally locking yourself out of the tool you need next. From Level 7, a Short Rest can reset the pools."
      },
      {
        "title": "Exploit a brief opening",
        "description": "Use Driven Strike for damage, Forceful Breach when accuracy matters, or Overwhelming Assault for more attacks. Only one Impulse Ability may modify a single attack. Burst of Force and Explosive Movement can help adapt your turn; reserve enough resources to escape."
      },
      {
        "title": "Create opportunities",
        "description": "Shroud Minds can disrupt a group at close range, while Ghost lets you move through enemy spaces without provoking Opportunity Attacks. Coordinate with allies before entering a dangerous area. Obtaining information or opening an escape route can be a better contribution than a prolonged firefight."
      }
    ]
  },
  "commando": {
    "summary": "Sustained conventional firepower; use Specialized Shots to solve specific battlefield problems.",
    "sections": [
      {
        "title": "Find a firing position",
        "description": "Choose a weapon whose range and properties fit the mission, then establish Cover and useful sightlines. High Recoil weapons use Strength. Avoid letting enemies close into melee if that will impose Disadvantage on your ranged attacks."
      },
      {
        "title": "Select the right Shot",
        "description": "If learned, Shredding Shot is useful early against a tough target so allies can exploit reduced AC; EMP Shot disrupts electronic weapons, and Piercing Shot attacks through eligible Cover. Explosive Shot and Barrage punish groups. Check their areas and friendly fire before firing."
      },
      {
        "title": "Spend for a decisive result",
        "description": "Specialized Shots modify ranged attacks without a separate Action. Overcharge when the improved effect matters, not by default. Energy Cells return on a Short Rest. Use Action Surge when extra attacks can remove an important enemy before it acts, not merely to inflate damage against a nearly defeated target."
      },
      {
        "title": "Keep pressure on priority targets",
        "description": "From Level 5, Extra Attack allows you to spread effects across targets or concentrate fire. Coordinate with teammates to eliminate threats rather than leaving many enemies wounded and still able to act. Use Sensor Shot or conventional reconnaissance when available before committing the party."
      }
    ]
  },
  "vanguard": {
    "summary": "Shield-based frontline defense, disruption and control.",
    "sections": [
      {
        "title": "Build Shields before taking serious fire",
        "description": "Use Shield Charge and choose its Overcharge when the additional protection is worth the Energy Cells. Keep track of the Shield maximum. Use a position where your durability protects access to teammates or an objective; Cover still matters."
      },
      {
        "title": "Spend Shields purposefully",
        "description": "If learned, Explosive Pulse trades all Shields for nearby damage, while Shield Pulse trades them for allied Cover. Divert Energy and Ion Pulse spend Shields for specific offensive effects. Reactive Armor triggers when enemy damage removes all Shields, not when you voluntarily spend them. Watch allies near any area damage."
      },
      {
        "title": "Disrupt priority threats",
        "description": "Harpoon can move an enemy out of position, and Neural Jolt can compel an enemy to attack you if able. Keep a Reaction and the Energy Cells available for Riot Strike when an adjacent foe may use a dangerous ability or Gadget."
      },
      {
        "title": "Use your action economy",
        "description": "At Level 5, Power Redistribution lets you use one normal Vanguard Ability after an attack each turn without its usual Action or Bonus Action, or reserve Riot Strike without using a Reaction. Costs still apply, and Overcharges do not qualify. Balance this with your remaining Energy Cells and opportunities for a Short Rest."
      }
    ]
  },
  "gunslinger": {
    "summary": "Dual-wielding and off-turn offense; make enemy aggression costly.",
    "sections": [
      {
        "title": "Set up your weapons and range",
        "description": "Use suitable main-hand and offhand weapons and benefit from Offhand Proficiency. Stay near enough to threaten enemies with Fastest Hand Alive, which triggers on an enemy attack within 30ft. Use Cover rather than volunteering to absorb hits."
      },
      {
        "title": "Keep Energy for other turns",
        "description": "Fastest Hand Alive costs 20 Energy and a Reaction; Quick Turnaround costs 15 Energy when an enemy misses you and needs no Reaction. Consider leaving 35 Energy available if you expect both opportunities. Regain 10 Energy at the start of your turn and on a non-ability hit; ability-generated attacks do not restore it."
      },
      {
        "title": "Decide when to retaliate or defend",
        "description": "At Level 7, Hair Trigger competes with Fastest Hand Alive. Use it to impose Disadvantage on a dangerous attack when prevention is worth more than immediate damage. It can combine with Quick Turnaround, but not Fastest Hand Alive. Double Down gives another outlet for Energy on hits."
      },
      {
        "title": "Avoid draining your reserve",
        "description": "Use ordinary attacks when Energy is low. Later Quick Reflexes gives another Reaction, but not extra Energy by itself. Let the party know which enemies you can punish so you can concentrate fire without taking unnecessary risks."
      }
    ]
  },
  "scoundrel": {
    "summary": "Dirty fighting, delayed detonations and disruption; set up attacks for teammates.",
    "sections": [
      {
        "title": "Plant a Present where it matters",
        "description": "Present in Your Pocket replaces one melee attack with planting a Present. It can detonate when the target next takes weapon damage. Tell teammates which target is planted and arrange a follow-up hit rather than leaving it waiting for an opportunity."
      },
      {
        "title": "Choose the effect for the situation",
        "description": "Ticklestick interferes with weapons, Icecube can immobilize a target, Kick up the Ass displaces it, and Bouncing Betty temporarily denies Cover. Hot Potato offers ongoing damage, Light of my Life can blind nearby creatures, and Greasy Fingers can disrupt footing and held equipment. Consider positioning and the exact save or duration."
      },
      {
        "title": "Manage the bigger effects",
        "description": "From Level 7, Spirit of Generosity expands Presents, so check friendly fire before detonation. From Level 10, doubling damage or combining effects costs additional Energy. Decide whether the extra investment is likely to change the outcome. Quick Hands at Level 13 opens up Bonus Action planting."
      },
      {
        "title": "Keep ordinary attacks in the rotation",
        "description": "Energy regenerates at the start of your turn and on non-ability hits. A melee attack may be better than planting if the target is almost defeated or nobody can trigger the Present soon. Use Cover and escape routes instead of staying surrounded just to plant another charge."
      }
    ]
  },
  "operative": {
    "summary": "Gadget combinations and espionage; build a loadout for the mission, not just the firefight.",
    "sections": [
      {
        "title": "Prepare complementary Gadgets",
        "description": "Deep Pockets, Deeper Stores doubles your Gadget Slots and Inventory. Carry tools for scouting, concealment and a few decisive combat effects. Personal Cloak, Pseudolarynx and Smart Dust Trackers can help accomplish objectives without entering combat."
      },
      {
        "title": "Plan the Sequence before acting",
        "description": "Once per turn, Gadget Sequence allows a different Gadget immediately after an Action or Bonus Action Gadget, with the second Gadget taking a reduced action cost. Choose a pair that creates a useful result and verify you have the required action available. You cannot use the same Gadget twice in one sequence."
      },
      {
        "title": "Exploit the opening",
        "description": "At Level 7, a different Gadget used against a creature already affected by one of your Gadgets that turn can gain +2 to its attack or impose Disadvantage on its first save, as appropriate. A sequence leading into Arc Projector can help disable a priority target. At Level 9, choose Field Modification to reach the target, cover the necessary area or extend the effect."
      },
      {
        "title": "Spend limited uses carefully",
        "description": "Gadget uses recover on a Long Rest, not merely by changing equipment. Make conventional attacks when the situation does not justify a Gadget. From Level 13, Ghost Network supports hidden deployments and remote activation within communications range; prepare them before the fight when possible."
      }
    ]
  },
  "sniper": {
    "summary": "Precise long-range attacks, observation and controlled firing positions.",
    "sections": [
      {
        "title": "Choose a position before taking the shot",
        "description": "Use a suitable long-range weapon and elevation, with Cover and a route out if the enemy approaches. Crack Shot removes Disadvantage from firing at long range, but not from unrelated sources. Plan where you can remain stationary without losing your line of sight."
      },
      {
        "title": "Use Steady Aim when you can stay put",
        "description": "Activate it at the start of your turn only when you can afford movement speed 0 until your next turn. Its accuracy bonus and additional damage apply to the next qualifying ranged attack, with the additional damage limited to once per turn. A turn spent relocating may set up several better shots later."
      },
      {
        "title": "Choose observation tools",
        "description": "If equipped, Targeting Visor helps against a priority target; the Adaptive Camouflage Cloak can conceal a static position but can fail after firing. A Spotter Droid or Wall-Penetrating Scanners can gather information. Seeing a target does not automatically mean you can fire through the obstruction."
      },
      {
        "title": "Anticipate movement",
        "description": "At Level 7, Sniper’s Hide helps preserve concealment at distance; Trick Shot at Level 9 can reach a target around Cover at Disadvantage. From Level 13, Overwatch lets you threaten movement in a cone. Use it when a likely enemy movement is worth giving up your immediate Action. Warn allies if a threat closes on your position."
      }
    ]
  },
  "powertech": {
    "summary": "Customizable companion and flexible equipment; build a droid that complements the party.",
    "sections": [
      {
        "title": "Pick a role before assigning Slots",
        "description": "Light Chassis suits scouting and mobility, Medium can support technology tasks, and Heavy is a natural combat platform. Only Heavy may carry High Recoil weapons. Weapon and armor plating Slots compete with other equipment, so choose according to the mission rather than maximizing every statistic."
      },
      {
        "title": "Coordinate both units",
        "description": "Command the Companion Droid as a Bonus Action. As part of that command, either you or the droid may activate one equipped Gadget. Position the droid where its movement, equipment and skills matter without needlessly exposing it or blocking allies."
      },
      {
        "title": "Develop a complementary toolkit",
        "description": "Choose the droid’s skill proficiencies and later ASIs with its role in mind. At Level 7 it gains Shields at the start of combat; at Level 9 its chassis grants a specialized upgrade. Do not rely solely on its weapon damage if the party needs reconnaissance or technical support."
      },
      {
        "title": "Plan for upgrades and attrition",
        "description": "From Level 13, Enhanced Uplink allows two droids commanded by the same Bonus Action, with available Gadget Slots divided between them. Two complementary roles can be useful, but do not assume each gets the full Slot budget. Track Gadget uses and your own HP and equipment as well as the droids’ condition."
      }
    ]
  },
  "mercenary": {
    "summary": "Escalating arsenal power; control Heat instead of simply maximizing it.",
    "sections": [
      {
        "title": "Choose Arsenal Abilities for the mission",
        "description": "Use ranged attacks and selected Arsenal Abilities to suit the target. Magnetic Imploder can group enemies, Magnetic Exploder can scatter them, and Railgun rewards a useful line of targets. Rocket Punch gives a close-range approach. Check affected areas and avoid unnecessary friendly fire."
      },
      {
        "title": "Use Heat as a resource",
        "description": "Heat vents by 5 at the start of each turn. Some Arsenal effects become stronger at higher Heat. Alternate ordinary attacks with Heat-generating abilities so you can still use the arsenal when needed. Do not mistake low Heat for wasted potential if several encounters remain."
      },
      {
        "title": "Know the danger thresholds",
        "description": "Before Level 13, above 80 Heat causes self-damage at the start of the turn, above 90 increases it, and reaching 100 disables abilities until Heat is reduced to 50 or lower. Reinforced Core increases the maximum, Overheat threshold and self-damage thresholds at Level 13. Track the current rules for your level."
      },
      {
        "title": "Commit when it will end the fight",
        "description": "Overdrive, if learned, can exploit high Heat for a short burst but generates even more Heat. Emergency Vent costs an Action and is available once per Long Rest; its initial area damage affects all creatures nearby, until Weaponized Venting at Level 10 makes it enemy-only. Save it for a meaningful recovery or offensive opportunity."
      }
    ]
  },
  "marauder": {
    "summary": "Explosive melee offense; spend limited Channel Hatred charges on fights that matter.",
    "sections": [
      {
        "title": "Commit when you can maintain contact",
        "description": "Channel Hatred costs a Bonus Action and a charge recovered on a Long Rest. Activate it when you can start attacking or expect to take damage, not when you are still several turns from the enemy. Before Level 10 it ends early if you finish a turn without attacking or taking damage."
      },
      {
        "title": "Convert Rage into momentum",
        "description": "While Channeling Hatred you immediately gain Rage, make an additional attack once per turn and have a wider Critical Hit range. Use vulnerable targets to create critical-hit or killing-blow triggers for your selected Hatred Abilities. Remember Rage decays at the end of each turn."
      },
      {
        "title": "Choose your triggered ability",
        "description": "Bloodthirst restores HP, Predation improves subsequent attacks, Frenzied Strike enables pursuit and Brutal Execution can frighten nearby enemies. While Channeling Hatred these four require no Action but share one activation per turn. Choose healing over extra damage when staying conscious matters more. Other selected abilities have their own costs and timing."
      },
      {
        "title": "Do not burn every charge early",
        "description": "Use normal attacks, Cover and allies when a fight does not warrant Channel Hatred. Choose mobility, protection or burst damage based on your weapon and Hatred selections. Retreat before your offensive window ends if continuing would leave you exposed without resources."
      }
    ]
  },
  "juggernaut": {
    "summary": "Temporary resilience, retaliation and forced engagement; hold the critical position.",
    "sections": [
      {
        "title": "Choose when to Channel Hatred",
        "description": "Activate before a dangerous engagement where Resistance to all damage can make a meaningful difference. Charges return on a Long Rest. Do not waste the duration moving toward unreachable opponents; the early termination rule applies if you fail to attack or take damage on a turn (with Level 10’s exception)."
      },
      {
        "title": "Use damage to fuel your response",
        "description": "Taking hits and landing Lightsaber strikes generates Rage. Use selected Hatred Abilities such as Master of Terror to reduce threats, Spiteful Rebuke to retaliate, or Crushing Blow to disrupt an enemy. Rage decays each turn, so spend it where it will help rather than hoarding indefinitely."
      },
      {
        "title": "Draw pressure away from allies",
        "description": "If learned, Contemptuous Taunt can compel a failed-save enemy to approach and attack you, while Executioner’s Grip can restrain an enemy and manipulate its position. Use Overwhelming Hatred to displace enemies or exploit nearby solid objects. Position where these effects help the team."
      },
      {
        "title": "Know when your protection ends",
        "description": "Resistance is not immunity, and it does not persist after Channel Hatred ends. Do not deliberately take damage merely to generate Rage if you could otherwise avoid it. Maintain an escape route and coordinate a handoff to another frontline character when your resources run low."
      }
    ]
  },
  "alchemist": {
    "summary": "Mutagenic companion, Force manipulation and complementary battlefield roles.",
    "sections": [
      {
        "title": "Design the Horror with a purpose",
        "description": "Choose Mutagenic Abilities and later Overloads to complement one another and your own Force Abilities. A Horror can specialize in damage, control or weakening enemies; check each mutation’s actual range, trigger and action cost rather than treating every option as a passive bonus."
      },
      {
        "title": "Coordinate your Bonus Action",
        "description": "Commanding your Horror requires a Bonus Action. Position it so that its abilities create an opening for you or a teammate, not just another attack. If using a mutation that moves, restrains or affects nearby enemies, plan the next allied action around that effect."
      },
      {
        "title": "Control your exposure",
        "description": "Recklessness trades AC for Force accuracy and save DCs, with consecutive uses escalating both. It also applies to attack rolls with personal Mutagenic Abilities where you have gained them through talents. Let the Horror engage a dangerous position while you keep Cover and avoid becoming an easy target."
      },
      {
        "title": "Plan the whole operation",
        "description": "The Horror gains mutation options at Levels 7, 10 and 13; choose Overloads for abilities you use often or new capabilities that fill gaps. Your Force Points remain finite. Keep a useful conventional or companion-based routine for low-resource encounters and conserve expensive Force effects for the decisive ones."
      }
    ]
  },
  "sorcerer": {
    "summary": "High-risk Force offense; commit overwhelming power when it can change the outcome.",
    "sections": [
      {
        "title": "Choose the opening carefully",
        "description": "Use Cover and attack from a position where enemies cannot all retaliate. Recklessness improves Force attacks and save DCs while lowering AC; successive uses compound the effects. Ask whether the extra accuracy is worth the additional exposure before escalating."
      },
      {
        "title": "Use Force Lightning against groups",
        "description": "Ionizing Potential adds damage and lets critical hits chain to another target within 60ft. Unlimited Power widens the Force critical range while Recklessness is active. From Level 13, Lightning Storm improves these chains. Choose targets with useful follow-up targets in reach, and follow the actual ability targeting rules."
      },
      {
        "title": "Overcharge only when it matters",
        "description": "Power Overcharge spends extra Force Points, up to Proficiency Bonus, for additional damage dice against one affected creature. Bounces do not apply that extra damage. Use it to remove a durable priority enemy before it can act rather than spending extra points on a target likely to fall anyway."
      },
      {
        "title": "Reserve something for the next fight",
        "description": "Force Points normally recover on a Long Rest. From Level 11, Through Power, I Gain Victory permits limited free casts of abilities costing 3 Force Points or fewer, without Overcharge, recovered on a Short Rest. Use ordinary attacks or cheaper effects when enough, and let Recklessness lapse when continued escalation would leave you exposed."
      }
    ]
  }
};

export const comingFrom5eGuide = "Already familiar with D&D or SW5e? You know most of the fundamentals. This guide focuses on what works differently in Blades & Blasters, rather than reteaching the d20 system.\n\n## Character Creation and Progression\n\n- Eight Classes, each with two Subclasses, spanning Levels 1–18. Choose your Subclass at Level 3.\n- At Levels 4, 8, 12, and 16, you gain **both an Ability Score Improvement and a Talent Point**. Talents specialize your Subclass mechanics.\n- Perception uses Intelligence, not Wisdom. Technology and Lore also use Intelligence, while Piloting uses Dexterity. Athletics covers physical movement and bodily control; there is no separate Acrobatics skill.\n- Characters begin with their Class's starting equipment and 1,500 credits.\n\nRead the Playstyle descriptions before choosing a Class or Subclass. Familiar character archetypes may have very different mechanics here.\n\n## Class Resources and the Force\n\nClasses have distinct resource economies. Force Abilities use Force Points rather than Spell Slots, so combat and utility abilities draw from the same pool. How you recover those points depends on your Class.\n\n| Class | Resource and playstyle |\n|---|---|\n| Jedi Knight | Builds Focus through successful attacks; can replenish Force Points. |\n| Jedi Consular | Manages Force Points and either Balance (Sage) or Focus and Impulse (Shadow). |\n| Trooper | Spends Energy Cells, recovered on a Short Rest. |\n| Smuggler | Regenerates Energy passively and through conventional attacks. |\n| Agent | Prepares Gadgets with limited uses, recovered on a Long Rest. |\n| Bounty Hunter | Uses Gadgets; the Powertech has a flexible Companion Droid, while the Mercenary manages Heat. |\n| Sith Warrior | Builds Rage through combat and uses limited Channel Hatred charges. |\n| Sith Inquisitor | Spends Force Points and trades defenses for power through Recklessness. |\n\nLearn how your own resources recover. Some characters excel in sustained engagements, while others are strongest when committing limited resources in a short burst. Unless specified otherwise, passive regeneration and venting occur at the end of your turn.\n\n## Tactical Combat\n\n**Exposure:** If an enemy sees you at any point during your turn, it can make ranged attacks against you using that exposed position until the start of your next turn. Range and Cover are determined from that position. Stepping out of a doorway to shoot and retreating behind a wall does not necessarily protect you from return fire.\n\n**Cover:** Half Cover grants +2 AC and +2 to saving throws against area effects. Three-Quarters Cover grants +4 to both. Obstructed line of sight is handled separately.\n\n**Environmental Destruction:** Terrain progresses from Healthy to Damaged to Destroyed. A damaging effect meeting its structural threshold advances one condition; twice the threshold advances two. Damage does not accumulate. Explosives and Lightsabers deal double damage to Cover; High Recoil weapons can damage Cover even on a miss.\n\n**Elevation:** Being at least 5ft above a target grants +1 to ranged attack rolls and +10ft range for applicable attacks, abilities and Gadgets. Standing from Prone costs 10ft of movement. Forced movement near ledges can be especially dangerous.\n\n**Friendly fire:** Area attacks affect allies as well as enemies unless stated otherwise.\n\n## Action Timing and Conditions\n\nAn ability that requires an Attack rather than an Action can replace an individual attack granted by Extra Attack. Reactions generally occur outside your own turn unless a feature explicitly allows otherwise.\n\nConditions do not necessarily work as they do in 5e. In particular:\n\n- **Stunned:** Attacks against the target automatically hit. Against a Boss, they instead have Advantage.\n- **Slowed:** −2 AC and no Bonus Actions.\n- **Frozen:** No movement or Reactions for its specified duration.\n- **Jammed:** Disables or impairs electronic weapons, Gadgets, Droids and vehicles.\n\nConsult the Rules Reference for the complete condition effects.\n\n## Equipment and Customization\n\nRead weapon properties before choosing your equipment. High Recoil weapons use Strength instead of Dexterity and can damage physical Cover on misses. Clumsy weapons struggle at close range; Loading requires a Bonus Action to reload; Double Strike attacks two different targets, not the same target twice.\n\nForce-sensitive characters choose a Lightsaber Stance that rewards a particular fighting style. Agents and Bounty Hunters choose Gadgets: Gadget Slots determine their active loadout, while Gadget Inventory determines their stored equipment.\n\nCredits remain important throughout a campaign. Weapons, armor, speeders and starships have limited Modification or Module Slots. Customization can grant new capabilities rather than just better statistics, and heavier personal equipment generally offers greater capacity.\n\n## Attrition and Collective Checks\n\nRecovering consciousness after reaching 0 HP normally incurs a stack of Exhaustion. Each stack imposes −2 to dice rolls; a Long Rest removes two stacks. Preventing incapacitation is important even when healing is available.\n\nLong Rests consume Supplies for their full benefits. Characters can carry five Supplies, with additional storage aboard starships. Major settlements and ports replenish Supplies. Plan recovery around your resources and the operation's objectives.\n\nCollective Skill Checks use the average of the participants' rolls, rounded up, rather than a majority of individual successes. Saving Throws remain individual.\n\n## Vehicles and Starships\n\nSpeeders offer transportation and operational customization without their own elaborate combat system. Their standard travel speed is 30 mph on rough terrain or 60 mph on roads, independent of chassis.\n\nStarship combat uses facing, turning allowances and weapon firing arcs. Frontal and Broadside weapons have restricted arcs, while Turreted weapons cost an additional Module Slot. Fighters are especially maneuverable; larger ships offer greater logistical and customization capabilities.\n\n## Approaching Your First Operation\n\nNot every enemy is meant to be defeated, and not every character is designed for sustained combat. Reconnaissance, infiltration, preparation and withdrawal can accomplish objectives more effectively than a firefight.\n\nStart with your Class and Subclass, your equipment, and the tactical differences above. Use the Rules Reference when familiar terms behave differently.\n\nThe Fall is an introductory Order 66 campaign for three to four Level 5 characters, designed to run for approximately five sessions.";
