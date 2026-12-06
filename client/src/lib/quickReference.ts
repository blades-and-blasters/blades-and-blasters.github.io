import { classes, encounterDifficulties, encounterPointsForLevel, enemyTraits, items, weaponProperties, weaponModificationRules, armorModificationRules } from "./gameData";
import { combatRule, coreMechanic, conditionDefinitions, suppliesDefinition, skillsByAbility } from "./ruleSections";
const named = (entries: readonly {name:string; description:string}[]) => entries.map(entry => `**${entry.name}:** ${entry.description}`).join("\n\n");
const combat = (...ids:string[]) => ids.map(combatRule).join("\n\n");
const standardEPTable = ["| Level | EP | Level | EP |", "| --- | --- | --- | --- |", ...Array.from({length:9}, (_,i)=>`| ${i+1} | ${encounterPointsForLevel(i+1)} | ${i+10} | ${encounterPointsForLevel(i+10)} |`)].join("\n");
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
        "body": combatRule("initiative")
      },
      {
        "id": "common-activities",
        "title": "Common activities",
        "body": combat("turn-structure", "movement") + "\n\n**Loading:** " + weaponProperties.find(p=>p.name==="Loading")!.description
      },
      {
        "id": "attacks-saving-throws",
        "title": "Attacks & saving throws",
        "body": combat("attack-resolution", "saving-throws") + "\n\n" + coreMechanic("Advantage and Disadvantage")
      },
      {
        "id": "cover-exposure",
        "title": "Cover & Exposure",
        "body": combat("cover", "line-of-sight", "exposure")
      },
      {
        "id": "range-movement",
        "title": "Range & movement",
        "body": combat("attack-resolution", "terrain", "movement")
      },
      {
        "id": "area-effects",
        "title": "Area effects",
        "body": combatRule("area-attacks")
      }
    ]
  },
  {
    "title": "Conditions, damage & equipment",
    "sections": [
      {
        "id": "conditions",
        "title": "Conditions",
        "body": named(conditionDefinitions)
      },
      {
        "id": "damage-healing-concentration",
        "title": "Damage, healing & Concentration",
        "body": combat("damage", "healing", "concentration", "stacking-effects")
      },
      {
        "id": "at-0-hp",
        "title": "At 0 HP",
        "body": combat("death", "healing") + "\n\nDamage at 0 HP adds one death save (the rules do not specify whether this is a failure; confirm with your GM).\n\n**Stun Rounds:** " + weaponProperties.find(p=>p.name==="Stun Rounds")!.description
      },
      {
        "id": "weapon-properties",
        "title": "Weapon properties",
        "body": named(weaponProperties) + "\n\n**Stun Rounds — Modifications:** " + weaponModificationRules.find(rule=>rule.title==="Stun Rounds")!.description
      },
      {
        "id": "grenades-items",
        "title": "Grenades (Items)",
        "body": named(items.filter(item=>item.category==="Grenade"))
      }
    ]
  },
  {
    "title": "Skills, resources & recovery",
    "sections": [
      {
        "id": "skills-by-ability",
        "title": "Skills by ability",
        "body": skillsByAbility.map(group=>`**${group.ability}:** ${group.skills.length?group.skills.map(skill=>skill.name).join(", "):"No associated skill in the current list."}`).join("\n\n") + "\n\n" + named(skillsByAbility.flatMap(group=>group.skills)) + "\n\n" + coreMechanic("Collective Rolls") + "\n\n**Expertise:** Double Proficiency Bonus for the relevant skill."
      },
      {
        "id": "resting-supplies",
        "title": "Resting & Supplies",
        "body": coreMechanic("Short Rest vs. Long Rest") + "\n\n" + combatRule("exhaustion") + "\n\n" + suppliesDefinition + "\n\nShip storage may increase with modules. Apply class-specific recovery."
      },
      {
        "id": "equipment-upkeep",
        "title": "Equipment upkeep",
        "body": coreMechanic("Gadget Slots and Inventory") + "\n\nClass features may permit other swaps or specify different recovery.\n\n**Weapon modifications:** " + weaponModificationRules.filter(rule=>["Modification Slots","Installation"].includes(rule.title)).map(rule=>rule.description).join("\n\n") + "\n\n**Armor modifications:** " + armorModificationRules.filter(rule=>["Modification Slots","Installation","Armor restrictions"].includes(rule.title)).map(rule=>rule.description).join("\n\n")
      },
      {
        "id": "class-resource-recovery",
        "title": "Class resource recovery",
        "body": "Use your class, subclass and talent rules for caps, upgrades and exceptions. " + coreMechanic("Resource Regeneration Timing") + "\n\n**Jedi Knight:** Focus 0–100; on a hit gain 20 below 50 Focus, otherwise 10. Exchange 20 Focus for 1 FP. FP: 1/level, Long Rest.\n\n**Jedi Consular:** FP: 2/level, Long Rest. Sage: Balance begins at 50 (0–100); +10 on Lightsaber hits, −5 per FP spent. Centered (45–55): +1 FP per combat round. Short Rest: +1 FP per Hit Die spent, even at full HP. Shadow: 5 Focus / 5 Impulse after Long Rest (Short Rest from level 7); spending either grants equal amount of the other. 0 Focus blocks FP use; 0 Impulse gives Lightsaber attack Disadvantage.\n\n**Trooper:** 2 Energy Cells/level; all recover on Short Rest. Action Surge recovers on Short Rest. Vanguard: track Shields separately using its class features.\n\n**Smuggler:** 100 Energy base; +10 at start of own turn and +10 per non-ability attack hit. Ability-generated attacks do not restore Energy.\n\n**Agent:** Base Gadget Slots = level; Inventory = Slots. Gadget uses recover on Long Rest.\n\n**Bounty Hunter:** Base Gadget Slots and Inventory = level; uses recover on Long Rest. Mercenary: vent 5 Heat at start of own turn; base maximum 100. Above 80 Heat take 1d8 self-damage at start of turn, above 90 take 2d8 instead. At 100, abilities disabled until Heat ≤50. Apply subclass upgrades.\n\n**Sith Warrior:** FP: 1/level, Long Rest. Rage: starts at 0; +20 per Lightsaber hit, +10 when hit, −10 end of own turn; maximum 8 × Constitution score. Channel Hatred charges at levels 3, 5, 7, 9, 11, 13, 15, 17; Long Rest. Spend a charge as Bonus Action for up to 1 minute; ends early on completing a turn without attacking or taking damage.\n\n**Sith Inquisitor:** FP: 2/level, Long Rest. Recklessness: −2 AC until end of next turn; +2 Force attack rolls and +1 Force save DC; consecutive uses stack."
      },
      {
        "id": "force-ability-save-abilities",
        "title": "Force Ability save abilities",
        "body": classes.filter(c=>c.spellcastingAbility).map(c=>`**${c.name}:** ${c.spellcastingAbility}`).join("\n\n")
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
        "body": "Sum the individual EP contributions below. Multiply by difficulty, then round down once. Add enemy costs directly; no enemy-count multiplier or requirement to spend the entire budget. EP are provisional, not XP or treasure.\n\n**Per-character Standard EP:**\n\n" + standardEPTable + "\n\n**Difficulty:** " + encounterDifficulties.map(d=>`${d.name} ×${(d.percent/100).toFixed(2)}${d.name==="Overwhelming"?" or higher":""}`).join("; ") + "." + "\n\n**Operational danger:** Standard encounters assume a reasonably prepared party. Three consecutive Standard encounters without opportunities for recovery constitute a dangerous operation. Four consecutive Standard encounters constitute a potentially lethal operation, with a substantial risk of character death. Consider remaining HP, resources, equipment and levels.\n\n**Composition:** Large groups of inexpensive enemies may be unusually dangerous. Mix infantry, specialists, commanders and Vehicles. Watch vulnerable low-level PCs in mixed parties. Count external reinforcements separately, not reinforcements already priced into an enemy."
      },
      {
        "id": "enemy-traits",
        "title": "Enemy traits",
        "body": named(enemyTraits) + "\n\n**Commander / Commando:** Use statblock; no generic bonus."
      },
      {
        "id": "environmental-destruction",
        "title": "Environmental Destruction",
        "body": combatRule("environmental-destruction")
      },
      {
        "id": "size-movement-hazards",
        "title": "Size, movement & hazards",
        "body": combat("sizes", "terrain", "movement", "specific-vs-general") + "\n\n" + coreMechanic("Collective Rolls") + "\n\nDetermine DC and consequences from the situation. Establish objectives, enemy locations, visible terrain, and possible withdrawal routes. Apply actual statblock timing and limits."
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
