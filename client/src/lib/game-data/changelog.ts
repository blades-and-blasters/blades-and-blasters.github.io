export type ChangelogCategory = string;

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
  {version:"0.3.77", date:"2026-12-25", summary:"Beginner guide clarification.", changes:[{category:"Player Guide",description:"Removed the reference to Dodge from the beginner guide’s combat actions section. No combat mechanics changed."}]},
  {version:"0.3.76", date:"2026-12-25", summary:"Comprehensive onboarding for first-time tabletop RPG players.", changes:[{category:"Player Guide",description:"Added New to Tabletop RPGs?, a standalone Getting Started guide for players with no tabletop or d20 experience. Covers dice, ability scores and proficiency, skills, character creation, attack rolls and saves, combat actions and tactical maps, ability descriptions, recovery and death, equipment, roleplaying, party cooperation, good play and GM adjudication, character tracking and first-session preparation."},{category:"Website",description:"Added interactive dice and ability check demonstrations, worked attack and advantage examples, an annotated battlefield and a locally saved readiness checklist. Linked the beginner guide from Getting Started and indexed its individual sections in site search."}]},
  {version:"0.3.75", date:"2026-12-21", summary:"Intelligence dossier and encounter information rewards.", changes:[{category:"GM Tools",description:"Added the Intelligence Dossier tab to the Operation Planner. Prepare clues, rumors and evidence with private truth, source and reliability alongside explicit player-facing information; mark entries discovered when earned, and link them to existing operation records."},{category:"GM Tools",description:"Encounters can award linked dossier entries individually, create new information rewards, or be filtered by whether they offer information. Player dossier sheets combine discovered entries from selected operations, with copy, text, Markdown and print/PDF sharing without Roll20 APIs."}]},
  {version:"0.3.74", date:"2026-12-21", summary:"Strength-based Intimidation.", changes:[{category:"Core Rules",description:"Intimidation is now a Strength-based skill instead of Charisma. Proficiency and feature bonuses are unchanged. Updated character creation, skill references, the Coming from 5e guide, pregenerated skill bonuses and printable sheets."}]},
  {version:"0.3.73", date:"2026-12-20", summary:"Sector-filtered faction territory selection.", changes:[{category:"GM Tools",description:"Faction territorial assignments now use separate sector and planet selectors. Select a sector to see only planets in that sector, or assign the faction directly to the entire region. Unassigned worlds remain accessible separately; existing assignments and direct planet links are preserved."}]},
  {version:"0.3.72", date:"2026-12-20", summary:"Faction tracking and improved planetary tools.", changes:[{category:"GM Tools",description:"Added the Faction Tracker with editable faction profiles, independent power and territorial influence, relationships with other factions and party disposition, public and secret information, and persistent sector/planet assignments. Linked factions appear in planet and sector profiles and operation snapshots."},{category:"GM Tools",description:"Planet hazards now show their mechanical effects and protection on hover or keyboard focus, using the canonical Environmental Hazards data."},{category:"GM Tools",description:"Generate merchant here now creates and selects a new merchant using the planet’s defaults, sector and active event market. Existing merchants remain intact; refreshing the generator does not duplicate the new merchant."}]},
  {version:"0.3.71", date:"2026-12-20", summary:"Persistent planet generation and local campaign context.", changes:[{category:"GM Tools",description:"Added a Planet Generator with 10,617 possible names, ten world types, coherent environmental conditions, points of interest, local developments, and editable saved planet profiles. Link planets to sectors and export player briefings or GM backups."},{category:"GM Tools",description:"Planetary and active-event trade trends now feed the Merchant Generator; create operations with local conditions, points of interest and active events. Existing merchant and operation records remain independent snapshots."}]},
  {version:"0.3.70", date:"2026-12-20", summary:"Galactic Sector Tracker and regional merchant markets.", changes:[{category:"GM Tools",description:"Added an editable campaign tracker with fifteen broad starting regions, political control, independent economic and security statuses, public and secret factions and locations, trade profiles, two-way connections, active events, editable market event templates and resolved history. Regions can be added, split, merged or deleted. Local persistence, JSON backups and separate spoiler-controlled player briefings are provided."},{category:"GM Tools",description:"Merchants can explicitly apply or refresh sector defaults including regional trade, active economic event effects and restricted trade lots, without altering saved inventories. Local location profiles and manual circumstances take precedence; original rarity, access, pricing and Exceptional stock rules remain intact. The Operation Planner can start a new operation with the selected sector’s GM-only snapshot."},{category:"GM Guide",description:"Added campaign-scale tracker guidance, navigation and links to merchant and operation preparation."}]},
  {version:"0.3.69", date:"2026-12-20", summary:"Distinct Prosperous and Impoverished merchant markets.", changes:[{category:"GM Tools",description:"Prosperous merchants generate 25% more automatic stock entries, favor Rare and Very Rare equipment and no longer generate buying offers for Common equipment, with Trade Goods exempt. Impoverished markets generate 25% fewer automatic stock entries, favor Common and Uncommon equipment, reject luxury Trade Goods as wanted goods and only stock or order locally produced luxuries. Non-local essential commodities become Scarce and receive broader purchase demand. Stock counts are rounded to the nearest whole entry. Existing rarity ceilings, exceptional stock chances, manually set stock counts, saved offers and locked entries remain unchanged."}]},
  {version:"0.3.68", date:"2026-12-20", summary:"Merchant procurement opportunities and rounded prices.", changes:[{category:"GM Tools",description:"Added optional procurement proposals with offer, requirement, additional payment and complication. Full merchant generation has a 15% chance to suggest an opportunity; GMs can also generate, write, edit, lock or remove one. Opportunities use the merchant’s context and current eligible special orders, are saved and exported, and do not add stock or override acquisition rules."},{category:"GM Tools",description:"Generated selling, buying and special-order prices now round to the nearest 10 credits after price modifiers, rounding buying prices upward as needed to maintain the 105% premium. Previously saved and manually entered prices are unchanged."},{category:"GM Guide",description:"Added merchant procurement guidance linking special orders, barter, logistical challenges and salvage without adding crafting recipes or new mandatory rules."}]},
  {version:"0.3.67", date:"2026-12-20", summary:"Salvage guidance and expanded merchant demand.", changes:[{category:"GM Guide",description:"Expanded the economy chapter with battlefield loot, salvage opportunities, suggested restoration costs, recovery of Modifications and Modules, and GM-approved trade goods as repair materials or barter. No mandatory salvage or repair subsystem added."},{category:"GM Tools",description:"Broadened wanted goods by merchant quality, specialist needs and local imports. Removed buying quantities and total demand value from the generator, saves and exports while retaining finite selling stock and special orders. Legacy demand entries retain their prices and locks; purchase quantities are discarded. Generated demand premiums and Exceptional availability rules are unchanged."},{category:"Items",description:"Clarified that Trade Goods may be used for barter or GM-approved restoration materials without granting automatic mechanical or Supplies benefits."}]},
  {version:"0.3.66", date:"2026-12-17", summary:"Expedition lodging and vehicle environmental hazards.", changes:[{category:"Speeders",description:"Added Deployable Lodging: a non-repeatable 4-slot, 25,000-credit module with shelter for six Medium creatures. Occupants are protected from environmental hazards while deployed; enemy action and Supplies requirements remain unchanged. Added lodging capacity to the configuration calculator."},{category:"Rules",description:"Renamed Extreme Cold and Extreme Heat to Severe Cold and Severe Heat, without changing exposure severity or old hazard anchors. Added Deep Forest, Mountainous Terrain and Dense Urban Ruins, plus strategic vehicle travel and landing rules for nine hazards. Half-speed travel penalties do not compound; difficult landings use Piloting checks, with safe landing sites bypassing them."},{category:"Website",description:"Added the vehicle hazard table and links to Speeder, Starship and Quick Reference pages, indexed vehicle hazards in site search, updated planetary profiles and referenced the new mechanics in the transition guide."}]},
  {version:"0.3.65", date:"2026-12-17", summary:"Expanded the Coming from 5e guide.", changes:[{category:"Website",description:"Reworked the transition guide around mechanical differences in ability scores, advancement, Force and Gadget resources, tactical combat, action economy, conditions, equipment, recovery, collective checks and vehicles. Added worked examples and corrected outdated summaries; no gameplay mechanics changed."}]},
  {version:"0.3.64", date:"2026-12-15", summary:"Corrected environmental inline rule definitions.", changes:[{category:"Website",description:"Separated environmental exposure tooltips from the combat Exposure targeting rule, restricted hazard prose annotations to relevant mechanics and corrected whole-name equipment matching. Environmental quick-reference rows use the same context. No hazard mechanics changed."}]},
  {version:"0.3.63", date:"2026-12-15", summary:"Armor specialization, revised Fighting Styles, environmental hazards and more compact rules references.", changes:[{category:"Armor",description:"Revised 24 existing modifications, replaced Load Distribution with Adaptive Suspension, removed Compression Frame and added Airtight Seals. Existing saved IDs for renamed upgrades remain valid; retired Compression Frame is removed from saved workshop and merchant records."},{category:"Fighting Styles",description:"Defense grants +1 AC only while benefiting from physical Cover against an attacker. Gadgeteer becomes Combined Arsenal, increasing Gadget save DC by 2 against a creature damaged by a weapon attack during the same turn."},{category:"Rules",description:"Added 66 Environmental Hazards (36 strategic, 30 tactical), separating strategic preparation and exposure from tactical battlefield hazards, with exposure severity, planetary profiles, weather generation and countermeasure links. Added five survival items."},{category:"Website",description:"Renamed Rules to Core Rules without changing its URL, made condition cards content-sized, replaced standalone glossary with source links and retained inline definitions/search, redesigned Quick Reference with compact tables and expandable details, moved Speeder Rules above compact module tables and Systems Criticals above Crew Actions."}]},
  {version:"0.3.62", date:"2026-12-13", summary:"Removed everyday gear from merchant roll tables.", changes:[{category:"GM Tools",description:"Everyday gear is implicit stock, excluded from every merchant list and manual catalogue picker. Legacy everyday entries are removed when loading or importing merchants, including locked everyday entries; all other saved stock and prices are retained. Replaced the everyday gear reference table with a short availability note. The full Items catalogue is unchanged."}]},
  {version:"0.3.61", date:"2026-12-13", summary:"Simplified the Merchant Generator.", changes:[{category:"GM Tools",description:"Removed the standalone Trade Run Calculator. Merchant stock, buying offers, special orders, saved records and trading rules remain unchanged."}]},
  {version:"0.3.60", date:"2026-12-13", summary:"Everyday gear no longer fills limited merchant stock.", changes:[{category:"GM Tools",description:"Ordinary utility gear is normally available at catalogue prices without rolling. Generated stock, demand and special orders focus on meaningful acquisition and trading opportunities. Added a collapsible everyday gear reference and included the rule in merchant exports. Existing saved and locked entries, item prices and trade rules are unchanged."}]},
  {version:"0.3.59", date:"2026-12-12", summary:"Expanded contraband and regulated trade cargo.", changes:[{category:"Equipment",description:"Added eight trade-only commodities, including Death Sticks, spice variants, illicit technology and Tibanna Gas. Existing Spice is now treated as a trade lot at its original price."},{category:"GM Tools",description:"Black-market contacts generate limited contraband stock and premium buying offers; regulated Tibanna Gas is also available through suitable legitimate suppliers. No changes to existing prices, combat rules or saved merchant records."}]},
  {version:"0.3.58", date:"2026-12-12", summary:"Revised merchant purchasing premiums.", changes:[{category:"GM Tools",description:"Generated wanted goods now pay at least 105% of catalogue value, with greater premiums for scarcity. Generated buying lists exclude the merchant’s own stock and special orders. Saved and locked prices remain unchanged; regenerate unlocked demand to apply the new pricing."}]},
  {version:"0.3.57", date:"2026-12-12", summary:"Added contextual merchants and trade goods.", changes:[{category:"GM Tools", description:"Generate finite selling stock, purchasing demand and special orders from location, specialty, circumstances and dealer quality. Save, lock, edit, regenerate and export merchants locally. Eligible Exclusive specialists have a single 5–20% chance of stocking one Exceptional item."},{category:"Equipment",description:"Added 22 trade-only goods with per-lot base values; merchant availability and prices vary by market. Gadgets remain excluded. No existing item prices or combat rules changed."}]},
  { version: "0.3.56", date: "2026-12-12", summary: "Mechanical consistency audit and rules revision.", changes: [
    {category:"Rules",description:"Reworked recovery, removed expendable Hit Dice, defined missing conditions and standard actions, clarified timing, stacking, flat Resistance, personal Shields, critical hits and Exhaustion."},
    {category:"Classes",description:"Clarified class resources, action economy, companion commands and recovery, Force alignment restrictions, Presents and Sith abilities."},
    {category:"Equipment",description:"Revised Force abilities, Gadgets, Spread Shot, Blast and Gravity Amplifier; added Emergency Shield Generator."},
    {category:"Vehicles",description:"Clarified ship critical thresholds, Shield regeneration, charge-up, movement and mounted combat."},
    {category:"Website",description:"Updated rules references, example builds and Character Workshop baseline calculations."},
  ] },
  { version: "0.3.55", date: "2026-12-12", summary: "Refined combat styles, cover terminology and rule navigation.", changes: [
    { category: "Classes", description: "At level 7, Jedi Knights gain Adaptive Stance, allowing a Lightsaber Stance change on a Short Rest. Troopers gain the equivalent Fighting Style flexibility through Tricks of the Trade; existing Gadget benefits remain unchanged." },
    { category: "Styles", description: "Clarified Fighting Style eligibility as Trooper and Bounty Hunter. Makashi’s +2 attack bonus does not stack with itself." },
    { category: "Rules", description: "Renamed Half Cover to Light Cover and Three-Quarters Cover to Heavy Cover, retaining +2 and +4 bonuses respectively. Standardized complete obstruction as Total Cover; Line of Sight and Exposure continue to apply normally." },
    { category: "Website", description: "Audited inline glossary matching, clarified ambiguous terms and added class and subclass links to start preselected Character Workshop builds without overwriting saved characters." },
  ] },
  { version: "0.3.54", date: "2026-12-09", summary: "Replaced the import-dependent Roll20 prototype with a native MVP.", changes: [{category:"Website",description:"Removed legacy Roll20 import buttons and GM commands. The native Roll20 sheet builds characters and NPCs within Roll20 using bundled B&B rules, without Mod Scripts or runtime website access. Corrected Agent skill selection in the Workshop so Any permits the actual skill list. No mechanical changes."}] },
  { version: "0.3.53", date: "2026-12-09", summary: "Added Roll20 alpha export support.", changes: [{category:"Website", description:"Character Workshop and Bestiary provide versioned Roll20 import packets; the Encounter Calculator and Operation Planner provide GM roster commands for the optional B&B Roll20 Mod. A separate custom-sheet package includes native rolls, baseline statistics and the NPC library. No mechanical changes."}] },
  { version: "0.3.52", date: "2026-12-09", summary: "Expanded and revised purchasable items.", changes: [
    { category: "Items", description: "Added 23 tactical, infiltration, engineering and survival items, bringing the catalogue to 57. Clarified grenade activation and range, increased Concussion Grenade displacement to 10ft and Smoke Grenade duration to two turns, and specified Incendiary Grenade damage timing. Reduced Portable Holoprojector to 1,000 credits and Commlink to 500 credits." },
    { category: "Items", description: "Clarified medical activation and Stim Injector timing and non-stacking; healing amounts and prices are unchanged. Renamed Forgery Kit to Disguise Kit, NVGs to Night Vision Goggles, Firestarter to Igniter, Handcuffs to Binders and Goggles to Protective Goggles. Refined existing tool and survival descriptions. Gadgets remain class features, not purchasable items." },
    { category: "Website", description: "Kept the compact Items layout, added category filters and item search links, and updated starting equipment and pregenerated character references." },
  ] },
  { version: "0.3.51", date: "2026-12-07", summary: "Restricted Workshop talent trees to the selected subclass.", changes: [{ category: "Website", description: "The Character Workshop displays only the selected subclass’s talent tree. Other saved talent selections are retained but inactive, excluded from statistics, point totals and summaries. No rules changes." }] },
  { version: "0.3.50", date: "2026-12-07", summary: "Added the prototype Character Workshop.", changes: [{ category: "Website", description: "Experiment with level 1–18 builds, ability scores and ASIs, skill choices, talent trees, Force abilities, Gadgets, subclass options and equipment. Includes baseline calculations, advisory build checks, local saving, duplication, comparisons and JSON backup/import. No rules changes." }] },
  {
    version: "0.3.49",
    date: "2026-12-07",
    summary: "Added an interactive Operation Planner walkthrough and default example.",
    changes: [
      { category: "Website", description: "Operation False Flag is selected automatically in a fresh planner. A separate editable walkthrough explains every section, links, opposition, clocks and exports. Existing local libraries receive missing starters once, preserving saved work and the active operation. Deleted starter operations stay deleted; either can be loaded again manually." },
    ],
  },
  {
    version: "0.3.48",
    date: "2026-12-07",
    summary: "Simplified speeder operation and starship transport.",
    changes: [
      { category: "Speeders", description: "Mounting or dismounting a speeder requires a Bonus Action. All occupants have Half Cover. Any speeder fits aboard a Light Freighter or larger starship without a Cargo Bay or additional Module Slots." },
    ],
  },
  {
    version: "0.3.47",
    date: "2026-12-07",
    summary: "Added Security Forces and defensive encounter generation.",
    changes: [
      { category: "Enemies", description: "Added Security Guard (20 EP), Patrol Droid (20), Riot Officer (30), Detention Officer (30), Security Technician (35), Suppressor (50), Automated Security Turret (75), Security Enforcer Droid (90), Rapid Response Officer (110) and Security Marshal (150). All have Overwatch; the turret has a fixed 90° firing arc and the Marshal’s Lockdown applies only to enemies starting their turns within its zone." },
      { category: "Encounter Calculator", description: "Security Forces favor defensive mixed formations and mobile support for turrets, discourage turret-only rosters and turret stacking, support Command Group, and warn about Overwatch and fixed firing arcs. EP calculations and other faction profiles are unchanged." },
    ],
  },
  {
    version: "0.3.46",
    date: "2026-12-07",
    summary: "Added the Criminals faction and mixed-crew encounter generation.",
    changes: [
      { category: "Enemies", description: "Added Gangster (12 EP), Tagger (20), Saboteur (20), Smasher (40), Veteran (50), Torch (50), Cutthroat (55), Enforcer (65), Mercenary (100) and Underworld Executioner (150). All have Dirty Fighter: deal +2 damage against enemies suffering a negative condition or other ongoing impairment." },
      { category: "Encounter Calculator", description: "Criminal generation favors mixed crews with complementary control and payoff roles, discourages overstacking Taggers and Saboteurs, and does not offer Command Group for this faction." },
    ],
  },
  {
    version: "0.3.45",
    date: "2026-12-07",
    summary: "Added the Beasts faction and species-aware encounter generation.",
    changes: [
      { category: "Enemies", description: "Added Womp Rat (5 EP), Gorger (12), Nydak (35), Mogu (55), Vornskyr (60), Wampa (65), Skriton (120), Gundark (140) and Rancor (220). All have the Beast trait: at half HP, lose 2 AC and gain +2 to attack and damage rolls for the rest of combat." },
      { category: "Encounter Calculator", description: "Beast generation prioritizes single-species rosters within the existing ±10% tolerance. Mixed-species rosters are a fallback when constraints prevent a pure roster; Command Group is unavailable for Beasts." },
    ],
  },
  {
    version: "0.3.44",
    date: "2026-12-07",
    summary: "Added procedural encounter generation to the Encounter Calculator.",
    changes: [
      { category: "Website", description: "Generate faction-specific rosters within ±10% of the party EP budget. Supports Horde, Mixed, Elite and Command Group preferences, Boss restrictions, optional enemy-count limits, and locked enemy quantities. Offers the closest feasible alternative for explicit approval when the target range is impossible. Existing EP values and combat rules are unchanged." },
    ],
  },
  {
    version: "0.3.43",
    date: "2026-12-05",
    summary: "Simplified mental control conditions and made critical failures ability-specific.",
    changes: [
      { category: "Conditions", description: "Replaced Confused with Disoriented: choose between voluntary movement and an Action; no Bonus Actions or Reactions. Forced movement is unaffected. Removed Mindbroken." },
      { category: "Shadow", description: "Shroud Minds now inflicts Disoriented; Blanken Mind's critical failure retains the intended effect but erases an additional 15 minutes of memories preceding the normal window." },
      { category: "Force Abilities", description: "Viral Madness now inflicts Disoriented. Mind Probe's critical failure yields incomplete fragments instead of the chosen information and prevents another attempt for one day. Dominate Will retains its existing critical-failure restriction on repeat saves until damage is taken." },
      { category: "Enemy Traits", description: "Unrelenting now applies only to Stunned." },
    ],
  },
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
