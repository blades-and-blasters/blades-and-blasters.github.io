// Quick references adapted from the approved v0.3.33 drafts.
// Summary only: full rules and feature-specific exceptions take precedence.
export interface QuickReferenceSection { id: string; title: string; body: string }
export interface QuickReferenceGroup { title: string; sections: QuickReferenceSection[] }

export const playerQuickReference: QuickReferenceGroup[] = [
  {
    "title": "Combat & positioning",
    "sections": [
      {
        "id": "turn-order",
        "title": "Turn order",
        "body": "**Initiative:** Roll d20 + Dexterity modifier. Highest goes first; ties go to highest Dexterity score, then alphabetically. Some creatures roll more than once and act on each result.\n\n**Surprise:** Surprised creatures skip their first turn and cannot React until round two.\n\n**On your turn:** One Action, one Bonus Action, and movement up to your speed by default. Split movement around actions. Your Reaction refreshes at the start of your next turn and normally occurs outside your turn."
      },
      {
        "id": "common-activities",
        "title": "Common activities",
        "body": "**Attack (Action):** Make the attacks your features allow. An ability requiring an Attack can replace an individual attack granted by Extra Attack; an ability requiring an Action uses the Action.\n\n**Dash (Action):** Double movement speed for the turn.\n\n**Disengage:** Avoid Opportunity Attacks when leaving enemy melee reach.\n\n**Ready (Action):** Declare a trigger; spend your Reaction to perform the readied Action when it occurs.\n\n**Bonus Actions:** Draw a weapon, use a bacta hypospray, press a button, reload a Loading weapon, or use a feature that specifies a Bonus Action.\n\n**Opportunity Attack (Reaction):** Make a melee attack when a creature leaves your melee reach without Disengaging."
      },
      {
        "id": "attacks-saving-throws",
        "title": "Attacks & saving throws",
        "body": "**Attack:** d20 + attack modifier; hit if the total equals or exceeds AC. Natural 1 misses; natural 20 hits. On a Critical Hit, roll all damage dice twice.\n\n**Advantage / Disadvantage:** Roll 2d20 and use the higher / lower result. If both apply, roll normally, regardless of number of sources.\n\n**Saving throw:** d20 + relevant save modifier; succeed on a total at least equal to the DC. Natural 1 fails; natural 20 succeeds. Unless stated otherwise, a successful save negates the effect.\n\n**Save DC:** 8 + Proficiency Bonus + relevant ability modifier."
      },
      {
        "id": "cover-exposure",
        "title": "Cover & Exposure",
        "body": "**Half Cover:** +2 AC and +2 to saves against area effects. Partial physical protection or concealment.\n\n**Three-Quarters Cover:** +4 AC and +4 to saves against area effects. Solid protection covering most of the body.\n\n**Line of sight:** Direct engagement requires visibility. If any corner of a target's model is visible, the target can be attacked; Cover may apply.\n\n**Exposure:** An enemy that saw you during your turn can make ranged attacks against you using a position it saw you occupy, until your next turn begins. Determine range and Cover from that exposed position, even if you moved out of sight."
      },
      {
        "id": "range-movement",
        "title": "Range & movement",
        "body": "**Ranged attacks:** Disadvantage if an enemy can make melee attacks against you. Normal range / long range: attacks beyond normal range have Disadvantage, up to the listed long range.\n\n**Elevation:** At least 5ft above the opponent grants +1 to ranged attack rolls and +10ft to applicable ranged attacks, abilities and Gadgets.\n\n**Difficult Terrain:** Each foot traveled costs 2ft of movement.\n\n**Prone:** Melee attacks against you have Advantage; stand by spending 10ft of movement.\n\n**Forced movement:** Does not provoke Opportunity Attacks; stops upon impacting a suitable surface.\n\n**Occupied spaces:** Move through allies, but do not end your turn in their space. Enemy and neutral creatures block passage unless you are at least two sizes larger.\n\n**Falling:** 1d6 damage per 10ft fallen; Dexterity save DC 12, increasing by 2 every 10ft, to avoid falling Prone."
      },
      {
        "id": "area-effects",
        "title": "Area effects",
        "body": "**Radius:** Circle centered on the source. **Cone:** Listed length; equally wide at its far edge. **Line:** 5ft wide, extending from source to target.\n\n**Friendly fire:** All creatures in the area are affected unless specified otherwise. Any overlap with a creature's occupied space counts."
      }
    ]
  },
  {
    "title": "Conditions, damage & equipment",
    "sections": [
      {
        "id": "conditions",
        "title": "Conditions",
        "body": "**Confused:** Roll d10 each turn: 1 — move in a random direction; 2–6 — take no Action and use all movement in a random direction; 7–8 — melee attack a random creature in reach or do nothing if none; 9–10 — act normally.\n\n**Frightened:** Disadvantage on ability checks and attacks while the fear source is in line of sight; cannot willingly approach it.\n\n**Frozen:** Speed 0 and no Reactions until the start of your next turn.\n\n**Jammed:** Blasters and Lightsabers cannot fire or strike; Vibroweapons and Electroweapons deal half damage. Droids, vehicles, Gadgets and electronic systems cannot use electronic actions or abilities until the condition ends.\n\n**Mindbroken:** For 1d4 days, Disadvantage on Wisdom saves; your mind cannot be read.\n\n**Slowed:** −2 AC; no Bonus Actions.\n\n**Stunned:** No Actions, Bonus Actions, Reactions or movement. Attacks against you automatically hit; against a Boss, attacks instead have Advantage."
      },
      {
        "id": "damage-healing-concentration",
        "title": "Damage, healing & Concentration",
        "body": "**Damage:** Temporary HP is depleted before HP. Temporary HP sources add only to Temporary HP; healing restores ordinary HP up to its maximum. Resistance halves specified damage; Immunity negates it.\n\n**Concentration:** One ability at a time. Ends voluntarily, on expiry, using another Concentration ability, falling unconscious or failing the damage-triggered Constitution save (DC 10 or half incoming damage, whichever is higher).\n\n**Stacking:** Identical effects from the same source do not overlap."
      },
      {
        "id": "at-0-hp",
        "title": "At 0 HP",
        "body": "Most NPCs die immediately. PCs and important NPCs roll a d20 each turn: 10+ success; 9 or below failure. Natural 1 = two failures; natural 20 = regain 1 HP. Three successes stabilize you (regain 1 HP in one hour); three failures mean death. Damage at 0 HP adds one death save (the rules do not specify whether this is a failure; confirm with your GM).\n\nHealing at 0 HP restores consciousness and ends death saves. Regaining consciousness normally adds one Exhaustion. Declared nonlethal melee attacks knock targets safely unconscious for one hour, without Exhaustion; Stun Rounds provide a specific ranged exception."
      },
      {
        "id": "weapon-properties",
        "title": "Weapon properties",
        "body": "**Versatile:** One or two hands; two-handed die in parentheses.\n\n**Melting:** Double damage to terrain and objects; +1 to attack rolls.\n\n**Finesse:** Dexterity instead of Strength.\n\n**Double Strike:** Attack two different targets as part of one attack; never the same target twice.\n\n**Luminous:** Dim light in a 15ft radius.\n\n**Heavy:** Strength 13 required for proficient use.\n\n**Reach:** +5ft melee range.\n\n**Two-Handed:** Requires both hands.\n\n**Light:** May be used as an offhand weapon.\n\n**Clumsy:** Disadvantage within minimum range.\n\n**Disintegrator:** Creatures killed are disintegrated.\n\n**High Recoil:** Strength instead of Dexterity. On a miss against physical Cover, deal normal weapon damage to that object; no hit effects or Blast. With Spread Shot, damage each destructible Cover object in the cone once. Apply environmental modifiers and thresholds.\n\n**Blast:** On hit, creatures in the listed radius take half the damage dealt to the primary target.\n\n**Spread Shot:** No normal attack; creatures in cone make Dexterity saves against normal weapon attack DC.\n\n**Vibrocutter:** Critical Hit on 19–20.\n\n**Electrified:** Critical Hit Stuns until start of your next turn.\n\n**Electrowave:** Also attack each target directly behind the primary target within the listed distance; also Electrified.\n\n**Loading:** Reload after firing with a Bonus Action.\n\n**Stun Rounds:** Nonlethal at half normal range; normal damage, unconscious at 0 HP. Damage-dealing ammunition Modifications do not apply."
      },
      {
        "id": "grenades-items",
        "title": "Grenades (Items)",
        "body": "**Thermal Detonator:** 2d6+2 damage, 10ft area.\n\n**Concussion:** 2d4, 10ft area; push hit targets 5ft away.\n\n**Ion:** 1d6, 10ft area; double damage to Shields and Droids.\n\n**Incendiary:** 10ft-radius fire, 3 turns; creatures in it take 1d6 damage.\n\n**Smoke:** 10ft radius, 1 turn; obscures normal vision, not advanced sensors."
      }
    ]
  },
  {
    "title": "Skills, resources & recovery",
    "sections": [
      {
        "id": "skills-by-ability",
        "title": "Skills by ability",
        "body": "**Strength:** Athletics — physical feats, climbing, jumping, swimming, balancing, grappling.\n\n**Dexterity:** Piloting — vehicles and starships; Sleight of Hand — manual dexterity and planting items; Stealth — concealment and quiet movement.\n\n**Constitution:** No associated skill in the current list.\n\n**Intelligence:** Investigation — clues and evidence; Lore — history, cultures and organizations; Perception — notice surroundings; Technology — operate, repair and hack devices.\n\n**Wisdom:** Animal Handling — animals and mounts; Insight — intentions and deception; Medicine — stabilize and treat injuries; Survival — tracking, wilderness and natural hazards.\n\n**Charisma:** Deception — lies and misdirection; Intimidation — threats; Performance — entertainment; Persuasion — tact and reason.\n\n**Collective checks:** Everyone involved rolls the required skill check. Average the results, round up, then compare to DC. Saving throws are always individual.\n\n**Expertise:** Double Proficiency Bonus for the relevant skill."
      },
      {
        "id": "resting-supplies",
        "title": "Resting & Supplies",
        "body": "**Short Rest:** At least 1 hour of light activity. Apply class-specific recovery.\n\n**Long Rest:** At least 8 hours of sleep or light activity. Most class resources recover unless otherwise stated. Supplies are consumed for full benefits.\n\n**Exhaustion:** −2 to all dice rolls per stack. Long Rest removes two stacks per night.\n\n**Supplies:** Carry up to 5; ship storage 50 before module increases. Automatically replenish in a port, city or other major market."
      },
      {
        "id": "equipment-upkeep",
        "title": "Equipment upkeep",
        "body": "**Gadget Slots:** Active loadout capacity. **Gadget Inventory:** Stored capacity. Swap during a rest; class features may permit other swaps. Uses refresh on Long Rest unless specified.\n\n**Modifications:** Respect listed slot capacity and compatibility; one copy of each per item. Install, remove or transfer at an appropriate workshop. Armor modifications work only while worn and do not remove proficiency, Strength or Stealth restrictions."
      },
      {
        "id": "class-resource-recovery",
        "title": "Class resource recovery",
        "body": "Use your class, subclass and talent rules for caps, upgrades and exceptions. Passive gains and venting occur at the end of your turn unless explicitly stated otherwise.\n\n**Jedi Knight:** Focus 0–100; on a hit gain 20 below 50 Focus, otherwise 10. Exchange 20 Focus for 1 FP. FP: 1/level, Long Rest.\n\n**Jedi Consular:** FP: 2/level, Long Rest. Sage: Balance begins at 50 (0–100); +10 on Lightsaber hits, −5 per FP spent. Centered (45–55): +1 FP per combat round. Short Rest: +1 FP per Hit Die spent, even at full HP. Shadow: 5 Focus / 5 Impulse after Long Rest (Short Rest from level 7); spending either grants equal amount of the other. 0 Focus blocks FP use; 0 Impulse gives Lightsaber attack Disadvantage.\n\n**Trooper:** 2 Energy Cells/level; all recover on Short Rest. Action Surge recovers on Short Rest. Vanguard: track Shields separately using its class features.\n\n**Smuggler:** 100 Energy base; +10 at start of own turn and +10 per non-ability attack hit. Ability-generated attacks do not restore Energy.\n\n**Agent:** Base Gadget Slots = level; Inventory = Slots. Gadget uses recover on Long Rest.\n\n**Bounty Hunter:** Base Gadget Slots and Inventory = level; uses recover on Long Rest. Mercenary: vent 5 Heat at start of own turn; base maximum 100. Above 80 Heat take 1d8 self-damage at start of turn, above 90 take 2d8 instead. At 100, abilities disabled until Heat ≤50. Apply subclass upgrades.\n\n**Sith Warrior:** FP: 1/level, Long Rest. Rage: starts at 0; +20 per Lightsaber hit, +10 when hit, −10 end of own turn; maximum 8 × Constitution score. Channel Hatred charges at levels 3, 5, 7, 9, 11, 13, 15, 17; Long Rest. Spend a charge as Bonus Action for up to 1 minute; ends early on completing a turn without attacking or taking damage.\n\n**Sith Inquisitor:** FP: 2/level, Long Rest. Recklessness: −2 AC until end of next turn; +2 Force attack rolls and +1 Force save DC; consecutive uses stack."
      },
      {
        "id": "force-ability-save-abilities",
        "title": "Force Ability save abilities",
        "body": "Knight and Consular: Wisdom. Warrior: Strength. Inquisitor: Charisma. Bounty Hunter's listed ability is Dexterity."
      }
    ]
  }
];

export const gmQuickReference: QuickReferenceGroup[] = [
  {
    "title": "Encounters & adjudication",
    "sections": [
      {
        "id": "encounter-points-ep",
        "title": "Encounter Points (EP)",
        "body": "Sum the individual EP contributions below. Multiply by difficulty, then round down once. Add enemy costs directly; no enemy-count multiplier or requirement to spend the entire budget. EP are provisional, not XP or treasure.\n\n**Per-character Standard EP:**\n\n| Level | EP | Level | EP |\n| --- | --- | --- | --- |\n| 1 | 5 | 10 | 40 |\n| 2 | 10 | 11 | 44.5 |\n| 3 | 15 | 12 | 49.5 |\n| 4 | 20 | 13 | 55 |\n| 5 | 25 | 14 | 61 |\n| 6 | 27 | 15 | 67.5 |\n| 7 | 29.5 | 16 | 74.5 |\n| 8 | 32.5 | 17 | 82 |\n| 9 | 36 | 18 | 90 |\n\n**Difficulty:** Easy ×0.50; Moderate ×0.75; Standard ×1; Hard ×1.25; Severe ×1.50; Overwhelming ×2 or higher.\n\n**Operational danger:** Standard encounters assume a reasonably prepared party. Three consecutive Standard encounters without opportunities for recovery constitute a dangerous operation. Four consecutive Standard encounters constitute a potentially lethal operation, with a substantial risk of character death. Consider remaining HP, resources, equipment and levels.\n\n**Composition:** Large groups of inexpensive enemies may be unusually dangerous. Mix infantry, specialists, commanders and Vehicles. Watch vulnerable low-level PCs in mixed parties. Count external reinforcements separately, not reinforcements already priced into an enemy."
      },
      {
        "id": "enemy-traits",
        "title": "Enemy traits",
        "body": "**Boss:** +4 all saving throws; incoming attacks while Stunned have Advantage, not automatic hits.\n\n**Fast:** Roll Initiative twice; act fully on each turn.\n\n**Unrelenting:** After losing a turn to Stunned or Confused, recover from both; immune to both until end of next turn.\n\n**Droid:** Immune to poison and flesh-specific effects.\n\n**Vehicle:** Immune to poison and organic-specific effects; can be Jammed; not a Droid unless also tagged. Crew included unless stated; directional facing changes only on own turn. Walkers can be Prone.\n\n**Clone:** +2 Wisdom saves when another Clone within 10ft.\n\n**Imperial:** +1 attacks within 15ft of operational allied Vehicle (nonstacking).\n\n**Guerrilla Warfare:** +2 Initiative. **Commander / Commando:** Use statblock; no generic bonus."
      },
      {
        "id": "environmental-destruction",
        "title": "Environmental Destruction",
        "body": "| Structural strength | Threshold |\n| --- | --- |\n| Fragile — windows, furniture | 5 |\n| Light — wooden doors, crates | 10 |\n| Standard — barricades, metal doors | 20 |\n| Reinforced — durasteel walls, bulkheads | 30 |\n| Fortified — bunker walls, blast doors | 50 |\n\n**Resolve each attack or damaging effect separately.** Apply environmental modifiers first; damage below threshold has no effect, at threshold advances one condition, at twice threshold advances two. Healthy → Damaged → Destroyed. No accumulated terrain HP.\n\n**Explosives:** Grenades, rockets and artillery affect destructible Cover in their area; double explosive damage to physical Cover unless already included. Target restrictions (e.g. Blast) still apply. Melting and other modifiers apply as written.\n\n**After damage:** Reassess Cover and line of sight. Destroyed terrain may leave hazards. Track relevant objects or wall sections, not entire buildings. Indestructible structures are permitted. Specific abilities override. Creatures, Vehicles and speeders retain HP/AC."
      },
      {
        "id": "size-movement-hazards",
        "title": "Size, movement & hazards",
        "body": "**Size reference:** Tiny <1×1ft; Small <3×3ft; Medium <5×5ft; Large <10×10ft; Huge <15×15ft.\n\n**Falling:** 1d6 per 10ft, Dexterity save DC 12 increasing by 2 per 10ft to avoid Prone. Forced movement stops at suitable surfaces; no Opportunity Attacks.\n\n**Adjudication:** Specific rules override general rules. Determine DC and consequences from the situation; use collective checks for shared skill challenges, individual saves for effects. Establish objectives, enemy locations, visible terrain, and possible withdrawal routes. Apply actual statblock timing and limits."
      },
      {
        "id": "between-encounters",
        "title": "Between encounters",
        "body": "Record HP, Hit Dice, Exhaustion, Supplies, resource pools, consumables, equipment damage, elapsed time and objectives. A rest must be feasible in the fiction. Use actual class recovery rules and communicate foreseeable interruption risks."
      },
      {
        "id": "rules-requiring-adjudication",
        "title": "Rules requiring adjudication",
        "body": "The current Death rule says damage at 0 HP “adds one death save” without explicitly saying failure. Agree on how to resolve this at your table. The general rules do not specify universal Hit Dice recovery, exact rest healing, a general DC ladder, or generic suffocation/temperature damage. Use GM adjudication where a general rule does not provide a value. Shield-specific rules remain in their granting features."
      }
    ]
  }
];
