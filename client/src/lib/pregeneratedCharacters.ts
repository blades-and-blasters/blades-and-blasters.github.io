// Level 5 example builds from the prepared v0.3.29 character reference.
// These are fixed examples, not a character builder or a new character-creation rule.
export interface PregenSection { title: string; lines: string[] }
export interface PregeneratedCharacter {
  id: string; name: string; className: string; subclass: string; concept: string;
  hp: number; ac: number; initiative: number; speed: number;
  scores: number[]; details: string[]; sections: PregenSection[];
}
export const pregenNotes = "All characters are level 5, PB +3, full HP, zero Exhaustion, no current conditions. Fixed example starting array 16, 15, 14, 13, 12, 10 (possible 4d6-drop-lowest outcomes, not a new character-creation rule); each spends its level 4 ASI and one Tier 1 Talent. HP uses maximum first die, rounded-up average thereafter. Starting packages and 1,500 credits only; no assumed campaign earnings or mods. Supplies assumed fully resupplied (5 per character). Field Kit includes Commlink, Flashlight, 50ft Fibercord, Bacta Patch and normal clothes. Each purchased Bacta Patch is additional to that one. Conditional bonuses are not baked into ordinary attacks or Initiative. Soresu and Charming Rogue are included in listed base AC. Companion commands, HP and proficiency, offhand attacks, Gadget saves and recovery follow the current core and class rules. Sniper optionally receives a loaned rifle from GM, not bought from starting funds. Sith characters are faction-neutral concepts and may need a different campaign premise than The Fall.";
export const pregeneratedCharacters: PregeneratedCharacter[] = [
  {
    "id": "sentinel",
    "name": "Taren Voss",
    "className": "Jedi Knight",
    "subclass": "Sentinel",
    "concept": "A Jedi courier who guides stranded travelers through contested territory.",
    "hp": 44,
    "ac": 15,
    "initiative": 4,
    "speed": 50,
    "scores": [
      12,
      18,
      14,
      13,
      15,
      10
    ],
    "details": [
      "Starting array: 12, 16, 14, 13, 15, 10 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +1; DEX +7; CON +2; INT +1; WIS +5; CHA +0",
      "**Skills:** Athletics +4; Perception +4",
      "**Resources:** FP 5/5; Focus 0/100",
      "**Ability resolution:** Force attack +5; DC 13 (WIS)",
      "**Starting gear:** Lightsaber, Mesh Armor, Binoculars; Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Lightsaber: +7 to hit; 1d8+4 / 1d10+4 (2H); 5ft reach; Versatile, Melting, Finesse, Luminous"
        ]
      },
      {
        "title": "Ataru",
        "lines": [
          "Whenever you hit with a Lightsaber attack on your turn, gain 5ft of movement for that turn. If you have moved at least 20ft using your movement before making a Lightsaber attack, the first such attack to hit on that turn deals an additional 1d6 damage."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "Gain 10ft of movement."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Close using movement, land two saber attacks, then choose Dance of Blades or Agile Ward. Move at least 20ft before the first hit to activate Ataru. Build Focus before spending it."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Focus (L2).** Focus unlocks at level 2, starts at 0 and can increase to a maximum of 100. Gain 20 Focus when you land a hit while below 50 Focus, or 10 Focus when you land a hit while at or above 50 Focus. After combat, reduce Focus to 50 if above 50. Focus gains resolve after the attack. As a Free Action, exchange 20 Focus for one Force Point, up to your maximum.",
          "",
          "**Extra Attack (L5).** You can attack twice whenever you take the Attack action.",
          "",
          "**Flow State (L3).** When above 50 Focus, gain +1 to attack rolls and +1 to Dexterity saving throws. When above 70 Focus, gain +2 to attack rolls and +2 to Dexterity saving throws. When above 90 Focus, gain +3 to attack rolls and +3 to Dexterity saving throws.",
          "",
          "**Mobility Training (L3).** Gain 10ft of movement. You may Disengage or Dash as a Bonus Action.",
          "",
          "**Agile Ward (L3).** After moving at least 20ft, you may spend 10 Focus as a Bonus Action to activate Agile Ward until the start of your next turn. Whenever a blaster attack targets you during this time, make a Dexterity saving throw against the attack roll. On a success, deflect the attack. You may then make a Dexterity-based ranged attack against a target within the original weapon's range; on a hit, it takes the attack's original damage.",
          "",
          "**Dance of Blades (L3).** As a Bonus Action, make one additional Lightsaber attack."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Force Leap** — Cost: 1 Force Point; Timing: Bonus Action; Range: Self",
          "Jump up to 20ft as a Bonus Action without spending normal movement.",
          "",
          "**Saber Throw** — Cost: 1 Force Point; Timing: Attack; Range: 30ft",
          "Make a normal Lightsaber attack against a target within 30ft. If the attack misses, you may redirect the Lightsaber to a second target within range and make another attack. Afterward, the Lightsaber returns to your hand. These count as Lightsaber attacks for all rules and resource effects. A Versatile Lightsaber uses its one-handed damage die for these attacks.",
          "",
          "**Push / Pull** — Cost: 1 Force Point; Timing: Action; Range: 60ft",
          "Push or pull an object weighing up to 20 lbs up to 30ft. If the object impacts a creature, that creature must make a Strength saving throw or take 1d6 damage.",
          "",
          "**Force Healing** — Cost: Variable Force Points; Timing: Action; Range: Touch",
          "Touch a creature and spend any number of Force Points. The target regains 1d4 HP per Force Point spent.",
          "",
          "**Energy Absorption** — Cost: 1 Force Point; Timing: Reaction; Range: Self",
          "When you would take damage, use your Reaction to gain Resistance 5 against that damage instance."
        ]
      }
    ]
  },
  {
    "id": "guardian",
    "name": "Mira Kess",
    "className": "Jedi Knight",
    "subclass": "Guardian",
    "concept": "A temple escort who refuses to leave civilians behind.",
    "hp": 44,
    "ac": 16,
    "initiative": 4,
    "speed": 30,
    "scores": [
      12,
      18,
      15,
      10,
      14,
      13
    ],
    "details": [
      "Starting array: 12, 16, 15, 10, 14, 13 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +1; DEX +7; CON +2; INT +0; WIS +5; CHA +1",
      "**Skills:** Insight +5; Perception +3",
      "**Resources:** FP 5/5; Focus 0/100; Soresu AC 17 after moving <=10ft on turn",
      "**Ability resolution:** Force attack +5; DC 13 (WIS)",
      "**Starting gear:** Lightsaber, Mesh Armor, Medical Kit; Field Kit.",
      "**Purchases:** Bacta Autoinjector (750 cr); **remaining credits:** 750."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Lightsaber: +7 to hit; 1d8+4 / 1d10+4 (2H); 5ft reach; Versatile, Melting, Finesse, Luminous"
        ]
      },
      {
        "title": "Soresu",
        "lines": [
          "While wielding a Lightsaber, gain +1 AC. If you move no more than 10ft during your turn, gain an additional +1 AC until the start of your next turn."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "If you do not move during your turn, gain Defensive Ward for free until the start of your next turn."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Stand between allies and blaster fire. Stay stationary to gain Defensive Ward via talent without giving up attacks. Build Focus above 50 to unlock Inner Stillness; reserve reflections for consequential shots."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Focus (L2).** Focus unlocks at level 2, starts at 0 and can increase to a maximum of 100. Gain 20 Focus when you land a hit while below 50 Focus, or 10 Focus when you land a hit while at or above 50 Focus. After combat, reduce Focus to 50 if above 50. Focus gains resolve after the attack. As a Free Action, exchange 20 Focus for one Force Point, up to your maximum.",
          "",
          "**Extra Attack (L5).** You can attack twice whenever you take the Attack action.",
          "",
          "**Inner Stillness (L3).** While above 50 Focus, when an attack targets you (even if it would otherwise miss), make a Dexterity saving throw against the attack roll. On a success, deflect the attack. While above 70 Focus, gain +2 to this saving throw; while above 90 Focus, gain +4 instead. This applies to both ranged and melee attacks. After successfully deflecting an attack, you may use your Reaction to make one attack against a target in range.",
          "",
          "**Defensive Ward (L3).** As an Action, create a 5ft-radius Defensive Ward until the start of your next turn. Retain all Inner Stillness high-Focus benefits. You may attempt to deflect any incoming projectile, including missed attacks, whose path passes within the Ward by making a Dexterity saving throw against its attack roll. On a success, the projectile is deflected. You may spend 15 Focus to reflect a deflected projectile, making a proficient Dexterity-based ranged attack against a target within the projectile's original range; on a hit, it deals the projectile's original damage. Each projectile you reflect grants 5 Focus."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Force Healing** — Cost: Variable Force Points; Timing: Action; Range: Touch",
          "Touch a creature and spend any number of Force Points. The target regains 1d4 HP per Force Point spent.",
          "",
          "**Saber Throw** — Cost: 1 Force Point; Timing: Attack; Range: 30ft",
          "Make a normal Lightsaber attack against a target within 30ft. If the attack misses, you may redirect the Lightsaber to a second target within range and make another attack. Afterward, the Lightsaber returns to your hand. These count as Lightsaber attacks for all rules and resource effects. A Versatile Lightsaber uses its one-handed damage die for these attacks.",
          "",
          "**Force Shove** — Cost: 2 Force Points; Timing: Action; Range: 30ft",
          "Push or pull an object weighing up to 200 lbs or a Medium creature up to 15ft. If you target a creature, it must make a Strength saving throw. On a failure, it takes 4d6 damage and is moved 15ft. On a success, it takes half damage and is not moved.",
          "",
          "**Energy Absorption** — Cost: 1 Force Point; Timing: Reaction; Range: Self",
          "When you would take damage, use your Reaction to gain Resistance 5 against that damage instance.",
          "",
          "**Battle Precognition** — Cost: 1 Force Point; Timing: Bonus Action; Range: 300ft",
          "Choose up to three visible creatures. The GM tells you their current intended movement, target, and Action for their next turn. Their intentions may change if circumstances materially change before they act."
        ]
      }
    ]
  },
  {
    "id": "sage",
    "name": "Elen Rho",
    "className": "Jedi Consular",
    "subclass": "Sage",
    "concept": "A researcher and field negotiator who uses the Force to solve more than fights.",
    "hp": 33,
    "ac": 15,
    "initiative": 2,
    "speed": 30,
    "scores": [
      10,
      14,
      13,
      15,
      18,
      12
    ],
    "details": [
      "Starting array: 10, 14, 13, 15, 16, 12 (STR/DEX/CON/INT/WIS/CHA). ASI: WIS +2.",
      "**Saving throws:** STR +0; DEX +5; CON +1; INT +2; WIS +7; CHA +1",
      "**Skills:** Lore +5; Persuasion +7; Wise Negotiator: may use WIS for CHA checks.",
      "**Resources:** FP 10/10; Balance 50/100",
      "**Ability resolution:** Force attack +7; DC 15 (WIS)",
      "**Starting gear:** Lightsaber, Advanced Combat Suit, Medical Kit; Field Kit.",
      "**Purchases:** Bacta Autoinjector (750 cr); **remaining credits:** 750."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Lightsaber: +5 to hit; 1d8+2 / 1d10+2 (2H); 5ft reach; Versatile, Melting, Finesse, Luminous"
        ]
      },
      {
        "title": "Niman",
        "lines": [
          "After using a Force Ability that expends at least one Force Point, gain +2 to your next Lightsaber attack roll. After hitting with a Lightsaber attack, increase the range of your next Force Ability by 10ft. Each benefit expires at the end of your next turn and does not stack with itself."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "While Centered and in combat, gain 1 additional Force Point at the start of each of your turns."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Start at Balance 50; a saber hit adds 10, spending 2 FP removes 10. Use Synergy to pair attacks with Force abilities; centered regeneration rewards planning. Below 40, use Extra Attack instead of Synergy."
        ]
      },
      {
        "title": "Balance",
        "lines": [
          "Gain +10 Balance after a Lightsaber hit resolves. Lose 5 Balance per Force Point spent after the Force Ability resolves; determine its benefits using the pre-activation Balance. Balance ranges from 0 to 100 and begins at 50."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Wise Negotiator (L1).** You may use Wisdom instead of Charisma for Charisma skill checks.",
          "",
          "**Saber Ward (L2).** As an Action, until the start of your next turn, you may attempt to deflect incoming blaster attacks by making a Dexterity saving throw against each attack roll. On a success, you take no damage from that attack.",
          "",
          "**Synergy (L5).** On your turn, each time you make an attack that was not generated through Synergy, you may activate one Action or Bonus Action Force Ability without using its Action or Bonus Action. All other requirements, costs and charge-up periods still apply. This can occur once per attack. Attacks generated by a Force Ability activated through Synergy cannot themselves trigger Synergy.",
          "",
          "**Balance Thresholds (L3).** 86–100: Downgrade Lightsaber damage by two die sizes. Double targets and range of all Force Abilities (including multi-target and area effects; a Self ability can also affect an ally within 30ft), gain +3 to Force Ability modifier.",
          "",
          "71–85: Downgrade Lightsaber damage by one die size. Gain +2 to Force Ability modifier.",
          "",
          "56–70: Increase Force Ability damage by 1d6.",
          "",
          "45–55: Become Centered, gaining 1 Force Point per round while in combat.",
          "",
          "30–44: Deal an additional 1d4 damage on Lightsaber hits.",
          "",
          "15–29: Double the Force Point cost of all abilities. Gain +2 to hit with Lightsabers.",
          "",
          "0–14: Lose the ability to use Force Abilities. Gain +2 to Dexterity saving throws and Saber Ward for free. Gain +3 to hit and to damage for Lightsabers.",
          "",
          "**One with the Force (L3).** On a Short Rest, recover Force Points equal to one-third of your level, rounded down, without exceeding half your maximum Force Points (rounded down).",
          "",
          "**Restorative Balance (L5).** While below 40 Balance, gain Extra Attack but lose the effects of Synergy."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Force Healing** — Cost: Variable Force Points; Timing: Action; Range: Touch",
          "Touch a creature and spend any number of Force Points. The target regains 1d4 HP per Force Point spent.",
          "",
          "**Force Shove** — Cost: 2 Force Points; Timing: Action; Range: 30ft",
          "Push or pull an object weighing up to 200 lbs or a Medium creature up to 15ft. If you target a creature, it must make a Strength saving throw. On a failure, it takes 4d6 damage and is moved 15ft. On a success, it takes half damage and is not moved.",
          "",
          "**Saber Throw** — Cost: 1 Force Point; Timing: Attack; Range: 30ft",
          "Make a normal Lightsaber attack against a target within 30ft. If the attack misses, you may redirect the Lightsaber to a second target within range and make another attack. Afterward, the Lightsaber returns to your hand. These count as Lightsaber attacks for all rules and resource effects. A Versatile Lightsaber uses its one-handed damage die for these attacks.",
          "",
          "**Force Leap** — Cost: 1 Force Point; Timing: Bonus Action; Range: Self",
          "Jump up to 20ft as a Bonus Action without spending normal movement.",
          "",
          "**Battle Precognition** — Cost: 1 Force Point; Timing: Bonus Action; Range: 300ft",
          "Choose up to three visible creatures. The GM tells you their current intended movement, target, and Action for their next turn. Their intentions may change if circumstances materially change before they act.",
          "",
          "**Mind Trick** — Cost: 1 Force Point; Timing: Action; Range: Touch/Close",
          "The target makes a Wisdom saving throw. On a success, it becomes aware of your attempt. On a failure, you gain Advantage on Charisma checks against it for one minute.",
          "",
          "**Force Stasis** — Cost: 3 Force Points; Timing: Action; Range: 30ft",
          "Choose one creature or object within range for up to two turns. A creature makes a Strength saving throw when the ability is used and at the start of each of its turns. On a failure, it is Stunned until the start of its next turn. An affected object is suspended in place for the duration."
        ]
      }
    ]
  },
  {
    "id": "shadow",
    "name": "Sera Nym",
    "className": "Jedi Consular",
    "subclass": "Shadow",
    "concept": "An undercover investigator tracing disappearances across the Outer Rim.",
    "hp": 33,
    "ac": 17,
    "initiative": 4,
    "speed": 40,
    "scores": [
      10,
      18,
      13,
      14,
      15,
      12
    ],
    "details": [
      "Starting array: 10, 16, 13, 14, 15, 12 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +0; DEX +7; CON +1; INT +2; WIS +5; CHA +1",
      "**Skills:** Stealth +7; Deception +5 (WIS); Perception +8 (Expertise); Investigation +8 (Expertise); Wise Negotiator: may use WIS for CHA checks.",
      "**Resources:** FP 10/10; Focus 5 / Impulse 5 (shared total 10); 40ft while Centered, otherwise 30ft",
      "**Ability resolution:** Force attack +5; DC 13 (WIS)",
      "**Starting gear:** Lightsaber, Advanced Combat Suit, Portable Holoprojector; Field Kit.",
      "**Purchases:** Smoke Grenade, Bacta Patch (500 cr); **remaining credits:** 1,000."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Lightsaber: +7 to hit; 1d8+4 / 1d10+4 (2H); 5ft reach; Versatile, Melting, Finesse, Luminous"
        ]
      },
      {
        "title": "Niman",
        "lines": [
          "After using a Force Ability that expends at least one Force Point, gain +2 to your next Lightsaber attack roll. After hitting with a Lightsaber attack, increase the range of your next Force Ability by 10ft. Each benefit expires at the end of your next turn and does not stack with itself."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "While Focus is greater than or equal to Impulse, gain Advantage on Stealth checks and leave no physical traces of your passage."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Begin 5 Focus/5 Impulse. Cloak or silence a route before infiltrating; spend Impulse to restore Focus when needed. Keep Focus at least equal to Impulse for talent Stealth Advantage. Avoid draining either pool to zero."
        ]
      },
      {
        "title": "Focus & Impulse",
        "lines": [
          "After each Long Rest, start with 5 Focus and 5 Impulse. Whenever you spend Focus, gain an equal amount of Impulse, and whenever you spend Impulse, gain an equal amount of Focus. Reaching 0 Focus prevents you from using Force Points. Reaching 0 Impulse gives you Disadvantage on Lightsaber attacks."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Wise Negotiator (L1).** You may use Wisdom instead of Charisma for Charisma skill checks.",
          "",
          "**Saber Ward (L2).** As an Action, until the start of your next turn, you may attempt to deflect incoming blaster attacks by making a Dexterity saving throw against each attack roll. On a success, you take no damage from that attack.",
          "",
          "**Synergy (L5).** On your turn, each time you make an attack that was not generated through Synergy, you may activate one Action or Bonus Action Force Ability without using its Action or Bonus Action. All other requirements, costs and charge-up periods still apply. This can occur once per attack. Attacks generated by a Force Ability activated through Synergy cannot themselves trigger Synergy.",
          "",
          "**See the Unseen (L3).** Gain Expertise in Perception and Investigation.",
          "",
          "**Walking the Edge (L3).** While Focus and Impulse are equal, you are Centered and gain 10ft of movement. Reaching 0 Focus prevents you from using Force Points. Reaching 0 Impulse gives you Disadvantage on Lightsaber attacks.",
          "",
          "**Focus Abilities (L3).** Blanken Mind (2 Focus): As an Action, alter a creature's memories from the past 15 minutes and prevent it from forming new memories for up to 15 minutes. The target may make a Wisdom saving throw to resist; on a Critical Failure, the intended effect succeeds, but the target also loses its memories from the 15 minutes immediately preceding the normal memory alteration window.",
          "",
          "Cloak of Shadows (3 Focus): Become Invisible for one minute. Attacking or using an ability ends this effect.",
          "",
          "Ghost (1 Focus): As a Bonus Action, for one minute you may move through enemy spaces without provoking Opportunity Attacks.",
          "",
          "Dampened Field (1 Focus): As an Action, silence all sound within 5ft of you for one minute.",
          "",
          "Shroud Minds (2 Focus): As an Action, up to three enemies within 10ft must make a Wisdom saving throw. On a failure, they become Disoriented for three turns. At the start of each of their turns, they may repeat the saving throw, ending the condition on a success.",
          "",
          "**Impulse Abilities (L3).** Driven Strike (1 Impulse): Add 1d8 to the damage roll of your next attack.",
          "",
          "Explosive Movement (1 Impulse): As a Bonus Action, gain 30ft of movement.",
          "",
          "Forceful Breach (1 Impulse): Add 1d6 to your next attack roll.",
          "",
          "Burst of Force (1 Impulse): Use your next Force Ability as a Bonus Action.",
          "",
          "Overwhelming Assault (3 Impulse): In place of one attack, make two attacks.",
          "",
          "You may use multiple Impulse Abilities during the same turn, but only one Impulse Ability may modify a single attack."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Mind Trick** — Cost: 1 Force Point; Timing: Action; Range: Touch/Close",
          "The target makes a Wisdom saving throw. On a success, it becomes aware of your attempt. On a failure, you gain Advantage on Charisma checks against it for one minute.",
          "",
          "**Induce Sleep** — Cost: 2 Force Points; Timing: Action; Range: 10ft",
          "Attempt to induce sleep in an enemy for 10 minutes. They may make a Wisdom saving throw to attempt to remain awake. Any damage, a loud noise, or an ally using the Help action will wake them up.",
          "",
          "**Life Sense** — Cost: 1 Force Point; Timing: Action; Range: 30ft",
          "For 1 minute, detect all living creatures within 30ft and know their location. This does not remove the effects of Invisibility.",
          "",
          "**Force Leap** — Cost: 1 Force Point; Timing: Bonus Action; Range: Self",
          "Jump up to 20ft as a Bonus Action without spending normal movement.",
          "",
          "**Saber Throw** — Cost: 1 Force Point; Timing: Attack; Range: 30ft",
          "Make a normal Lightsaber attack against a target within 30ft. If the attack misses, you may redirect the Lightsaber to a second target within range and make another attack. Afterward, the Lightsaber returns to your hand. These count as Lightsaber attacks for all rules and resource effects. A Versatile Lightsaber uses its one-handed damage die for these attacks.",
          "",
          "**Psychometry** — Cost: 1 Force Point; Timing: Bonus Action; Range: Touch",
          "Touch an object and read its emotional history.",
          "",
          "**Heightened Awareness** — Cost: 1 Force Point; Timing: Action; Range: Self",
          "For one minute, gain 15ft of Blindsense."
        ]
      }
    ]
  },
  {
    "id": "commando",
    "name": "CT-417 \"Latch\"",
    "className": "Trooper",
    "subclass": "Commando",
    "concept": "A clone fire-team specialist who turns enemy barricades into openings.",
    "hp": 44,
    "ac": 15,
    "initiative": 4,
    "speed": 30,
    "scores": [
      13,
      18,
      15,
      12,
      14,
      10
    ],
    "details": [
      "Starting array: 13, 16, 15, 12, 14, 10 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +4; DEX +4; CON +5; INT +1; WIS +2; CHA +0",
      "**Skills:** Perception +4; Survival +5",
      "**Resources:** EC 10/10 (Short Rest); Action Surge 1/Short Rest",
      "**Ability resolution:** Use the relevant ability modifier + PB when proficient; DC = 8 + PB + relevant modifier.",
      "**Starting gear:** Blaster Rifle, Vibroknife, Plastoid Armor, Ion Grenade (armor imposes Stealth Disadvantage); Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Blaster Rifle: +7 to hit; 1d8+4; 150/600 ft; Stun Rounds",
          "- Vibroknife: +7 to hit; 1d6+4; 5ft reach; Finesse, Light, Vibrocutter"
        ]
      },
      {
        "title": "Rifleman",
        "lines": [
          "Gain +2 to ranged weapon attack rolls against creatures from which you currently benefit from physical Cover. Determine Cover from your position when making the attack."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "The first Energy Cell ability you use each turn costs 1 fewer Energy Cell (minimum 1). This does not apply to Overcharges."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Fight from physical Cover, using two rifle attacks. First regular EC ability each turn is discounted. Use Piercing Shot to open sightlines and Full Auto against a second target. Action Surge for urgent objectives."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Action Surge (L2).** Once per Short Rest, take one additional Action on your turn.",
          "",
          "**Specialized Shots (L3).** Select two Specialized Shots. Specialized Shots modify existing ranged weapon attacks and require no additional Action. Only one may modify an attack; attacks generated by Specialized Shots cannot themselves use Specialized Shots. Select two additional shots at levels 7, 10, and 15.",
          "",
          "**Extra Attack (L5).** You can attack twice whenever you take the Attack action."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Piercing Shot** — Cost: 2 EC",
          "Your ranged weapon attack may pierce through up to 5ft of cover or through one creature, destroying any cover it pierces. If you pierce a creature, the attack may hit both that creature and one target directly behind it.",
          "**Overcharge:** 3 EC: Pierce through 10ft.",
          "",
          "**Full Auto** — Cost: 2 EC",
          "Make one additional ranged weapon attack against a different enemy within range. On a hit, it deals half damage.",
          "**Overcharge:** 4 EC: Deal full damage."
        ]
      }
    ]
  },
  {
    "id": "vanguard",
    "name": "CT-908 \"Bulkhead\"",
    "className": "Trooper",
    "subclass": "Vanguard",
    "concept": "A clone rescue specialist who holds the line during evacuations.",
    "hp": 44,
    "ac": 15,
    "initiative": 2,
    "speed": 30,
    "scores": [
      18,
      14,
      15,
      12,
      13,
      10
    ],
    "details": [
      "Starting array: 16, 14, 15, 12, 13, 10 (STR/DEX/CON/INT/WIS/CHA). ASI: STR +2.",
      "**Saving throws:** STR +7; DEX +2; CON +5; INT +1; WIS +1; CHA +0",
      "**Skills:** Athletics +7; Perception +4",
      "**Resources:** EC 10/10 (Short Rest); Action Surge 1/Short Rest; Shields 0/50; while shielded AC 17",
      "**Ability resolution:** Use the relevant ability modifier + PB when proficient; DC = 8 + PB + relevant modifier.",
      "**Starting gear:** Shard Cannon, Vibroknife, Plastoid Armor, Concussion Grenade (armor imposes Stealth Disadvantage); Field Kit.",
      "**Purchases:** Bacta Autoinjector, Bacta Patch (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Shard Cannon: +5 to hit; 1d10+2; 20/50 ft; ",
          "- Vibroknife: +5 to hit; 1d6+2; 5ft reach; Finesse, Light, Vibrocutter"
        ]
      },
      {
        "title": "Bodyguard",
        "lines": [
          "When an allied creature within 5ft of you is hit by an attack, you may use your Reaction to reduce the damage it takes from that attack by 1d6 + your Proficiency Bonus (minimum 0 damage taken)."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "While you have any Shields, gain +2 AC."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Charge Shields to gain +2 AC. Attack then use Power Redistribution for Harpoon or reserve a Reaction-free Riot Strike. Bodyguard competes with ordinary Riot Strike for your Reaction. Shield collapse damages nearby allies too."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Action Surge (L2).** Once per Short Rest, take one additional Action on your turn.",
          "",
          "**Shield Charge (L3).** As a Bonus Action, spend 2 Energy Cells to gain 10 Shields. Overcharge (4 EC): Gain 20 Shields. Your maximum Shields from all sources are equal to ten times your character level. Shields gained through Vanguard abilities accumulate up to this maximum. Any Shields gained above this maximum are lost.",
          "",
          "**Reactive Armor (L3).** When enemy damage removes all of your Shields, deal 2d6 damage to all creatures within 5ft. Voluntarily removing or spending your Shields does not trigger this effect.",
          "",
          "**Vanguard Abilities (L3).** Select 2 of the following Energy Cell abilities. Gain additional Energy Cell abilities at levels 7, 9, and 13.",
          "",
          "**Power Redistribution (L5).** Once per turn after making an attack, you may use one Vanguard Ability (including Shield Charge) without using its normal Action or Bonus Action. Alternatively, reserve this benefit for Riot Strike: before the start of your next turn, you may activate Riot Strike once when its normal triggering conditions are met without using your Reaction. You can have only one such reservation at a time. You still pay the Energy Cell cost. This does not apply to Overcharges."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Riot Strike** — Cost: 2 EC; Timing: Reaction",
          "If an enemy uses an ability or Gadget within 5ft of you, use your Reaction to make an attack. On a hit, the attack deals no damage, the ability or Gadget is negated, and you gain 10 Shields.",
          "**Overcharge:** 5 EC: Also stop the enemy from using any other abilities for the remainder of their turn.",
          "",
          "**Harpoon** — Cost: 2 EC; Timing: Action",
          "A creature within 30ft must make a Strength saving throw. On a failure, pull it adjacent to you.",
          "**Overcharge:** 3 EC: Pull yourself to them, gaining 10 Shields."
        ]
      }
    ]
  },
  {
    "id": "gunslinger",
    "name": "Jax Rellan",
    "className": "Smuggler",
    "subclass": "Gunslinger",
    "concept": "A freighter pilot who always has an exit route and a spare pistol.",
    "hp": 38,
    "ac": 16,
    "initiative": 6,
    "speed": 30,
    "scores": [
      10,
      18,
      14,
      12,
      13,
      15
    ],
    "details": [
      "Starting array: 10, 16, 14, 12, 13, 15 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +0; DEX +7; CON +5; INT +1; WIS +1; CHA +2",
      "**Skills:** Piloting +7; Deception +5; Sleight of Hand +7",
      "**Resources:** Energy 100/100; +10 at turn start and on ordinary hits",
      "**Ability resolution:** Use the relevant ability modifier + PB when proficient; DC = 8 + PB + relevant modifier.",
      "**Starting gear:** Blaster Pistol, Blaster Pistol, Vibroknife, Unarmored, Portable Holoprojector, Disguise Kit; Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Blaster Pistol: +7 to hit; 1d4+4; 30/60 ft; Light, Stun Rounds",
          "- Vibroknife: +7 to hit; 1d6+4; 5ft reach; Finesse, Light, Vibrocutter",
          "- Offhand pistol: +7 to hit; 1d4 damage (assuming normal offhand damage excludes ability modifier)."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "When you hit with a Reaction attack, the target cannot take Reactions or Bonus Actions for the rest of its turn."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Use two ordinary pistol attacks and an offhand shot when your Bonus Action is free. Stay within 30ft to punish enemy attacks with Fastest Hand Alive. Quick Turnaround costs Energy but not your Reaction; generated attacks do not regenerate Energy."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Charming Rogue (L1).** While unarmored, AC equals 10 + Dexterity modifier + Charisma modifier.",
          "",
          "**Quick Hands (L2).** Gain +2 to Initiative rolls.",
          "",
          "**Extra Attack (L5).** You can attack twice whenever you take the Attack action.",
          "",
          "**Offhand Proficiency (L3).** Add your Proficiency Bonus to attacks made with your offhand weapon.",
          "",
          "**Fastest Hand Alive (L3).** When an enemy within 30ft makes an attack, you may use your Reaction and spend 20 Energy to make one attack with your main-hand weapon and one attack with your offhand weapon against that enemy.",
          "",
          "**Quick Turnaround (L3).** When an enemy misses you with an attack, you may spend 15 Energy to make one attack with your main-hand weapon against it. On a hit, gain +1 AC until the start of your next turn. This bonus stacks with itself. This requires no Reaction and may be used alongside Fastest Hand Alive."
        ]
      }
    ]
  },
  {
    "id": "scoundrel",
    "name": "Nessa Vale",
    "className": "Smuggler",
    "subclass": "Scoundrel",
    "concept": "A dockside confidence artist who improvises distractions and close-range sabotage.",
    "hp": 38,
    "ac": 16,
    "initiative": 6,
    "speed": 30,
    "scores": [
      10,
      18,
      14,
      12,
      13,
      15
    ],
    "details": [
      "Starting array: 10, 16, 14, 12, 13, 15 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +0; DEX +7; CON +5; INT +1; WIS +1; CHA +2",
      "**Skills:** Deception +5; Sleight of Hand +7; Technology +4",
      "**Resources:** Energy 100/100; +10 at turn start and on ordinary hits",
      "**Ability resolution:** Use the relevant ability modifier + PB when proficient; DC = 8 + PB + relevant modifier.",
      "**Starting gear:** Vibroknife, Blaster Pistol, Blaster Pistol, Unarmored, Portable Holoprojector, Thief's Kit; Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Vibroknife: +7 to hit; 1d6+4; 5ft reach; Finesse, Light, Vibrocutter",
          "- Blaster Pistol: +7 to hit; 1d4+4; 30/60 ft; Light, Stun Rounds",
          "- Offhand pistol if used: no Gunslinger proficiency bonus; check normal offhand rules."
        ]
      },
      {
        "title": "Tier 1 Talent B",
        "lines": [
          "Targets damaged by your Presents lose 10ft of movement speed until the start of your next turn."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Use one melee attack to plant a Present on a hit and the second to deal damage and trigger it. Ticklestick works against droids; Icecube controls movement. Let allies trigger a planted Present if needed. Keep some Energy for the next target."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Charming Rogue (L1).** While unarmored, AC equals 10 + Dexterity modifier + Charisma modifier.",
          "",
          "**Quick Hands (L2).** Gain +2 to Initiative rolls.",
          "",
          "**Extra Attack (L5).** You can attack twice whenever you take the Attack action.",
          "",
          "**Present in Your Pocket (L3).** In place of one melee attack, pay the Present’s Energy cost and make a melee attack roll. On a hit, plant the Present for 10 minutes. You may plant any number on a creature. When the target takes damage from another source, all planted Presents detonate automatically with no additional action or cost. The GM adjudicates discovery and removal."
        ]
      },
      {
        "title": "Selected abilities and Gadgets (all available Presents)",
        "lines": [
          "**Hot Potato** — Cost: 20 Energy",
          "Plant an incendiary bomb. Deals 2d6 damage and lights them on fire when detonated, dealing 1d4 damage per turn for two turns.",
          "",
          "**Ticklestick** — Cost: 20 Energy",
          "Plant an ion charge. Deals 2d6 damage and forces an Intelligence saving throw or weapons are Jammed for one turn. Vibroweapons deal half damage; droids take double damage.",
          "",
          "**Icecube** — Cost: 30 Energy",
          "Plant a cryobomb. Deals 2d6 damage and forces a Constitution saving throw or the target is Frozen for one turn; all enemies gain Advantage on attacks against it for that duration.",
          "",
          "**Kick up the Ass** — Cost: 20 Energy",
          "Plant a concussion bomb. Deals 2d6 damage and propels them 5ft in a direction of your choosing.",
          "",
          "**Light of my Life** — Cost: 20 Energy",
          "Plant a flashbang. Deals 1d8 damage and forces every creature except you within 10ft to pass a Constitution saving throw or be blinded for one turn.",
          "",
          "**Greasy Fingers** — Cost: 20 Energy",
          "Plant a lubricant bomb. Deals zero damage, but spreads lubricant over a 10ft area. Every enemy in this area must pass a DC14 Dexterity saving throw or fall prone, and a DC16 Dexterity saving throw or drop whatever they are holding.",
          "",
          "**Bouncing Betty** — Cost: 20 Energy",
          "Plant a repulsor bomb. Deals 1d6 damage and propels the target 10ft in the air. For the duration of the round, the target cannot benefit from cover, and takes fall damage upon landing."
        ]
      }
    ]
  },
  {
    "id": "operative",
    "name": "Venn Oris",
    "className": "Agent",
    "subclass": "Operative",
    "concept": "A slicer who specializes in extracting information without starting a firefight.",
    "hp": 33,
    "ac": 14,
    "initiative": 2,
    "speed": 30,
    "scores": [
      10,
      15,
      13,
      18,
      12,
      14
    ],
    "details": [
      "Starting array: 10, 15, 13, 16, 12, 14 (STR/DEX/CON/INT/WIS/CHA). ASI: INT +2.",
      "**Saving throws:** STR +0; DEX +5; CON +1; INT +7; WIS +1; CHA +2",
      "**Skills:** Technology +10 (Expertise); Stealth +5; Deception +5",
      "**Resources:** Gadget slots 10; inventory 10; restore uses on Long Rest",
      "**Ability resolution:** Gadget attack/DC: apply relevant ability + PB; Agent has no single Gadget ability specified in class data; use relevant ability.",
      "**Starting gear:** Blaster Pistol, Vibroknife, Fiber Armor, Mechanic's Kit; Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Blaster Pistol: +5 to hit; 1d4+2; 30/60 ft; Light, Stun Rounds",
          "- Vibroknife: +5 to hit; 1d6+2; 5ft reach; Finesse, Light, Vibrocutter"
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "Whenever you complete a Short Rest, restore one expended use of one equipped Gadget that normally has multiple discrete uses. This cannot restore consumed Gadgets or increase a Gadget’s uses beyond its normal maximum."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Scout first, using cloak or voice mimicry to avoid combat. Sequence Arc Projector and Web Launcher to control enemies; after a Bonus Action Gadget, a different Bonus Action Gadget is free. Recover one eligible use on Short Rest."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Tradecraft (L1).** Choose one skill in which you are proficient. Gain Expertise in that skill, doubling your Proficiency Bonus on checks made with it. Whenever you complete a Long Rest, you may move this Expertise to a different skill in which you are proficient.",
          "",
          "**Camouflage Expert (L2).** Gain Advantage on Stealth checks when you have had time to prepare camouflage.",
          "",
          "**Tactical Infiltrator (L5).** You cannot be Surprised. At the start of combat, choose one enemy; that enemy has Disadvantage on its Initiative roll.",
          "",
          "**Deep Pockets, Deeper Stores (L3).** Double your Gadget Slots and Gadget Inventory. Gain access to Operative-exclusive Gadgets.",
          "",
          "**Gadget Sequence (L3).** Once per turn, after using a Gadget as an Action or Bonus Action, you may immediately use a different Gadget. If the second Gadget normally requires an Action, it instead requires a Bonus Action. If it normally requires a Bonus Action, it instead requires no action. The same Gadget cannot be used twice as part of the same sequence."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Personal Cloak** — Slots: 3; Uses: 2; Timing: Action",
          "Become Invisible for up to one minute. Breaks upon attacking. Additional batteries cost 1 Gadget Slot each.",
          "",
          "**Arc Projector** — Slots: 3; Uses: 2; Timing: Bonus Action",
          "Force a target within 15ft to make a Constitution saving throw. If they fail, they become Stunned for two turns. It may repeat its Constitution saving throw after the end of its first turn to attempt to break free. Additional batteries may be taken at 1 slot each.",
          "",
          "**Auto-Hacking Device** — Slots: 1; Uses: Unlimited; Timing: Bonus Action",
          "Gain Advantage on all Technology rolls to hack devices.",
          "",
          "**Pseudolarynx** — Slots: 1; Uses: Unlimited; Timing: Free Action",
          "Perfectly mimic someone's voice after collecting a five-minute sample. Can only record one voice at a time.",
          "",
          "**Smart Dust Trackers** — Slots: 1; Uses: 3; Timing: Action",
          "Release microscopic adhesive particles that cling to a chosen target within 15ft and transmit a weak tracking signal for 1d4 hours.",
          "",
          "**Web Launcher** — Slots: 1; Uses: 1 use; Timing: Bonus Action",
          "Launch a web at a point within 30ft, entangling all targets in a 10ft radius. Entangled targets cannot move until free. As an Action, a target may make a Strength saving throw to break free, or an ally may use Help to free it."
        ]
      }
    ]
  },
  {
    "id": "sniper",
    "name": "Kira Sol",
    "className": "Agent",
    "subclass": "Sniper",
    "concept": "A patient observer who identifies targets and protects the team from a distance.",
    "hp": 38,
    "ac": 16,
    "initiative": 4,
    "speed": 30,
    "scores": [
      10,
      18,
      14,
      15,
      13,
      12
    ],
    "details": [
      "Starting array: 10, 16, 14, 15, 13, 12 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +0; DEX +7; CON +2; INT +5; WIS +1; CHA +1",
      "**Skills:** Perception +8 (Expertise); Stealth +7; Investigation +5",
      "**Resources:** Gadget slots 5; inventory 5; restore uses on Long Rest; GM loan optional: Blaster Rifle (6,000 cr; no purchase)",
      "**Ability resolution:** Gadget attack/DC: apply relevant ability + PB; Agent has no single Gadget ability specified in class data; use relevant ability.",
      "**Starting gear:** Blaster Pistol, Vibroknife, Fiber Armor, Disguise Kit; Field Kit.",
      "**Purchases:** Binoculars, Bacta Autoinjector (1,250 cr); **remaining credits:** 250."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Blaster Pistol: +7 to hit; 1d4+4; 30/60 ft; Light, Stun Rounds",
          "- Vibroknife: +7 to hit; 1d6+4; 5ft reach; Finesse, Light, Vibrocutter",
          "- Blaster Rifle (GM loan): +7 to hit; 1d8+4; 150/600 ft; Stun Rounds",
          "- Steady Aim: +2 to next ranged attack; +3d8 damage on hit once/turn; speed 0; ignores Light Cover (talent)."
        ]
      },
      {
        "title": "Tier 1 Talent B",
        "lines": [
          "While Steady Aim is active, your attacks ignore Light Cover."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Scout and establish a firing position before using Steady Aim; it fixes movement at zero. Analyze a priority target with Targeting Visor. At level 5, Steady Aim adds 3d8 once per turn and talent ignores Light Cover. A loaned rifle is recommended for long-range missions."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Tradecraft (L1).** Choose one skill in which you are proficient. Gain Expertise in that skill, doubling your Proficiency Bonus on checks made with it. Whenever you complete a Long Rest, you may move this Expertise to a different skill in which you are proficient.",
          "",
          "**Camouflage Expert (L2).** Gain Advantage on Stealth checks when you have had time to prepare camouflage.",
          "",
          "**Tactical Infiltrator (L5).** You cannot be Surprised. At the start of combat, choose one enemy; that enemy has Disadvantage on its Initiative roll.",
          "",
          "**Crack Shot (L3).** Gain the ability to fire through the full range of your weapons without Disadvantage.",
          "",
          "**Steady Aim (L3).** At the start of your turn, you may activate Steady Aim. If you do, your movement speed becomes 0 until the start of your next turn. Your next ranged weapon attack before the start of your next turn gains +2 to its attack roll. On a hit, it deals additional damage based on your Agent level:",
          "",
          "**Level 3:** 2d8",
          "**Level 5:** 3d8",
          "**Level 7:** 4d8",
          "**Level 9:** 5d8",
          "**Level 11:** 6d8",
          "**Level 13:** 7d8",
          "**Level 15:** 8d8",
          "**Level 17:** 9d8",
          "",
          "Beginning at Agent level 11, the additional damage dealt by Steady Aim ignores Resistances. Steady Aim may only add its additional damage once per turn.",
          "",
          "**Sniper Gadgets (L3).** Gain access to the following Sniper-exclusive Gadgets: Targeting Visor, Adaptive Camouflage Cloak, Spotter Droid, and Wall-Penetrating Scanners."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Targeting Visor** — Slots: 1; Timing: Bonus Action",
          "Analyze one target for weaknesses. Identify all Resistances and major skills, and gain +2 to attack rolls against that target for 1 day. Additional memory chips store 2 additional targets per Gadget Slot.",
          "",
          "**Adaptive Camouflage Cloak** — Slots: 2; Timing: Action",
          "Cloak a 5×5 ft static position, making anyone inside invisible and permitting the user to shoot out. After every shot, roll a d20 — on 10 and below, the cloak fails. Can be used for four hours. Additional memory chips are 1 position/slot.",
          "",
          "**Spotter Droid** — Slots: 2; Timing: Action",
          "Launch a small spotter droid that can travel up to one mile from you (must remain in line of sight). Sends a live feed of its viewpoint directly to you."
        ]
      }
    ]
  },
  {
    "id": "powertech",
    "name": "Rusk Talo",
    "className": "Bounty Hunter",
    "subclass": "Powertech",
    "concept": "A salvage hunter with a tiny scout droid named Pip.",
    "hp": 38,
    "ac": 15,
    "initiative": 4,
    "speed": 30,
    "scores": [
      12,
      18,
      14,
      15,
      13,
      10
    ],
    "details": [
      "Starting array: 12, 16, 14, 15, 13, 10 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +1; DEX +7; CON +2; INT +5; WIS +1; CHA +0",
      "**Skills:** Technology +5; Investigation +5; Survival +4",
      "**Resources:** Personal slots 5; personal inventory 10; droid slots 5; separate droid inventory 5; uses Long Rest",
      "**Ability resolution:** Gadget attack/DC: apply relevant ability + PB; BH uses DEX: +7 / DC 15 where applicable.",
      "**Starting gear:** Blaster Rifle, Blaster Pistol, Mesh Armor, Binders, Binoculars; Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Blaster Rifle: +7 to hit; 1d8+4; 150/600 ft; Stun Rounds",
          "- Blaster Pistol: +7 to hit; 1d4+4; 30/60 ft; Light, Stun Rounds"
        ]
      },
      {
        "title": "Combined Arsenal",
        "lines": [
          "After damaging a creature with a weapon attack, increase your Gadget Saving Throw DC by 2 against that creature until the end of your current turn. This bonus does not stack with itself."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "Your Companion Droid gains +2 AC."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Use the light droid to scout ahead and activate surveillance gadgets. Command as a Bonus Action; choose either your own or its Gadget as part of the command. Keep the droid out of direct fire and use rifle attacks for sustained offense."
        ]
      },
      {
        "title": "Additional selections / companion",
        "lines": [
          "Light Chassis \"Pip\"; STR 8 DEX 18 CON 10 INT 16 WIS 12 CHA 10 (ASI +2 DEX); Tiny; fly 30ft / ground 15ft; AC 16 (12 +2 plating +2 talent); HP 22 (example d6 progression; companion HP convention needs GM confirmation); 5 slots: Enhanced Sensor Suite (2), Holo-Decoy (1), armor plating (2). Choose Perception and Investigation; chassis proficiency Stealth. No Expertise or Invisibility at level 5. No weapon."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Expert Hunter (L2).** Gain Advantage on Survival and Investigation checks involving targets you are knowledgeable about.",
          "",
          "**Extra Attack (L5).** You can attack twice whenever you take the Attack action.",
          "",
          "**Companion Droid (L3).** Double your Gadget Inventory. Gain a Companion Droid that you may command as a Bonus Action. When you command it, either you or the droid may activate one equipped Gadget as part of that Bonus Action. Your Companion Droid gains 1 Gadget Slot per Bounty Hunter level. It may carry a weapon for 3 Gadget Slots; only a Heavy Chassis may carry weapons with High Recoil. It may spend up to 3 Gadget Slots on armor plating, gaining +1 AC per slot. Choose two skill proficiencies for it. Whenever you gain an Ability Score Improvement, your Companion Droid gains one as well. Choose its chassis below. The Droid acts on your turn only when commanded, with its movement and either one Action or one Bonus Action total (the Gadget activation above counts toward this allowance if performed by the Droid). Its HP scales with its chassis HP die and Constitution modifier per level; it is proficient in its actions, using your Proficiency Bonus. Its Gadget Inventory equals its separate Gadget Slot allocation, independent of yours. A supplied Long Rest restores its HP; a destroyed Droid takes one week to repair."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Micro-Missile Launcher** — Slots: 1; Uses: 1 base (2/slot extra); Timing: Bonus Action",
          "Launch a micro-missile up to 60ft, dealing 2d6 damage in a 10ft radius. Targets may make a Dexterity saving throw for half damage.",
          "",
          "**Web Launcher** — Slots: 1; Uses: 1 use; Timing: Bonus Action",
          "Launch a web at a point within 30ft, entangling all targets in a 10ft radius. Entangled targets cannot move until free. As an Action, a target may make a Strength saving throw to break free, or an ally may use Help to free it.",
          "",
          "**Jetpack** — Slots: 2; Uses: 3 uses; Timing: Bonus Action",
          "Gain 45ft of flying speed for 1 round.",
          "",
          "**Auto-Hacking Device** — Slots: 1; Uses: Unlimited; Timing: Bonus Action",
          "Gain Advantage on all Technology rolls to hack devices.",
          "",
          "**Enhanced Sensor Suite** — Slots: 2; Uses: 30 min (2/slot extra); Timing: Bonus Action",
          "Gain 60ft of Darkvision, the ability to see through up to 20ft of walls within 60ft of you and through smoke, and Advantage on Perception checks for 30 minutes.",
          "",
          "**Holo-Decoy** — Slots: 1; Uses: 1 use; Timing: Bonus Action",
          "Create a holographic clone of a person capable of limited action and noise generation (but not movement). Lasts 5 minutes."
        ]
      }
    ]
  },
  {
    "id": "mercenary",
    "name": "Dara Korr",
    "className": "Bounty Hunter",
    "subclass": "Mercenary",
    "concept": "A mobile hunter who specializes in capturing targets at close range.",
    "hp": 38,
    "ac": 15,
    "initiative": 4,
    "speed": 30,
    "scores": [
      12,
      18,
      14,
      13,
      15,
      10
    ],
    "details": [
      "Starting array: 12, 16, 14, 13, 15, 10 (STR/DEX/CON/INT/WIS/CHA). ASI: DEX +2.",
      "**Saving throws:** STR +1; DEX +7; CON +2; INT +4; WIS +2; CHA +0",
      "**Skills:** Athletics +4; Survival +5; Piloting +7",
      "**Resources:** Gadget slots 5; inventory 5; Heat 0/100; Emergency Vent 2/Long Rest",
      "**Ability resolution:** Gadget attack/DC: apply relevant ability + PB; BH uses DEX: +7 / DC 15 where applicable.",
      "**Starting gear:** Shard Cannon, Blaster Pistol, Mesh Armor, Binders, Binoculars; Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Shard Cannon: +7 to hit; 1d10+4; 20/50 ft; ",
          "- Blaster Pistol: +7 to hit; 1d4+4; 30/60 ft; Light, Stun Rounds"
        ]
      },
      {
        "title": "Close Quarters Shooter",
        "lines": [
          "You do not suffer Disadvantage on ranged attacks while within 5ft of a hostile creature. Ignore Light Cover and Heavy Cover within 15ft."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "Gain one additional use of Emergency Vent per Long Rest."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Use two attacks, swapping one for Ionic Tether or Rocket Punch. Build Heat deliberately, use normal weapon attacks to let Heat vent, and use Emergency Vent before overheating. Keep allies clear of the 10ft vent blast."
        ]
      },
      {
        "title": "Additional selections / companion",
        "lines": [
          "Arsenal: Ionic Tether (15 Heat), Rocket Punch (15 Heat)."
        ]
      },
      {
        "title": "Heat",
        "lines": [
          "Maximum Heat is 100. At the start of each of your turns, take 1d8 self-damage while above 80 Heat, or 2d8 while above 90 Heat, then vent 5 Heat. At 100 Heat, your abilities are disabled until Heat is reduced to 50 or lower, except Emergency Vent. Determine Arsenal Ability benefits before activation; generate Heat after it resolves."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Expert Hunter (L2).** Gain Advantage on Survival and Investigation checks involving targets you are knowledgeable about.",
          "",
          "**Extra Attack (L5).** You can attack twice whenever you take the Attack action.",
          "",
          "**Emergency Vent (L3).** As an Action, once per Long Rest, even while Overheated, vent 50 Heat and deal 2d6 damage to every creature within 10ft.",
          "",
          "**Mercenary Arsenal (L3).** Gain access to two of the following Heat-based abilities. These may be used as an Attack."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Jetpack** — Slots: 2; Uses: 3 uses; Timing: Bonus Action",
          "Gain 45ft of flying speed for 1 round.",
          "",
          "**Micro-Missile Launcher** — Slots: 1; Uses: 1 base (2/slot extra); Timing: Bonus Action",
          "Launch a micro-missile up to 60ft, dealing 2d6 damage in a 10ft radius. Targets may make a Dexterity saving throw for half damage.",
          "",
          "**Web Launcher** — Slots: 1; Uses: 1 use; Timing: Bonus Action",
          "Launch a web at a point within 30ft, entangling all targets in a 10ft radius. Entangled targets cannot move until free. As an Action, a target may make a Strength saving throw to break free, or an ally may use Help to free it.",
          "",
          "**Grappling Hook** — Slots: 1; Uses: 5 uses per Long Rest; Timing: Bonus Action",
          "Choose a Large or smaller creature within 15ft. It makes a Strength saving throw; on failure, pull it adjacent to you. A creature larger than you has Advantage on this save. Alternatively, launch the hook up to 30ft to create a rope for climbing.",
          "",
          "**Ionic Tether** — Heat: 15",
          "Make a proficient Dexterity-based ranged attack roll against a target within 30ft. On a hit, deal 1d8 damage and reduce their movement by 15ft until the start of your next turn.",
          "**50 Heat:** Movement reduced to 0.",
          "**70 Heat:** 2d8 damage, and remove Reactions.",
          "",
          "**Rocket Punch** — Heat: 15",
          "Launch yourself at an enemy within 30ft. Make a contested Dexterity check against the target. On a success, deal 2d8 damage; on a failure, deal half as much damage.",
          "**50 Heat:** +1d4 in 5ft area along path.",
          "**70 Heat:** +1d8 in 10ft area around the target."
        ]
      }
    ]
  },
  {
    "id": "marauder",
    "name": "Varek Sorn",
    "className": "Sith Warrior",
    "subclass": "Marauder",
    "concept": "A former Sith enforcer seeking a new cause, or pursuing a private vendetta.",
    "hp": 44,
    "ac": 15,
    "initiative": 1,
    "speed": 30,
    "scores": [
      18,
      12,
      15,
      10,
      13,
      14
    ],
    "details": [
      "Starting array: 16, 12, 15, 10, 13, 14 (STR/DEX/CON/INT/WIS/CHA). ASI: STR +2.",
      "**Saving throws:** STR +7; DEX +1; CON +5; INT +0; WIS +1; CHA +2",
      "**Skills:** Athletics +7; Intimidation +7",
      "**Resources:** FP 5/5; Rage 0/120; Channel Hatred 2/Long Rest",
      "**Ability resolution:** Force attack +7; DC 15 (STR)",
      "**Starting gear:** Crossguard Saber, Plastoid Armor (armor imposes Stealth Disadvantage); Field Kit.",
      "**Purchases:** Bacta Autoinjector, Bacta Patch (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Crossguard Saber: +7 to hit; 1d12+4; 5ft reach; Melting, Luminous, Heavy, Two-Handed; Saber Throw uses the normal weapon attack"
        ]
      },
      {
        "title": "Shii-Cho",
        "lines": [
          "The first Lightsaber attack you make against each creature on your turn gains +1 to its attack and damage rolls."
        ]
      },
      {
        "title": "Tier 1 Talent B",
        "lines": [
          "While Channeling Hatred, Rage abilities cost 10 less Rage."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Use Channel Hatred in decisive fights: gain 40 Rage and one additional attack once per turn, with expanded crit range. Use Predation or Bloodthirst on a crit or kill; the talent reduces Rage costs by 10 while channeling. No general Extra Attack at this level."
        ]
      },
      {
        "title": "Additional selections / companion",
        "lines": [
          "Hatred abilities: Predation and Bloodthirst (40 Rage each before talent)."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Furious Assault (L2).** After you Dash, you may spend 30 Rage to make one attack with Advantage.",
          "",
          "**Contemptuous Reflection (L2).** After hitting with a Lightsaber attack, until the start of your next turn you may use your Reaction when targeted by a blaster attack. Make a Dexterity saving throw against the attack roll. On a success, deflect the attack and take no damage.",
          "",
          "**Channel Hatred (L3).** When you activate Channel Hatred, immediately gain 40 Rage, up to your maximum Rage. While Channeling Hatred, once per turn when you make an attack, make one additional attack. Increase your Critical Hit range by 1. Brutal Execution, Frenzied Strike, Bloodthirst, and Predation share a limit of one activation per turn.",
          "",
          "**Hatred Abilities (L3).** Select two Channel Hatred abilities."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Force Leap** — Cost: 1 Force Point; Timing: Bonus Action; Range: Self",
          "Jump up to 20ft as a Bonus Action without spending normal movement.",
          "",
          "**Saber Throw** — Cost: 1 Force Point; Timing: Attack; Range: 30ft",
          "Make a normal Lightsaber attack against a target within 30ft. If the attack misses, you may redirect the Lightsaber to a second target within range and make another attack. Afterward, the Lightsaber returns to your hand. These count as Lightsaber attacks for all rules and resource effects. A Versatile Lightsaber uses its one-handed damage die for these attacks.",
          "",
          "**Dread Mark** — Cost: 2 Force Points; Timing: Bonus Action; Range: 60ft",
          "Mark a creature within 60ft for one minute. The first time each turn you damage it, deal an additional 1d6 damage. Once during the duration, you may impose Disadvantage on any one saving throw the target makes. If the target dies while marked, all enemies within 10ft must make a Wisdom saving throw; on a failure, they become Frightened until the start of your next turn.",
          "",
          "**Force Lightning** — Cost: 2 Force Points; Timing: Action; Range: 60ft",
          "Make an attack against a target within 60ft with lightning, dealing 3d10 lightning damage. The target may make a Dexterity saving throw; on a failed saving throw they cannot take Reactions until the start of their next turn.",
          "",
          "**Energy Absorption** — Cost: 1 Force Point; Timing: Reaction; Range: Self",
          "When you would take damage, use your Reaction to gain Resistance 5 against that damage instance.",
          "",
          "**Predation** — Rage: 40; Timing: Free Action",
          "When you land a Critical Hit or reduce a creature to 0 HP, your attacks deal an additional 1d8 damage for two turns. Reapplication refreshes duration without stacking. This shares a limit of one activation per turn with the other three triggered Hatred Abilities.",
          "",
          "**Bloodthirst** — Rage: 40; Timing: Free Action",
          "When you land a Critical Hit or reduce a creature to 0 HP, regain HP equal to half the damage rolled. This shares a limit of one activation per turn with the other three triggered Hatred Abilities."
        ]
      }
    ]
  },
  {
    "id": "juggernaut",
    "name": "Keth Malor",
    "className": "Sith Warrior",
    "subclass": "Juggernaut",
    "concept": "An imposing former bodyguard who takes dangerous jobs to protect a chosen few.",
    "hp": 44,
    "ac": 16,
    "initiative": 1,
    "speed": 30,
    "scores": [
      18,
      12,
      15,
      10,
      13,
      14
    ],
    "details": [
      "Starting array: 16, 12, 15, 10, 13, 14 (STR/DEX/CON/INT/WIS/CHA). ASI: STR +2.",
      "**Saving throws:** STR +7; DEX +1; CON +5; INT +0; WIS +1; CHA +2",
      "**Skills:** Athletics +7; Intimidation +7",
      "**Resources:** FP 5/5; Rage 0/120; Channel Hatred 2/Long Rest; Soresu AC 17 after moving <=10ft on turn",
      "**Ability resolution:** Force attack +7; DC 15 (STR)",
      "**Starting gear:** Crossguard Saber, Plastoid Armor (armor imposes Stealth Disadvantage); Field Kit.",
      "**Purchases:** Bacta Autoinjector, Bacta Patch (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Crossguard Saber: +7 to hit; 1d12+4; 5ft reach; Melting, Luminous, Heavy, Two-Handed; Saber Throw uses the normal weapon attack"
        ]
      },
      {
        "title": "Soresu",
        "lines": [
          "While wielding a Lightsaber, gain +1 AC. If you move no more than 10ft during your turn, gain an additional +1 AC until the start of your next turn."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "Reduce the first instance of damage you take each turn by 1d6."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Channel Hatred for Resistance 6, then hold a critical route. Use Master of Terror in response to damage or Pain upon Pain when the damage threshold is met. Use Soresu and talent damage reduction to survive, rather than chase damage."
        ]
      },
      {
        "title": "Additional selections / companion",
        "lines": [
          "Hatred abilities: Pain upon Pain and Master of Terror (40 Rage each)."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Furious Assault (L2).** After you Dash, you may spend 30 Rage to make one attack with Advantage.",
          "",
          "**Contemptuous Reflection (L2).** After hitting with a Lightsaber attack, until the start of your next turn you may use your Reaction when targeted by a blaster attack. Make a Dexterity saving throw against the attack roll. On a success, deflect the attack and take no damage.",
          "",
          "**Channel Hatred (L3).** While Channeling Hatred, gain Resistance 6.",
          "",
          "**Hatred Abilities (L3).** Select two Channel Hatred abilities."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Force Leap** — Cost: 1 Force Point; Timing: Bonus Action; Range: Self",
          "Jump up to 20ft as a Bonus Action without spending normal movement.",
          "",
          "**Saber Throw** — Cost: 1 Force Point; Timing: Attack; Range: 30ft",
          "Make a normal Lightsaber attack against a target within 30ft. If the attack misses, you may redirect the Lightsaber to a second target within range and make another attack. Afterward, the Lightsaber returns to your hand. These count as Lightsaber attacks for all rules and resource effects. A Versatile Lightsaber uses its one-handed damage die for these attacks.",
          "",
          "**Force Choke** — Cost: 4 Force Points; Timing: Action; Range: 30ft",
          "Choose a creature within 30ft. It makes a Constitution saving throw. On a failure, it becomes Restrained for up to one minute, takes 3d8 force damage at the start of each of its turns, and cannot speak. As a Bonus Action, you may deal an additional 1d8 force damage to it. At the start of each of its turns, it repeats the saving throw before taking recurring damage, ending the effect without that damage on a success.",
          "",
          "**Dread Mark** — Cost: 2 Force Points; Timing: Bonus Action; Range: 60ft",
          "Mark a creature within 60ft for one minute. The first time each turn you damage it, deal an additional 1d6 damage. Once during the duration, you may impose Disadvantage on any one saving throw the target makes. If the target dies while marked, all enemies within 10ft must make a Wisdom saving throw; on a failure, they become Frightened until the start of your next turn.",
          "",
          "**Energy Absorption** — Cost: 1 Force Point; Timing: Reaction; Range: Self",
          "When you would take damage, use your Reaction to gain Resistance 5 against that damage instance.",
          "",
          "**Pain upon Pain** — Rage: 40; Timing: Free Action",
          "Once per round, after taking damage equal to more than 1/10th of your maximum HP during that round, deal 1d8 damage to all enemies within 10ft of you.",
          "",
          "**Master of Terror** — Rage: 40; Timing: Reaction",
          "When you take damage, force up to three enemies within 10ft to make a Wisdom saving throw. On a failure, they have Disadvantage on attacks against you until the start of your next turn."
        ]
      }
    ]
  },
  {
    "id": "alchemist",
    "name": "Ilyra Nox",
    "className": "Sith Inquisitor",
    "subclass": "Alchemist",
    "concept": "A renegade researcher whose unsettling creation is both a companion and a liability.",
    "hp": 33,
    "ac": 13,
    "initiative": 2,
    "speed": 30,
    "scores": [
      10,
      14,
      13,
      15,
      12,
      18
    ],
    "details": [
      "Starting array: 10, 14, 13, 15, 12, 16 (STR/DEX/CON/INT/WIS/CHA). ASI: CHA +2.",
      "**Saving throws:** STR +3; DEX +5; CON +1; INT +2; WIS +1; CHA +4",
      "**Skills:** Lore +5; Deception +7",
      "**Resources:** FP 10/10; Recklessness 0 stacks; Passion 0 stacks",
      "**Ability resolution:** Force attack +7; DC 15 (CHA)",
      "**Starting gear:** Lightsaber, Combat Suit, Disguise Kit (armor imposes Stealth Disadvantage); Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Lightsaber: +5 to hit; 1d8+2 / 1d10+2 (2H); 5ft reach; Versatile, Melting, Finesse, Luminous"
        ]
      },
      {
        "title": "Niman",
        "lines": [
          "After using a Force Ability that expends at least one Force Point, gain +2 to your next Lightsaber attack roll. After hitting with a Lightsaber attack, increase the range of your next Force Ability by 10ft. Each benefit expires at the end of your next turn and does not stack with itself."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "Immediately gain one personal Mutagenic Ability. Whenever your Alchemical Horror gains selections from Mutagenic Evolution, gain half as many selections, rounded down, to apply to yourself. The normal personal mutation restrictions apply."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Command the Horror as a Bonus Action to engage or grapple enemies. Use personal Acid Spines for ranged offense and Warp Flesh to disrupt threats. Recklessness affects personal mutation attack rolls but not the Horror. Avoid exposing yourself while sacrificing AC."
        ]
      },
      {
        "title": "Additional selections / companion",
        "lines": [
          "Horror \"Mote\": HP 33 (5d12, rounded expected total; GM may roll), AC 12, STR 16 DEX 14 CON 16 INT 8 WIS 6 CHA 10. Horror mutations: Rending Claws, Grasping Tendrils. Personal mutation (Talent): Acid Spines. Horror movement and attack modifier not specified in its base-stat feature; resolve with GM."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Recklessness (L2).** As a Free Action once per turn, sacrifice 2 AC until the end of your next turn. Gain +2 to Force Ability attack rolls and +1 to Force Ability save DCs. If you use Recklessness again on the following turn, increase both the penalty and bonuses by the same amounts, stacking with each consecutive use.",
          "",
          "**Peace is a Lie, There is only Passion (L5).** The first time each turn you deal Force Ability damage, gain +1 to Force Ability attack rolls and save DCs until the end of your next turn. This bonus stacks up to +2.",
          "",
          "**Alchemical Horror (L3).** Using the dark side of the Force, create an Alchemical Horror completely under your control that may be commanded as a Bonus Action. It has the following base stats: HP 1d12 + Constitution modifier per level, movement 30ft, AC 12, STR 16, DEX 14, CON 16, WIS 6, INT 8, CHA 10. The Horror acts on your turn only when commanded, with movement and either one Action or one Bonus Action. It is proficient in its actions, using your Proficiency Bonus. A Long Rest with full recovery restores its HP. If destroyed, it takes one week to regenerate. Upon creation, choose two Mutagenic Abilities from the pool below. If a Talent grants you personal Mutagenic Abilities, you may choose a Mutagenic Overload instead of a new ability if you already possess its underlying personal ability. You cannot select Weirdling for yourself. Recklessness also applies to attack rolls made with your personal Mutagenic Abilities."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Warp Flesh** — Cost: 4 Force Points; Timing: Action; Range: 30ft",
          "Mutate a creature within 30ft. The target must make a Constitution saving throw or suffer one of the following effects of your choice for up to one minute: its speed becomes 0, it takes 2d6 damage at the start of each turn, or it has Disadvantage on attack rolls. The target may repeat the saving throw at the end of each turn.",
          "",
          "**Dark Infusion** — Cost: 3 Force Points; Timing: Bonus Action; Range: 30ft",
          "Empower a friendly creature within 30ft for one minute. The target gains +2 to attack rolls and damage rolls, but takes 1d6 damage at the end of each of its turns. This effect may be cancelled at any time.",
          "",
          "**Force Lightning** — Cost: 2 Force Points; Timing: Action; Range: 60ft",
          "Make an attack against a target within 60ft with lightning, dealing 3d10 lightning damage. The target may make a Dexterity saving throw; on a failed saving throw they cannot take Reactions until the start of their next turn.",
          "",
          "**Drain Life** — Cost: 3 Force Points; Timing: Action; Range: 30ft",
          "Drain vitality from a creature within 30ft. The target takes 4d8 damage and you regain hit points equal to a quarter of the damage dealt. The target may make a Constitution saving throw for half damage; on a failed saving throw it has Disadvantage on its next attack roll.",
          "",
          "**Life Sense** — Cost: 1 Force Point; Timing: Action; Range: 30ft",
          "For 1 minute, detect all living creatures within 30ft and know their location. This does not remove the effects of Invisibility.",
          "",
          "**Rending Claws**",
          "Grow claws capable of rending flesh and steel. Gain a 1d10 5ft melee attack.",
          "",
          "**Grasping Tendrils**",
          "Grow tendrils capable of lancing out. Gain a 1d8 20ft ranged attack. On a hit, the target must make a Strength or Dexterity saving throw (its choice) or become Grappled.",
          "",
          "**Acid Spines**",
          "Grow acidic spines capable of being launched through armor. Gain a 1d8 60ft ranged attack."
        ]
      }
    ]
  },
  {
    "id": "sorcerer",
    "name": "Sorin Vey",
    "className": "Sith Inquisitor",
    "subclass": "Sorcerer",
    "concept": "A dangerous Force adept who alternates restraint with overwhelming bursts of power.",
    "hp": 33,
    "ac": 13,
    "initiative": 2,
    "speed": 30,
    "scores": [
      10,
      14,
      13,
      12,
      15,
      18
    ],
    "details": [
      "Starting array: 10, 14, 13, 12, 15, 16 (STR/DEX/CON/INT/WIS/CHA). ASI: CHA +2.",
      "**Saving throws:** STR +3; DEX +5; CON +1; INT +1; WIS +2; CHA +4",
      "**Skills:** Intimidation +3; Lore +4",
      "**Resources:** FP 10/10; Recklessness 0 stacks; Passion 0 stacks",
      "**Ability resolution:** Force attack +7; DC 15 (CHA)",
      "**Starting gear:** Lightsaber, Combat Suit, Portable Holoprojector (armor imposes Stealth Disadvantage); Field Kit.",
      "**Purchases:** Bacta Autoinjector, Smoke Grenade (1,000 cr); **remaining credits:** 500."
    ],
    "sections": [
      {
        "title": "Weapon attacks",
        "lines": [
          "- Lightsaber: +5 to hit; 1d8+2 / 1d10+2 (2H); 5ft reach; Versatile, Melting, Finesse, Luminous"
        ]
      },
      {
        "title": "Niman",
        "lines": [
          "After using a Force Ability that expends at least one Force Point, gain +2 to your next Lightsaber attack roll. After hitting with a Lightsaber attack, increase the range of your next Force Ability by 10ft. Each benefit expires at the end of your next turn and does not stack with itself."
        ]
      },
      {
        "title": "Tier 1 Talent A",
        "lines": [
          "Increase the damage granted by each Force Point spent on Power Overcharge by 1."
        ]
      },
      {
        "title": "How to play",
        "lines": [
          "Use Recklessness only when you can survive retaliation. Force Lightning gains +2 damage; Power Overcharge adds 1d10+1 per extra FP with talent, up to 3 extra FP. Build Passion bonuses through damaging Force Abilities; use a normal saber strike when conserving FP."
        ]
      },
      {
        "title": "Class and subclass features (levels 1–5)",
        "lines": [
          "**Recklessness (L2).** As a Free Action once per turn, sacrifice 2 AC until the end of your next turn. Gain +2 to Force Ability attack rolls and +1 to Force Ability save DCs. If you use Recklessness again on the following turn, increase both the penalty and bonuses by the same amounts, stacking with each consecutive use.",
          "",
          "**Peace is a Lie, There is only Passion (L5).** The first time each turn you deal Force Ability damage, gain +1 to Force Ability attack rolls and save DCs until the end of your next turn. This bonus stacks up to +2.",
          "",
          "**Ionizing Potential (L3).** Force Lightning gains an additional +2 damage. Critical Hits cause Force Lightning to bounce to another target within 60ft of the original target, making a new attack roll against them. Bounces do not apply Power Overcharge. This chain may continue indefinitely; only bounce to a previously affected target if no other suitable previously unaffected target is in range.",
          "",
          "**Unlimited Power (L3).** While Recklessness is active, increase the Critical Hit range of all Force Abilities by 1 (e.g. crits on 19–20 instead of 20).",
          "",
          "**Power Overcharge (L3).** When using a damaging Force Ability, you may spend additional Force Points up to your Proficiency Bonus. For each additional Force Point spent beyond the base cost, deal an additional 1d10 damage to one affected creature. These additional dice apply once, to the first damage instance against one affected creature, and are part of the ability’s damage roll. They do not repeat on later ticks, attacks, or targets."
        ]
      },
      {
        "title": "Selected abilities and Gadgets",
        "lines": [
          "**Force Lightning** — Cost: 2 Force Points; Timing: Action; Range: 60ft",
          "Make an attack against a target within 60ft with lightning, dealing 3d10 lightning damage. The target may make a Dexterity saving throw; on a failed saving throw they cannot take Reactions until the start of their next turn.",
          "",
          "**Drain Life** — Cost: 3 Force Points; Timing: Action; Range: 30ft",
          "Drain vitality from a creature within 30ft. The target takes 4d8 damage and you regain hit points equal to a quarter of the damage dealt. The target may make a Constitution saving throw for half damage; on a failed saving throw it has Disadvantage on its next attack roll.",
          "",
          "**Force Scream** — Cost: 3 Force Points; Timing: Action; Range: 15ft cone",
          "Emit a terrifying scream in a 15ft cone. Creatures in the area take 3d8 psychic damage and must make a Constitution saving throw or become frightened until the end of their next turn.",
          "",
          "**Dread Mark** — Cost: 2 Force Points; Timing: Bonus Action; Range: 60ft",
          "Mark a creature within 60ft for one minute. The first time each turn you damage it, deal an additional 1d6 damage. Once during the duration, you may impose Disadvantage on any one saving throw the target makes. If the target dies while marked, all enemies within 10ft must make a Wisdom saving throw; on a failure, they become Frightened until the start of your next turn.",
          "",
          "**Force Torment** — Cost: 2 Force Points; Timing: Reaction; Range: 30ft",
          "Choose a target within 30ft that is using an ability or Gadget. It makes a Wisdom saving throw. On a failure, it takes 2d6 damage."
        ]
      }
    ]
  }
];
