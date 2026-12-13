import type { CharacterClass } from "./class-types";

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
          "Focus unlocks at level 2, starts at 0 and can increase to a maximum of 100. Gain 20 Focus when you land a hit while below 50 Focus, or 10 Focus when you land a hit while at or above 50 Focus. After combat, reduce Focus to 50 if above 50. Focus gains resolve after the attack. As a Free Action, exchange 20 Focus for one Force Point, up to your maximum.",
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
          "Focus unlocks at level 2, starts at 0 and can increase to a maximum of 100. Gain 20 Focus when you land a hit while below 50 Focus, or 10 Focus when you land a hit while at or above 50 Focus. After combat, reduce Focus to 50 if above 50. Focus gains resolve after the attack. As a Free Action, exchange 20 Focus for one Force Point, up to your maximum.",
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
        level: 7,
        name: "Adaptive Stance",
        description: "Whenever you complete a Short Rest, you may replace your selected Lightsaber Stance with another Lightsaber Stance.",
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
            description: "While above 50 Focus, when an attack targets you (even if it would otherwise miss), make a Dexterity saving throw against the attack roll. On a success, deflect the attack. While above 70 Focus, gain +2 to this saving throw; while above 90 Focus, gain +4 instead. This applies to both ranged and melee attacks. After successfully deflecting an attack, you may use your Reaction to make one attack against a target in range.",
            type: "passive",
          },
          {
            level: 3,
            name: "Defensive Ward",
            description: "As an Action, create a 5ft-radius Defensive Ward until the start of your next turn. Retain all Inner Stillness high-Focus benefits. You may attempt to deflect any incoming projectile, including missed attacks, whose path passes within the Ward by making a Dexterity saving throw against its attack roll. On a success, the projectile is deflected. You may spend 15 Focus to reflect a deflected projectile, making a proficient Dexterity-based ranged attack against a target within the projectile's original range; on a hit, it deals the projectile's original damage. Each projectile you reflect grants 5 Focus.",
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
        description: "On your turn, each time you make an attack that was not generated through Synergy, you may activate one Action or Bonus Action Force Ability without using its Action or Bonus Action. All other requirements, costs and charge-up periods still apply. This can occur once per attack. Attacks generated by a Force Ability activated through Synergy cannot themselves trigger Synergy.",
        type: "passive",
      },
      {
        level: 6,
        name: "There is no Emotion, There is Peace",
        description: "Choose a Force Ability and use its normal action cost to begin Concentrating. If you maintain Concentration until the start of your next turn, the ability activates without requiring an additional Action. When it activates, spend its Force Point cost and choose one: double its range; double one damage or healing roll; or add one additional target.",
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
          description: "Gain +10 Balance after a Lightsaber hit resolves. Lose 5 Balance per Force Point spent after the Force Ability resolves; determine its benefits using the pre-activation Balance. Balance ranges from 0 to 100 and begins at 50.",
          maxValue: 100,
          recharge: "Gained in combat",
        },
        features: [
          {
            level: 3,
            name: "Balance Thresholds",
            description:
              "86–100: Downgrade Lightsaber damage by two die sizes. Double targets and range of all Force Abilities (including multi-target and area effects; a Self ability can also affect an ally within 30ft), gain +3 to Force Ability modifier.\n\n71–85: Downgrade Lightsaber damage by one die size. Gain +2 to Force Ability modifier.\n\n56–70: Increase Force Ability damage by 1d6.\n\n45–55: Become Centered, gaining 1 Force Point per round while in combat.\n\n30–44: Deal an additional 1d4 damage on Lightsaber hits.\n\n15–29: Double the Force Point cost of all abilities. Gain +2 to hit with Lightsabers.\n\n0–14: Lose the ability to use Force Abilities. Gain +2 to Dexterity saving throws and Saber Ward for free. Gain +3 to hit and to damage for Lightsabers.",
            type: "passive",
          },
		  {
            level: 3,
            name: "One with the Force",
            description: "On a Short Rest, recover Force Points equal to one-third of your level, rounded down, without exceeding half your maximum Force Points (rounded down).",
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
            description: "As a Free Action, toggle Balanced Spirit on or off. While active, lose 10 Balance per Force Point spent after the ability resolves and gain 15 Balance after a Lightsaber hit resolves, instead of the normal Balance changes.",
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
            description: "Blanken Mind (2 Focus): As an Action, alter a creature's memories from the past 15 minutes and prevent it from forming new memories for up to 15 minutes. The target may make a Wisdom saving throw to resist; on a Critical Failure, the intended effect succeeds, but the target also loses its memories from the 15 minutes immediately preceding the normal memory alteration window.\n\nCloak of Shadows (3 Focus): As an Action, become Invisible for one minute. Attacking or using an ability ends this effect.\n\nGhost (1 Focus): As a Bonus Action, for one minute you may move through enemy spaces without provoking Opportunity Attacks.\n\nDampened Field (1 Focus): As an Action, silence all sound within 5ft of you for one minute.\n\nShroud Minds (2 Focus): As an Action, up to three enemies within 10ft must make a Wisdom saving throw. On a failure, they become Disoriented for three turns. At the start of each of their turns, they may repeat the saving throw, ending the condition on a success.",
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
            description: "While Impulse is greater than Focus, you may Concentrate on two abilities at the same time. If this requirement ceases to be met, you may maintain both existing abilities until the start of your next turn, then end one if the requirement remains unmet.",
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
        description: "Gain 3 Gadget Slots and a Gadget Inventory of 3. Whenever you complete a Short Rest, you may replace your selected Fighting Style with another Fighting Style available to Troopers.",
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
            description: "Select two Specialized Shots. Specialized Shots modify existing ranged weapon attacks and require no additional Action. Only one may modify an attack; attacks generated by Specialized Shots cannot themselves use Specialized Shots. Select two additional shots at levels 7, 10, and 15.",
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
            description: "As a Bonus Action, spend 2 Energy Cells to gain 10 Shields. Overcharge (4 EC): Gain 20 Shields. Your maximum Shields from all sources are equal to ten times your character level. Shields gained through Vanguard abilities accumulate up to this maximum. Any Shields gained above this maximum are lost.",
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
            description: "Once per turn after making an attack, you may use one Vanguard Ability (including Shield Charge) without using its normal Action or Bonus Action. Alternatively, reserve this benefit for Riot Strike: before the start of your next turn, you may activate Riot Strike once when its normal triggering conditions are met without using your Reaction. You can have only one such reservation at a time. You still pay the Energy Cell cost. This does not apply to Overcharges.",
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
          { id: "explosive-pulse", name: "Explosive Pulse", cost: "2 EC", actionType: "Action", description: "Requires at least 1 Shield. Lose all of your Shields. Creatures within 5ft take damage equal to the Shields lost, with a Dexterity saving throw for half damage.", overcharge: "3 EC: Increase radius to 10ft." },
          { id: "leeching-blast", name: "Leeching Blast", cost: "5 EC", actionType: "Action", description: "Creatures in a 30ft cone make a Strength saving throw. On a failure, remove up to 20 Shields from each target; gain Shields equal to half the total removed.", overcharge: "8 EC: Gain the full amount stripped." },
          { id: "divert-energy", name: "Divert Energy", cost: "2 EC", actionType: "Bonus Action", description: "Requires at least 5 Shields. Lose 5 Shields and cause your next attack to deal an additional 10 damage.", overcharge: "4 EC: On a hit with that attack, leech up to 10 Shields from its target." },
          { id: "neural-jolt", name: "Neural Jolt", cost: "3 EC", actionType: "Action", description: "Your next attack forces the target to make a Wisdom saving throw. On a failure, it must attack you on its next turn if able. If that attack misses, gain 10 Shields.", overcharge: "6 EC: Grant a 5ft radius to the effect." },
          { id: "ion-pulse", name: "Ion Pulse", cost: "2 EC", actionType: "Action", description: "Requires at least 10 Shields. Lose 10 Shields. All targets within 5ft must make an Intelligence saving throw. On a failure, their weapons become Jammed until the start of your next turn. Vibroweapons deal half damage while Jammed; droids take 1d6 damage.", overcharge: "6 EC: Increase radius to 10ft." },
          { id: "shield-pulse", name: "Shield Pulse", cost: "3 EC", actionType: "Action", description: "Requires at least 1 Shield. Lose all of your Shields. Allies within 30ft gain Light Cover for two turns.", overcharge: "5 EC: Grant Heavy Cover." },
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
            description: "When an enemy misses you with an attack, you may spend 15 Energy to make one attack with your main-hand weapon against it. On a hit, gain +1 AC until the start of your next turn. This bonus stacks with itself. This requires no Reaction and may be used alongside Fastest Hand Alive.",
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
            description: "When an enemy within 30ft makes an attack, you may use your Reaction and spend 20 Energy to impose Disadvantage on that attack. If it misses, make one attack with your main-hand weapon against that enemy. This may be used alongside Quick Turnaround, but not Fastest Hand Alive.",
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
        playstyle: "The Scoundrel specializes in dirty fighting through Presents, which can be planted on enemies and detonated when they subsequently take damage from another source.\n\nYour abilities reward planning and coordination. Plant a Present on a priority target before an ally attacks it, exploit groups of enemies vulnerable to area effects, or select effects that disrupt an enemy at a particularly inconvenient moment.\n\nUnlike a conventional offensive specialist, you may spend part of your turn establishing an effect that will only become valuable later. Consider both the placement of your Presents and the timing of their detonation.\n\nAs your abilities develop, you gain increasingly powerful ways to modify and combine Presents. Careful Energy management allows you to maintain a steady supply of tricks throughout an engagement.",
        chooseIf: "Dirty fighting, delayed effects, explosive combinations, creative tactics, and coordinating attacks with allies.",
        parentClass: "smuggler",
        description:
          "Scoundrels are dirty fighters who plant explosive 'presents' on their enemies. Each present detonates when the target takes damage from another source, creating devastating chain reactions.",
        features: [

          {
            level: 3,
            name: "Present in Your Pocket",
            description: "In place of one melee attack, pay the Present’s Energy cost and make a melee attack roll. On a hit, plant the Present for 10 minutes. You may plant any number on a creature. When the target takes damage from another source, all planted Presents detonate automatically with no additional action or cost. The GM adjudicates discovery and removal.",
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
          { id: "icecube", name: "Icecube", cost: "30 Energy", description: "Plant a cryobomb. Deals 2d6 damage and forces a Constitution saving throw or the target is Frozen for one turn; all enemies gain Advantage on attacks against it for that duration." },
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
        description: "Gain 1 Gadget Slot per Agent level. Regain all Gadget uses on a Long Rest. You may swap equipped Gadgets during a Long Rest or after one hour of downtime with access to your stored Gadget Inventory, within your available Gadget Slots.",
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
            description: "Double your Gadget Inventory. Gain a Companion Droid that you may command as a Bonus Action. When you command it, either you or the droid may activate one equipped Gadget as part of that Bonus Action. Your Companion Droid gains 1 Gadget Slot per Bounty Hunter level. It may carry a weapon for 3 Gadget Slots; only a Heavy Chassis may carry weapons with High Recoil. It may spend up to 3 Gadget Slots on armor plating, gaining +1 AC per slot. Choose two skill proficiencies for it. Whenever you gain an Ability Score Improvement, your Companion Droid gains one as well. Choose its chassis below. The Droid acts on your turn only when commanded, with its movement and either one Action or one Bonus Action total (the Gadget activation above counts toward this allowance if performed by the Droid). Its HP scales with its chassis HP die and Constitution modifier per level; it is proficient in its actions, using your Proficiency Bonus. Its Gadget Inventory equals its separate Gadget Slot allocation, independent of yours. A Long Rest with full recovery restores its HP; a destroyed Droid takes one week to repair.",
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
            description: "You may control two Companion Droids. Both may be commanded with the same Bonus Action. Divide the separate Droid Gadget Slots and Inventory between them as you choose; your own allocation is unaffected.",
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
            "Maximum Heat is 100. At the start of each of your turns, take 1d8 self-damage while above 80 Heat, or 2d8 while above 90 Heat, then vent 5 Heat. At 100 Heat, your abilities are disabled until Heat is reduced to 50 or lower, except Emergency Vent. Determine Arsenal Ability benefits before activation; generate Heat after it resolves.",
          maxValue: 100,
          recharge: "Passive venting (5/turn)",
        },
        features: [
          {
            level: 3,
            name: "Emergency Vent",
            description: "As an Action, once per Long Rest, even while Overheated, vent 50 Heat and deal 2d6 damage to every creature within 10ft.",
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
          { id: "railgun", name: "Railgun", heatCost: 20, description: "Fire a bolt in a 5ft wide, 30ft long line, making a separate attack roll against each target in the line. Deals 1d10 damage per hit. The bolt stops when it misses or if it impacts into Total Cover.", tier50: "2d8.", tier70: "10ft wide." },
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
        description: "Begin at 0 Rage. At the end of each of your turns, lose 10 Rage. Gain 20 Rage when you hit with a Lightsaber attack and 10 Rage when you are hit by an attack. Resolve triggered Rage gains after the attack. Rage resets to 0 when combat ends. Maximum Rage is 8 × your Constitution score.",
        maxValue: "8 × Constitution score",
        recharge: "Combat",
      },
      {
        name: "Channel Hatred",
        description: "Gain 1 Channel Hatred charge at levels 3, 5, 7, 9, 11, 13, 15, and 17. As a Bonus Action, expend 1 charge to begin Channeling Hatred for up to 1 minute. It ends early if you complete a turn without making an attack or taking damage.",
        maxValue: "1 charge per odd level from 3 through 17 (maximum 8)",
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
            description: "When you activate Channel Hatred, immediately gain 40 Rage, up to your maximum Rage. While Channeling Hatred, once per turn when you make an attack, make one additional attack. Increase your Critical Hit range by 1. Brutal Execution, Frenzied Strike, Bloodthirst, and Predation share a limit of one activation per turn.",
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
          { id: "brutal-execution", name: "Brutal Execution", rageCost: 40, actionType: "Free Action", description: "When you land a Critical Hit or reduce a creature to 0 HP, all enemies within 10ft of you must succeed on a Wisdom saving throw or become Frightened for one turn. This shares a limit of one activation per turn with the other three triggered Hatred Abilities." },
          { id: "frenzied-strike", name: "Frenzied Strike", rageCost: 40, actionType: "Free Action", description: "When you land a Critical Hit or reduce a creature to 0 HP, move up to 30ft without provoking Opportunity Attacks. Your next attack has Advantage. This shares a limit of one activation per turn with the other three triggered Hatred Abilities." },
          { id: "bloodthirst", name: "Bloodthirst", rageCost: 40, actionType: "Free Action", description: "When you land a Critical Hit or reduce a creature to 0 HP, regain HP equal to half the damage rolled. This shares a limit of one activation per turn with the other three triggered Hatred Abilities." },
          { id: "crippling-slash", name: "Crippling Slash", rageCost: 40, actionType: "Free Action", description: "On your next hit, reduce the target's movement speed to 0 for one turn and deal an additional 1d8 damage." },
          { id: "predation", name: "Predation", rageCost: 40, actionType: "Free Action", description: "When you land a Critical Hit or reduce a creature to 0 HP, your attacks deal an additional 1d8 damage for two turns. Reapplication refreshes duration without stacking. This shares a limit of one activation per turn with the other three triggered Hatred Abilities." },
          { id: "whirling-frenzy", name: "Whirling Frenzy", rageCost: 60, actionType: "Action", description: "Make one Lightsaber attack against each enemy within 5ft of you." },
          { id: "cloak-of-pain", name: "Cloak of Pain", rageCost: 60, actionType: "Bonus Action", description: "For two turns, whenever you take damage, deal 1d6 damage to all enemies within 5ft of you." },
          { id: "undying-rage", name: "Undying Rage", rageCost: 110, actionType: "Bonus Action", description: "For two turns, you cannot be reduced below 1 HP." },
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
            description: "While Channeling Hatred, gain Resistance 6.",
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
          { id: "pain-upon-pain", name: "Pain upon Pain", rageCost: 40, actionType: "Free Action", description: "Once per round, after taking damage equal to more than 1/10th of your maximum HP during that round, deal 1d8 damage to all enemies within 10ft of you." },
          { id: "master-of-terror", name: "Master of Terror", rageCost: 40, actionType: "Reaction", description: "When you take damage, force up to three enemies within 10ft to make a Wisdom saving throw. On a failure, they have Disadvantage on attacks against you until the start of your next turn." },
          { id: "contemptuous-taunt", name: "Contemptuous Taunt", rageCost: 40, actionType: "Bonus Action", description: "Force an enemy within 30ft to make a Wisdom saving throw. On a failure, until the end of its turn it must spend its full movement moving toward you and attack you when it reaches you." },
          { id: "implacable-advance", name: "Implacable Advance", rageCost: 60, actionType: "Action", description: "For one turn, your movement speed cannot be reduced, you ignore Difficult Terrain, and you cannot be knocked Prone. Make one Lightsaber attack against each enemy you pass within 5ft of." },
          { id: "spiteful-rebuke", name: "Spiteful Rebuke", rageCost: 60, actionType: "Reaction", description: "When you take damage, make one attack with Advantage." },
          { id: "crushing-blow", name: "Crushing Blow", rageCost: 80, actionType: "Action", description: "After hitting with a Lightsaber attack, deal an additional 2d8 damage and force the target to make a Constitution saving throw. On a failure, it becomes Stunned for two turns." },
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
        description: "As a Free Action once per turn, sacrifice 2 AC until the end of your next turn. Gain +2 to Force Ability attack rolls and +1 to Force Ability save DCs. If you use Recklessness again on the following turn, increase both the penalty and bonuses by the same amounts, stacking with each consecutive use.",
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
        description: "Once on your own turn when you deal ability damage, choose one target you damaged with an ability on your previous turn (including damage from this feature). This cannot activate again during the same turn. Deal additional damage to that target equal to half the highest single damage instance you dealt this turn, rounded down.",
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
              "Using the dark side of the Force, create an Alchemical Horror completely under your control that may be commanded as a Bonus Action. It has the following base stats: HP 1d12 + Constitution modifier per level, movement 30ft, AC 12, STR 16, DEX 14, CON 16, WIS 6, INT 8, CHA 10. The Horror acts on your turn only when commanded, with movement and either one Action or one Bonus Action. It is proficient in its actions, using your Proficiency Bonus. A Long Rest with full recovery restores its HP. If destroyed, it takes one week to regenerate. Upon creation, choose two Mutagenic Abilities from the pool below. If a Talent grants you personal Mutagenic Abilities, you may choose a Mutagenic Overload instead of a new ability if you already possess its underlying personal ability. You cannot select Weirdling for yourself. Recklessness also applies to attack rolls made with your personal Mutagenic Abilities.",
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
            description: "As a Bonus Action during combat only, transfer health between yourself and the Horror within 30ft at a ratio of 4 HP lost for 1 HP transferred.",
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
              "Force Lightning gains an additional +2 damage. Critical Hits cause Force Lightning to bounce to another target within 60ft of the original target, making a new attack roll against them. Bounces do not apply Power Overcharge. This chain may continue indefinitely; only bounce to a previously affected target if no other suitable previously unaffected target is in range.",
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
              "When using a damaging Force Ability, you may spend additional Force Points up to your Proficiency Bonus. For each additional Force Point spent beyond the base cost, deal an additional 1d10 damage to one affected creature. These additional dice apply once, to the first damage instance against one affected creature, and are part of the ability’s damage roll. They do not repeat on later ticks, attacks, or targets.",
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
