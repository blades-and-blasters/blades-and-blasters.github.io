import { exposureLevels, environmentalHazards, vehicleHazardRows, vehicleHazardRules } from "./environmentalHazards";
import { classes, encounterDifficulties, encounterPointsForLevel, enemyTraits, items, weaponProperties, weaponModificationRules, armorModificationRules, speederRules, speederModules, systemsCriticals } from "./gameData";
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
        "body": combat("turn-structure", "movement", "standard-actions") + "\n\n**Loading:** " + weaponProperties.find(p=>p.name==="Loading")!.description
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
        "body": combat("damage", "healing", "concentration", "stacking-effects", "duration-rounding", "senses")
      },
      {
        "id": "at-0-hp",
        "title": "At 0 HP",
        "body": combat("death", "healing") + "\n\n**Stun Rounds:** " + weaponProperties.find(p=>p.name==="Stun Rounds")!.description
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
        "body": "Use your class, subclass and talent rules for caps, upgrades and exceptions. " + coreMechanic("Resource Regeneration Timing") + "\n\n**Jedi Knight:** Focus unlocks at level 2; 0–100. After a hit resolves gain 20 below 50 Focus, otherwise 10. Free Action: exchange 20 Focus for 1 FP. Cap retained Focus at 50 after combat. FP: 1/level, Long Rest.\n\n**Jedi Consular:** FP: 2/level, Long Rest. Sage: Balance begins at 50 (0–100); +10 on Lightsaber hits, −5 per FP spent. Centered (45–55): +1 FP per combat round. Short Rest (from One with the Force): regain floor(level/3) FP, capped at half maximum FP. Shadow: 5 Focus / 5 Impulse after Long Rest (Short Rest from level 7); spending either grants equal amount of the other. 0 Focus blocks FP use; 0 Impulse gives Lightsaber attack Disadvantage.\n\n**Trooper:** 2 Energy Cells/level; all recover on Short Rest. Action Surge recovers on Short Rest. Vanguard: track Shields separately using its class features.\n\n**Smuggler:** 100 Energy base; +10 at start of own turn and +10 per non-ability attack hit. Ability-generated attacks do not restore Energy.\n\n**Agent:** Base Gadget Slots = level; Inventory = Slots. Gadget uses recover on Long Rest.\n\n**Bounty Hunter:** Base Gadget Slots and Inventory = level; uses recover on Long Rest. Mercenary: at start of turn, take 1d8 self-damage above 80 Heat, 2d8 above 90, then vent 5 Heat. Base maximum 100. At 100, abilities disabled except Emergency Vent until Heat ≤50. Generate Heat after resolving Arsenal Abilities. Apply subclass upgrades.\n\n**Sith Warrior:** FP: 1/level, Long Rest. Rage: starts at 0; +20 per Lightsaber hit, +10 when hit, −10 end of own turn; maximum 8 × Constitution score; reset to 0 after combat. Channel Hatred charges at levels 3, 5, 7, 9, 11, 13, 15, 17; Long Rest. Spend a charge as Bonus Action for up to 1 minute; ends early on completing a turn without attacking or taking damage.\n\n**Sith Inquisitor:** FP: 2/level, Long Rest. Recklessness: −2 AC until end of next turn; +2 Force attack rolls and +1 Force save DC; consecutive uses stack."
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
        "body": "Record HP, Exhaustion, Supplies, resource pools, consumables, equipment damage, elapsed time and objectives. A rest must be feasible in the fiction. Use actual class recovery rules and communicate foreseeable interruption risks."
      },
      {
        "id": "rules-requiring-adjudication",
        "title": "Rules requiring adjudication",
        "body": "Damage at 0 HP adds a failed Death Saving Throw. Rest recovery and personal Shields follow the core rules. Use GM adjudication for a general DC ladder, generic suffocation and unspecified environmental effects, carrying capacity and electronic objects where no specific rule exists."
      }
    ]
  }
];

// Compact summaries supplement the complete, searchable reference bodies above.
export const referenceScanRows: Record<string,readonly (readonly [string,string])[]> = {
 'turn-order': [['Initiative','d20 + Dexterity modifier; highest first.']],
 'common-activities': [['Turn','1 Action, 1 Bonus Action, movement. Reaction refreshes at start of next turn.'],['Dash','Double movement speed; Action.'],['Disengage','Action; no Opportunity Attacks from movement that turn.'],['Grapple / Shove','Replace a melee attack; contested Athletics. Shove 5ft or Prone.'],['Hide / Help','Action.'],['Unarmed','1 + STR modifier damage (minimum 0).']],
 'attacks-saving-throws': [['Hit','d20 + attack modifier ≥ AC. Natural 1 misses.'],['Critical','Roll damage dice twice; natural critical range automatically hits.'],['Save DC','8 + PB + relevant ability modifier.'],['Advantage / Disadvantage','2d20, higher / lower; cancel each other.']],
 'cover-exposure': [['Light Cover','+2 AC and area-effect saves.'],['Heavy Cover','+4 AC and area-effect saves.'],['Total Cover','Blocks line of sight; Exposure may still apply.'],['Exposure','Use a previously exposed position until start of target’s next turn.'],['Defense style','+1 AC against attackers from whom you benefit from physical Cover.']],
 'range-movement': [['Long range','Disadvantage beyond normal range.'],['Difficult Terrain','2ft movement per 1ft traveled.'],['Elevation ≥5ft','+1 to ranged attacks, +10ft range.'],['Falling','1d6 per 10ft; DEX save DC 12 +2 per additional 10ft to avoid Prone.'],['Forced movement','No Opportunity Attacks.']],
 'area-effects': [['Radius','Circle centered at source.'],['Cone','Width at end equals length.'],['Line','5ft wide.'],['Targets','Any occupied space in area; allies and enemies unless stated.']],
 'conditions': conditionDefinitions.map(c=>[c.name,c.description] as const),
 'damage-healing-concentration': [['Resistance X','Subtract X per damage instance after reductions, minimum 0.'],['Shields','Temporary HP; default 10 minutes.'],['Concentration','CON save DC 10 or half incoming damage, whichever is higher.'],['Stacking','Identical effects refresh; different effects stack. Explicit exceptions apply.']],
 'at-0-hp': [['Death save','10+ success; 9 or lower failure.'],['Natural 1 / 20','Two failures / regain 1 HP.'],['Three successes / failures','Stabilize and regain 1 HP in one hour / death.'],['Damage at 0','One failed death save.'],['Regain consciousness','One Exhaustion stack (nonlethal exception).']],
 'weapon-properties': weaponProperties.map(p=>[p.name,p.description] as const),
 'grenades-items': items.filter(i=>i.category==='Grenade').map(i=>[i.name,i.description] as const),
 'skills-by-ability': skillsByAbility.map(g=>[g.ability,g.skills.map(s=>s.name).join(', ')||'None'] as const),
 'resting-supplies': [['Short Rest (1h)','Restore HP to half maximum (round down) if below; specified resource recovery.'],['Long Rest (8h)','1 Supplies per creature; full HP and normal recovery, remove 2 Exhaustion stacks. Without Supplies: Short Rest benefits.'],['Exhaustion','−2 per stack to roll totals.']],
 'equipment-upkeep': [['Gadget swaps','Long Rest or 1 hour downtime with stored inventory access.'],['Modifications','Stay within slot capacity; use appropriate workshop.']],
 'class-resource-recovery': [['Jedi Knight / Sith Warrior','FP 1/level, Long Rest.'],['Consular / Inquisitor','FP 2/level, Long Rest.'],['Trooper','2 Energy Cells/level, Short Rest.'],['Agent / Bounty Hunter','Base Gadget Slots = level; uses Long Rest.'],['Smuggler','+10 Energy start of turn and non-ability hits.']],
 'force-ability-save-abilities': classes.filter(c=>c.spellcastingAbility).map(c=>[c.name,c.spellcastingAbility!] as const),
 'encounter-points-ep': [['Budget','Sum character EP, multiply difficulty, round down once.'],['Enemies','Add costs directly; no count multiplier.'],['Operation','3 consecutive Standard encounters without recovery are dangerous; 4 potentially lethal.']],
 'enemy-traits': enemyTraits.map(e=>[e.name,e.description] as const),
 'environmental-destruction': [['Fragile / Light','5 / 10'],['Standard / Reinforced / Fortified','20 / 30 / 50'],['Threshold','One qualifying hit damages; twice threshold or a qualifying hit on damaged object destroys.']],
 'size-movement-hazards': [['Difficult Terrain','Double movement cost.'],['Forced movement','Stops at obstruction; no Opportunity Attacks.'],['Hazards','See dedicated environmental reference.']],
 'between-encounters': [['Track','HP, Exhaustion, Supplies, resources, consumables, equipment damage, time and objectives.']],
 'rules-requiring-adjudication': [['GM discretion','Unspecified DCs, suffocation, carrying capacity, electronics.']],
 'environmental-exposure': exposureLevels.map(e=>[e.severity,`CON DC ${e.dc} every ${e.interval}`] as const),
 'tactical-hazards': environmentalHazards.filter(h=>['electrified-water','fuel-spills','exposed-power-conduits','coolant-leaks','structural-collapse','lava','flash-floods'].includes(h.id)).map(h=>[h.name,h.effect] as const),
};
const lodgingModule=speederModules.find(m=>m.id==='deployable-lodging')!;
referenceScanRows['environmental-exposure']=[...referenceScanRows['environmental-exposure'],['Deployable Lodging','Parked shelter protects up to six Medium creatures from environmental hazards. Enemy interruptions and Supplies rules still apply.']];
referenceScanRows['vehicle-travel-landing']=vehicleHazardRows.map(row=>[row.name,`Speeder: ${row.speeder} Starship: ${row.starship}`] as const);
const environmentalReference:QuickReferenceGroup={title:'Environmental Hazards',sections:[{id:'environmental-exposure',title:'Strategic exposure',body:'Make the listed Constitution save after each unprotected interval; failure adds one Exhaustion stack. Appropriate protection negates the relevant save. See Environmental Hazards for full rules and countermeasures.'+'\n\n**Deployable Lodging:** '+lodgingModule.description},{id:'vehicle-travel-landing',title:'Vehicle travel and landing',body:vehicleHazardRules.join("\n\n")+"\n\n| Hazard | Speeder | Starship |\n|---|---|---|\n"+vehicleHazardRows.map(row=>`| ${row.name} | ${row.speeder} | ${row.starship} |`).join("\n")},{id:'tactical-hazards',title:'Tactical hazard examples',body:'Local hazards use the specified triggers and saving throws. See Environmental Hazards for the full list, protection and timing.'}]};
playerQuickReference.push(environmentalReference);
gmQuickReference.push(environmentalReference);

const vehicleReference:QuickReferenceGroup={title:'Vehicle combat',sections:[{id:'speeder-operation',title:'Speeder operation',body:speederRules.map(r=>`**${r.title}:** ${r.description}`).join("\n\n")},{id:'ship-system-criticals',title:'Systems Criticals',body:systemsCriticals.map(r=>`**${r.roll} — ${r.name}:** ${r.description}`).join("\n\n")}]};
referenceScanRows['speeder-operation']=speederRules.map(r=>[r.title,r.description] as const);
referenceScanRows['ship-system-criticals']=systemsCriticals.map(r=>[`${r.roll} — ${r.name}`,r.description] as const);
playerQuickReference.push(vehicleReference);
gmQuickReference.push(vehicleReference);
