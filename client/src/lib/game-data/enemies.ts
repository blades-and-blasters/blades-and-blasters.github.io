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
    encounterPoints: 10,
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
    encounterPoints: 25,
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
    encounterPoints: 50,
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
        description: "Choose up to three enemies within 300 feet. Until the start of the ST-X's next turn, Networked Droids gain +2 on weapon attacks against them and ignore Light Cover.",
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
        description: "Serves as Light Cover for a single friendly hiding behind it. Upon losing 20 HP, the shield is destroyed — the Shieldbearer loses 4 AC, gains 10ft movement, and may no longer serve as cover. Even if healed, the shield is not repaired.",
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
        "description": "The pilot is a Stormtrooper with 24 HP and AC 15, benefiting from Heavy Cover while mounted. The pilot may be targeted separately. If the pilot is incapacitated, the walker becomes inoperable. Pilot and walker share one turn and one set of Actions, Bonus Actions and Reactions. The pilot is included in the AT-RT’s EP cost. If the walker is destroyed, the full excess damage is dealt to its pilot; a surviving pilot may continue fighting as a Stormtrooper."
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
        "description": "Designate a visible creature within weapon range (150/600ft) and Concentrate until the start of your next turn. If Concentration is maintained, make a ranged weapon attack against that creature at +7 to hit, dealing 5d10+4 damage on a hit. The attack ignores Light Cover and Heavy Cover; normal line of sight and Exposure rules still apply. Charging consumes the entire Action and cannot be substituted for one attack through Extra Attack. Releasing the shot requires no additional Action. The charge is visibly and audibly apparent."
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
        "description": "Once per combat. Designate a visible creature within weapon range (300/900ft) and Concentrate until the start of your next turn. If Concentration is maintained, make a ranged weapon attack against that creature at +7 to hit, dealing 3d10+3 damage on a hit. This attack ignores Light Cover. Normal line of sight and Exposure rules still apply. Moving while lining up the shot breaks Concentration. Charging consumes the entire Action; releasing the shot requires no additional Action. The preparation is visibly apparent. The use is expended when charging begins."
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
        "description": "Once per combat. Designate a visible creature within weapon range (300/900ft) and Concentrate until the start of your next turn. If Concentration is maintained, make a ranged weapon attack against that creature at +9 to hit, dealing 4d12+4 damage on a hit. This attack ignores Light Cover and Heavy Cover. Normal line of sight and Exposure rules still apply. Moving while lining up the shot breaks Concentration. Charging consumes the entire Action; releasing the shot requires no additional Action. The preparation is visibly apparent. The use is expended when charging begins."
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
  // ── BEASTS ──────────────────────────────────────────────────────────────────
  {
    "id": "womp-rat",
    "encounterPoints": 5,
    "name": "Womp Rat",
    "faction": "Beasts",
    "size": "Small",
    "ac": 11,
    "hp": 6,
    "speed": "35ft",
    "str": 6,
    "dex": 14,
    "con": 10,
    "int": 2,
    "wis": 12,
    "cha": 4,
    "traits": [
      "Beast"
    ],
    "actions": [
      {
        "name": "Pack Tactics",
        "type": "passive",
        "description": "Gains Advantage on attack rolls against a creature that another Womp Rat has attacked this round, whether or not that attack hit."
      },
      {
        "name": "Bite",
        "type": "action",
        "description": "Melee Weapon Attack. +3 to hit, 5ft reach. Hit: 1d4+1 damage."
      }
    ],
    "tactics": "Womp Rats swarm isolated targets, relying on numbers and Pack Tactics. Focused attacks can quickly reduce the pack’s effectiveness."
  },
  {
    "id": "gorger",
    "encounterPoints": 12,
    "name": "Gorger",
    "faction": "Beasts",
    "size": "Medium",
    "ac": 12,
    "hp": 16,
    "speed": "30ft",
    "str": 14,
    "dex": 12,
    "con": 12,
    "int": 3,
    "wis": 10,
    "cha": 4,
    "traits": [
      "Beast"
    ],
    "actions": [
      {
        "name": "Claws",
        "type": "action",
        "description": "Melee Weapon Attack. +4 to hit, 5ft reach. Hit: 1d6+2 damage."
      },
      {
        "name": "Leap Preparation",
        "type": "bonus",
        "description": "Prepare to leap up to 30ft in a designated direction. The direction is apparent to other creatures. The preparation lasts until the end of the Gorger’s next turn; it cannot prepare another Leap while one is pending."
      },
      {
        "name": "Leap",
        "type": "action",
        "description": "On the turn after Leap Preparation, if able to move, leap along the designated path, stopping at an obstacle or the first creature encountered. Make a melee attack against that creature at +5 to hit. On a hit, latch onto it and savage it for 3d6+2 damage before releasing it."
      }
    ],
    "tactics": "Gorgers attack with their claws while preparing a leap. Avoid the visibly telegraphed path or interrupt the Gorger before it can leap."
  },
  {
    "id": "nydak",
    "encounterPoints": 35,
    "name": "Nydak",
    "faction": "Beasts",
    "size": "Large",
    "ac": 14,
    "hp": 42,
    "speed": "35ft",
    "str": 18,
    "dex": 10,
    "con": 16,
    "int": 3,
    "wis": 10,
    "cha": 6,
    "traits": [
      "Beast"
    ],
    "actions": [
      {
        "name": "Heavy Swing",
        "type": "action",
        "description": "Melee Weapon Attack. +5 to hit, 10ft reach. Hit: 2d8+4 damage."
      },
      {
        "name": "Clumsy Leap",
        "type": "action",
        "description": "Move up to 30ft in a straight line without consuming normal movement. After each 10ft of movement, make a cleaving attack against all other creatures within 5ft. Roll separately against each creature: +5 to hit, 1d8+4 damage per hit. A creature may be hit by more than one cleave. After completing the movement or being stopped by an obstacle, fall Prone."
      }
    ],
    "tactics": "Nydaks use Clumsy Leap against clustered prey, attacking recklessly and leaving themselves vulnerable during recovery."
  },
  {
    "id": "mogu",
    "encounterPoints": 55,
    "name": "Mogu",
    "faction": "Beasts",
    "size": "Large",
    "ac": 15,
    "hp": 65,
    "speed": "35ft",
    "str": 20,
    "dex": 12,
    "con": 18,
    "int": 4,
    "wis": 12,
    "cha": 6,
    "traits": [
      "Beast"
    ],
    "actions": [
      {
        "name": "Clobber",
        "type": "action",
        "description": "Melee Weapon Attack. +6 to hit, 10ft reach. Hit: 2d10+5 damage."
      },
      {
        "name": "Grab",
        "type": "action",
        "description": "Melee Weapon Attack. +9 to hit, 10ft reach. On a hit, grab a Medium or smaller creature, dealing no damage. The grabbed creature moves with the Mogu, cannot move independently, and has Disadvantage on attack rolls. The Mogu can hold only one creature at a time. If the Mogu takes a cumulative 30 damage while holding it, the target is released immediately. Killing the Mogu also releases the target."
      },
      {
        "name": "Ground Slam",
        "type": "action",
        "description": "On the turn following a successful Grab, slam the grabbed creature into the ground for 5d10+5 damage and knock it Prone before releasing it. No additional attack roll is required. If the Mogu does not perform Ground Slam on that turn, release the target at the end of the turn."
      }
    ],
    "tactics": "Mogu isolate prey with Grab and threaten a devastating Ground Slam. Concentrate damage on the Mogu to rescue an ally before its next Action."
  },
  {
    "id": "skriton",
    "encounterPoints": 120,
    "name": "Skriton",
    "faction": "Beasts",
    "size": "Large",
    "ac": 16,
    "hp": 75,
    "speed": "30ft",
    "str": 20,
    "dex": 10,
    "con": 20,
    "int": 2,
    "wis": 12,
    "cha": 4,
    "traits": [
      "Beast"
    ],
    "actions": [
      {
        "name": "Armored Pincer",
        "type": "passive",
        "description": "Immune to damage originating within its forward 90° arc. For area attacks, determine direction from the origin of the effect. Effects without a directional origin deal damage normally. The Skriton may change facing freely during its turn; its facing remains fixed outside its turn."
      },
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "The Skriton may make one Pincer attack and one Tail attack per Action."
      },
      {
        "name": "Pincer",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, 10ft reach. Hit: 2d10+5 damage. May only target creatures within its forward 90° arc."
      },
      {
        "name": "Tail",
        "type": "action",
        "description": "Melee Weapon Attack. +6 to hit, 15ft reach. Hit: 1d12+4 damage. May target creatures in any direction."
      }
    ],
    "tactics": "Skritons orient their armored pincers toward the greatest immediate threat while using their tails to attack flanking prey. Surround them rather than attempting to overwhelm their frontal immunity."
  },
  {
    "id": "wampa",
    "encounterPoints": 65,
    "name": "Wampa",
    "faction": "Beasts",
    "size": "Large",
    "ac": 13,
    "hp": 60,
    "speed": "40ft",
    "str": 20,
    "dex": 16,
    "con": 16,
    "int": 4,
    "wis": 14,
    "cha": 6,
    "traits": [
      "Beast"
    ],
    "actions": [
      {
        "name": "Natural Ambusher",
        "type": "passive",
        "description": "The Wampa has Advantage on Stealth checks."
      },
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "This creature may attack twice per Action."
      },
      {
        "name": "Rending Claws",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, 5ft reach. Hit: 2d8+5 damage."
      }
    ],
    "tactics": "Wampas stalk prey from concealment, favoring isolated targets and relying on devastating attacks rather than prolonged defense."
  },
  {
    "id": "vornskyr",
    "encounterPoints": 60,
    "name": "Vornskyr",
    "faction": "Beasts",
    "size": "Medium",
    "ac": 15,
    "hp": 50,
    "speed": "45ft",
    "str": 16,
    "dex": 18,
    "con": 14,
    "int": 4,
    "wis": 16,
    "cha": 6,
    "traits": [
      "Beast"
    ],
    "actions": [
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "The Vornskyr may make one Bite attack and one Venomous Tail attack per Action."
      },
      {
        "name": "Bite",
        "type": "action",
        "description": "Melee Weapon Attack. +6 to hit, 5ft reach. Hit: 1d8+3 damage."
      },
      {
        "name": "Venomous Tail",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, 10ft reach. Hit: 1d6+4 damage. The target must succeed on a DC 14 Constitution saving throw or take an additional 2d6 poison damage."
      },
      {
        "name": "Interrupt",
        "type": "reaction",
        "description": "Once per combat. When a hostile creature within 5ft activates an ability, interrupt it, causing the ability to fail before any effects resolve. The triggering Action, Bonus Action, or Reaction and any resources spent are still consumed. Applies to all activated abilities, including Force Abilities, Gadgets and class abilities, but not ordinary weapon attacks, movement or passive features."
      }
    ],
    "tactics": "Vornskyrs close distance quickly and weaken prey with venom. Keep valuable activated abilities out of their immediate reach until Interrupt is spent."
  },
  {
    "id": "gundark",
    "encounterPoints": 140,
    "name": "Gundark",
    "faction": "Beasts",
    "size": "Large",
    "ac": 16,
    "hp": 100,
    "speed": "50ft",
    "str": 22,
    "dex": 16,
    "con": 20,
    "int": 5,
    "wis": 18,
    "cha": 6,
    "traits": [
      "Beast"
    ],
    "actions": [
      {
        "name": "Keen Senses",
        "type": "passive",
        "description": "The Gundark has Advantage on Perception checks."
      },
      {
        "name": "Four-Armed Assault",
        "type": "passive",
        "description": "The Gundark may attack four times per Action."
      },
      {
        "name": "Savage Strike",
        "type": "action",
        "description": "Melee Weapon Attack. +8 to hit, 10ft reach. Hit: 1d8+6 damage."
      }
    ],
    "tactics": "Gundarks relentlessly pursue prey, relying on speed, reach and repeated attacks. They are particularly dangerous once Enraged."
  },
  {
    "id": "rancor",
    "encounterPoints": 220,
    "name": "Rancor",
    "faction": "Beasts",
    "size": "Huge",
    "ac": 17,
    "hp": 220,
    "speed": "40ft",
    "str": 26,
    "dex": 10,
    "con": 24,
    "int": 4,
    "wis": 14,
    "cha": 6,
    "traits": [
      "Beast",
      "Boss",
      "Unrelenting"
    ],
    "actions": [
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "The Rancor may make two Crushing Claw attacks per Action. It may replace one of these attacks with Sweeping Strike, Grab or Devour, provided the requirements of that special attack are met."
      },
      {
        "name": "Crushing Claw",
        "type": "action",
        "description": "Melee Weapon Attack. +10 to hit, 15ft reach. Hit: 2d12+8 damage."
      },
      {
        "name": "Sweeping Strike",
        "type": "action",
        "description": "Make a melee attack against every other creature within a 15ft cone. Roll separately against each creature: +10 to hit, 3d8+8 damage on a hit. Creatures hit must succeed on a DC 18 Strength saving throw or fall Prone."
      },
      {
        "name": "Grab",
        "type": "action",
        "description": "Melee Weapon Attack. +12 to hit, 15ft reach. Hit: 1d8+8 damage. A Large or smaller creature hit is grabbed. It moves with the Rancor, cannot move independently, and has Disadvantage on attack rolls. The Rancor may hold only one creature at a time and cannot Grab while a creature is swallowed. If the Rancor takes a cumulative 40 damage while holding the target, it releases it immediately. Killing the Rancor also releases the target."
      },
      {
        "name": "Devour",
        "type": "action",
        "description": "On the turn following a successful Grab, swallow the grabbed creature for 6d10+8 damage without an additional attack roll. If the Rancor does not Devour it on that turn, release it at the end of the turn. A swallowed creature cannot move independently, attack creatures outside the Rancor or be directly targeted by creatures outside it, but may attack the Rancor from within. At the start of each of the Rancor’s turns, the swallowed creature takes 3d10 damage. If the Rancor takes 40 cumulative damage between its turns while the creature is swallowed, it expels the creature into an adjacent unoccupied space. Killing the Rancor also frees the creature."
      }
    ],
    "tactics": "Rancors use Crushing Claw and Sweeping Strike against prey, and Grab isolated creatures before attempting to Devour them. Rescue grabbed allies immediately. Enrage increases its already devastating offense."
  },
  {
    id: "gangster",
    encounterPoints: 12,
    name: "Gangster",
    faction: "Criminals",
    size: "Medium",
    ac: 13,
    hp: 14,
    speed: "30ft",
    str: 10, dex: 12, con: 12, int: 10, wis: 10, cha: 10,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, 60/240ft range. Hit: 1d6+2 damage.",
      },
    ],
    tactics: "Gangsters rely on numbers, crossfire and Dirty Fighter rather than personal skill. They focus on targets already suffering from the rest of the crew's tricks.",
  },
  {
    id: "veteran",
    encounterPoints: 50,
    name: "Veteran",
    faction: "Criminals",
    size: "Medium",
    ac: 15,
    hp: 48,
    speed: "30ft",
    str: 16, dex: 16, con: 14, int: 10, wis: 10, cha: 10,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Electrotrident",
        type: "action",
        description: "Melee Weapon Attack. +6 to hit, 10ft reach. Hit: 2d8+3 damage.",
      },
      {
        name: "Jetpack Charge",
        type: "action",
        description: "Fly up to 30ft toward a target and make an Electrotrident attack. On a hit, the target is pinned by the trident: it cannot move willingly and has Disadvantage on attacks. Taking 15 cumulative damage while maintaining the pin breaks it immediately.",
      },
      {
        name: "Shock Release",
        type: "action",
        description: "On the turn after a successful Jetpack Charge, if the target remains pinned, shock it for 3d8+3 damage and release it. No additional attack roll is required.",
      },
    ],
    tactics: "Veterans use their jetpacks to isolate a target, pinning it in place so the rest of the crew can capitalize. They are much more dangerous when allies can exploit the pin.",
  },
  {
    id: "smasher",
    encounterPoints: 40,
    name: "Smasher",
    faction: "Criminals",
    size: "Medium",
    ac: 14,
    hp: 42,
    speed: "25ft",
    str: 18, dex: 10, con: 16, int: 8, wis: 10, cha: 8,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Electrohammer",
        type: "action",
        description: "Melee Weapon Attack. +5 to hit, 5ft reach. Hit: 2d10+4 damage. The target must succeed on a DC 14 Constitution saving throw or fall Prone.",
      },
    ],
    tactics: "Smashers lumber toward the nearest reachable target and try to flatten it. They shine when another Criminal can immediately exploit a knocked-down opponent.",
  },
  {
    id: "tagger",
    encounterPoints: 20,
    name: "Tagger",
    faction: "Criminals",
    size: "Medium",
    ac: 13,
    hp: 25,
    speed: "30ft",
    str: 10, dex: 14, con: 12, int: 12, wis: 10, cha: 10,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Blaster",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, 60/240ft range. Hit: 1d8+3 damage.",
      },
      {
        name: "Electrotag",
        type: "bonus",
        description: "Ranged Weapon Attack. +5 to hit, 30ft range. On a hit, attach an electrotag to the target. At the start of the Tagger's next turn, the electrotag activates and the target becomes Stunned for one turn, then the tag becomes inert. The tagged creature or an adjacent ally may remove the tag as a Bonus Action. A creature cannot have more than one active electrotag attached at once.",
      },
    ],
    tactics: "Taggers stay behind cover and force the party to spend Bonus Actions or risk being Stunned. They are weak alone, but very irritating in a supporting role.",
  },
  {
    id: "torch",
    encounterPoints: 50,
    name: "Torch",
    faction: "Criminals",
    size: "Medium",
    ac: 14,
    hp: 40,
    speed: "30ft",
    str: 10, dex: 14, con: 14, int: 10, wis: 10, cha: 10,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Incinerate",
        type: "action",
        description: "Creatures in a 20ft cone must make a DC 14 Dexterity saving throw, taking 3d6 damage on a failure or half on a success. A creature that fails also begins Burning, taking 1d6 damage at the start of each of its turns until it or an adjacent ally uses an Action to extinguish the flames.",
      },
      {
        name: "Sidearm",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, 40/160ft range. Hit: 1d6+2 damage.",
      },
    ],
    tactics: "Torches flush enemies out of cover and leave them Burning, creating easy Dirty Fighter targets. They are especially effective in cramped spaces.",
  },
  {
    id: "saboteur",
    encounterPoints: 20,
    name: "Saboteur",
    faction: "Criminals",
    size: "Medium",
    ac: 13,
    hp: 28,
    speed: "30ft",
    str: 10, dex: 14, con: 12, int: 14, wis: 10, cha: 10,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, 60/240ft range. Hit: 1d6+2 damage.",
      },
      {
        name: "Scramble",
        type: "bonus",
        description: "Choose a creature within 30ft. It must succeed on a DC 14 Intelligence saving throw or one equipped weapon or Gadget becomes Jammed until the end of its next turn.",
      },
    ],
    tactics: "Saboteurs look for technologically dependent enemies to disrupt. Their direct damage is poor; their real value is making someone else easier to exploit.",
  },
  {
    id: "enforcer",
    encounterPoints: 65,
    name: "Enforcer",
    faction: "Criminals",
    size: "Medium",
    ac: 16,
    hp: 68,
    speed: "30ft",
    str: 18, dex: 12, con: 16, int: 10, wis: 12, cha: 10,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Close-Quarters Bully",
        type: "passive",
        description: "The Enforcer has Advantage on attacks against Prone creatures within 10ft.",
      },
      {
        name: "Scattergun",
        type: "action",
        description: "Ranged Weapon Attack. +7 to hit, 20/60ft range. Hit: 2d8+4 damage.",
      },
      {
        name: "Kick",
        type: "bonus",
        description: "Melee Weapon Attack. +7 to hit, 5ft reach. Hit: 1d4+4 damage, and the target is pushed up to 10ft away.",
      },
    ],
    tactics: "Enforcers bully nearby enemies with a scattergun and vicious kicks. They are at their best when someone else has already knocked a target down or locked it in place.",
  },
  {
    id: "cutthroat",
    encounterPoints: 55,
    name: "Cutthroat",
    faction: "Criminals",
    size: "Medium",
    ac: 14,
    hp: 42,
    speed: "40ft",
    str: 12, dex: 18, con: 14, int: 10, wis: 12, cha: 10,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Action.",
      },
      {
        name: "Backstab",
        type: "passive",
        description: "The Cutthroat deals +3 damage when it hits a creature that is within 5ft of another allied Criminal.",
      },
      {
        name: "Vibroknife",
        type: "action",
        description: "Melee Weapon Attack. +7 to hit, 5ft reach. Hit: 1d8+4 damage.",
      },
      {
        name: "Cheap Shot",
        type: "bonus",
        description: "Once per combat, make a melee attack. +7 to hit, 5ft reach. Hit: 1d6+4 damage, and the target becomes Disoriented for one turn.",
      },
    ],
    tactics: "Cutthroats dart in from angles, stab targets that are already tied up by allies, then disengage before they can be focused down.",
  },
  {
    id: "mercenary",
    encounterPoints: 100,
    name: "Mercenary",
    faction: "Criminals",
    size: "Medium",
    ac: 16,
    hp: 80,
    speed: "35ft",
    str: 16, dex: 18, con: 16, int: 12, wis: 12, cha: 12,
    traits: ["Dirty Fighter"],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Action.",
      },
      {
        name: "Heavy Blaster",
        type: "action",
        description: "Ranged Weapon Attack. +7 to hit, 80/320ft range. Hit: 2d8+4 damage.",
      },
      {
        name: "Vibroblade",
        type: "action",
        description: "Melee Weapon Attack. +7 to hit, 5ft reach. Hit: 2d6+4 damage.",
      },
      {
        name: "Concussive Shot",
        type: "action",
        description: "Once per combat, make a Heavy Blaster attack. On a hit, the target must also succeed on a DC 15 Strength saving throw or fall Prone.",
      },
      {
        name: "Opportunist",
        type: "reaction",
        description: "When a creature within 20ft becomes affected by a negative condition or ongoing impairment, the Mercenary may immediately make one weapon attack against it.",
      },
    ],
    tactics: "Mercenaries are experienced professionals with the gear and skill to fight capably at any range. They become nastier still once another Criminal creates an opening.",
  },
  {
    id: "underworld-executioner",
    encounterPoints: 150,
    name: "Underworld Executioner",
    faction: "Criminals",
    size: "Medium",
    ac: 16,
    hp: 105,
    speed: "35ft",
    str: 18, dex: 18, con: 16, int: 14, wis: 16, cha: 16,
    traits: ["Boss", "Dirty Fighter", "Unrelenting"],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Action.",
      },
      {
        name: "Ruthless",
        type: "passive",
        description: "Dirty Fighter grants +4 damage instead of +2.",
      },
      {
        name: "Never Fight Fair",
        type: "passive",
        description: "The Executioner has Advantage on attacks against enemies suffering from two or more distinct negative effects.",
      },
      {
        name: "Vibroblade",
        type: "action",
        description: "Melee Weapon Attack. +8 to hit, 5ft reach. Hit: 2d6+4 damage.",
      },
      {
        name: "Heavy Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +8 to hit, 60/240ft range. Hit: 2d6+4 damage.",
      },
      {
        name: "Pocket Sand",
        type: "bonus",
        description: "One creature within 5ft must succeed on a DC 15 Dexterity saving throw or become Disoriented for one turn.",
      },
      {
        name: "Low Blow",
        type: "bonus",
        description: "Melee Weapon Attack. +8 to hit, 5ft reach. Hit: 1d6+4 damage. The target must succeed on a DC 15 Constitution saving throw or fall Prone.",
      },
      {
        name: "Electro-Net",
        type: "bonus",
        description: "One creature within 30ft must succeed on a DC 15 Dexterity saving throw or become Frozen for two turns. The target may use an Action to remove the net. Once per combat.",
      },
      {
        name: "Playing Dirty",
        type: "reaction",
        description: "When a creature within 5ft misses the Executioner with an attack, the Executioner may immediately make one Vibroblade attack against it.",
      },
      {
        name: "Not So Fast",
        type: "reaction",
        description: "When a creature within 10ft attempts to recover HP, the Executioner may make one Heavy Blaster Pistol attack against it. On a hit, the healing is prevented.",
      },
    ],
    tactics: "Executioners are infamous because they never fight fair. They create openings with sand, low blows and electro-nets, then punish any weakness mercilessly. They work alone or with an entourage equally well.",
  },

  // ── SECURITY FORCES ─────────────────────────────────────────────────────────
  {
    "id": "security-guard",
    "encounterPoints": 20,
    "name": "Security Guard",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 13,
    "hp": 18,
    "speed": "30ft",
    "str": 12,
    "dex": 12,
    "con": 12,
    "int": 10,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Overwatch"
    ],
    "actions": [
      {
        "name": "Blaster Pistol",
        "type": "action",
        "description": "Ranged Weapon Attack. +4 to hit, 60/240ft range. Hit: 1d8+2 damage."
      },
      {
        "name": "Stun Baton",
        "type": "action",
        "description": "Melee Weapon Attack. +4 to hit, 5ft reach. Hit: 1d6+2 damage."
      }
    ],
    "tactics": "Guards hold cover and fire on intruders who enter their patrol area. They prefer to stay stationary for Overwatch rather than advance unnecessarily."
  },
  {
    "id": "patrol-droid",
    "encounterPoints": 20,
    "name": "Patrol Droid",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 14,
    "hp": 22,
    "speed": "35ft",
    "str": 10,
    "dex": 14,
    "con": 12,
    "int": 12,
    "wis": 16,
    "cha": 6,
    "traits": [
      "Overwatch",
      "Droid"
    ],
    "actions": [
      {
        "name": "Integrated Blaster",
        "type": "action",
        "description": "Ranged Weapon Attack. +4 to hit, 60/240ft range. Hit: 1d6+2 damage."
      },
      {
        "name": "Surveillance",
        "type": "passive",
        "description": "Has Advantage on Perception checks and cannot be Surprised while operational."
      },
      {
        "name": "Target Designation",
        "type": "bonus",
        "description": "Designate a visible creature within 60ft. Until the start of the Patrol Droid’s next turn, that creature cannot benefit from being Hidden against Security Forces."
      }
    ],
    "tactics": "Patrol Droids identify intruders and deny concealment to targets so other Security Forces can engage them. They favor observation and reporting over pursuing dangerous targets alone."
  },
  {
    "id": "riot-officer",
    "encounterPoints": 30,
    "name": "Riot Officer",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 16,
    "hp": 36,
    "speed": "25ft",
    "str": 16,
    "dex": 10,
    "con": 16,
    "int": 10,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Overwatch"
    ],
    "actions": [
      {
        "name": "Electrobaton",
        "type": "action",
        "description": "Melee Weapon Attack. +5 to hit, 5ft reach. Hit: 1d8+3 damage. The target must succeed on a DC 13 Constitution saving throw or become Slowed until the end of its next turn."
      },
      {
        "name": "Riot Shield",
        "type": "passive",
        "description": "Allies within 10ft directly behind the Riot Officer gain Light Cover against attacks from the front when the officer is between the attacker and the ally. The officer may change its facing freely during its turn; its facing remains fixed outside its turn."
      },
      {
        "name": "Shield Bash",
        "type": "bonus",
        "description": "Melee Weapon Attack. +5 to hit, 5ft reach. Hit: 1d4+3 damage, and push the target 5ft away."
      }
    ],
    "tactics": "Riot Officers form a shield line, protect allies behind them and use their batons and shield bashes to disrupt creatures trying to break through."
  },
  {
    "id": "detention-officer",
    "encounterPoints": 30,
    "name": "Detention Officer",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 15,
    "hp": 40,
    "speed": "30ft",
    "str": 12,
    "dex": 16,
    "con": 14,
    "int": 12,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Overwatch"
    ],
    "actions": [
      {
        "name": "Blaster Pistol",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, 60/240ft range. Hit: 1d8+3 damage."
      },
      {
        "name": "Restraint Launcher",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, 30ft range. On a hit, no damage is dealt; the target becomes Frozen until the end of its second turn after the hit or until the restraint is removed. The target or an adjacent ally may use an Action to remove it."
      },
      {
        "name": "Capture",
        "type": "bonus",
        "description": "Apply Binders to a Stunned or unconscious creature within 5ft, binding two of its limbs. Use the normal Binders rules. The binders do not end other conditions; their physical restrictions depend on the limbs bound."
      }
    ],
    "tactics": "Detention Officers restrain mobile targets and bind incapacitated intruders instead of finishing them off. They favor capturing suspects and protecting escape routes."
  },
  {
    "id": "security-technician",
    "encounterPoints": 35,
    "name": "Security Technician",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 14,
    "hp": 40,
    "speed": "30ft",
    "str": 10,
    "dex": 14,
    "con": 14,
    "int": 16,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Overwatch"
    ],
    "actions": [
      {
        "name": "Blaster Carbine",
        "type": "action",
        "description": "Ranged Weapon Attack. +5 to hit, 80/320ft range. Hit: 1d8+3 damage."
      },
      {
        "name": "Deploy Barricade",
        "type": "bonus",
        "description": "Deploy a 10ft-wide portable barricade in unoccupied space within 5ft. It provides Light Cover and has a structural damage threshold of 20. Once per combat."
      },
      {
        "name": "Deploy Ray Shield",
        "type": "action",
        "description": "Create a temporary ray shield across an unoccupied 10ft-wide opening within 30ft. Creatures cannot move or attack through it until the start of the Technician’s next turn. Once per combat."
      }
    ],
    "tactics": "Technicians build defensive positions for allies, deploying barricades and temporarily closing openings to divide intruders or delay an advance."
  },
  {
    "id": "suppressor",
    "encounterPoints": 50,
    "name": "Suppressor",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 15,
    "hp": 42,
    "speed": "30ft",
    "str": 14,
    "dex": 14,
    "con": 14,
    "int": 10,
    "wis": 12,
    "cha": 10,
    "traits": [
      "Overwatch"
    ],
    "actions": [
      {
        "name": "Heavy Blaster",
        "type": "action",
        "description": "Ranged Weapon Attack. +6 to hit, 100/400ft range. Hit: 2d8+3 damage."
      },
      {
        "name": "Suppression",
        "type": "action",
        "description": "Choose a visible point within 100ft. Until the start of the Suppressor’s next turn, hostile creatures expend 10ft of movement for each 5ft of voluntary movement starting within 15ft of that point (rather than 5ft). This does not affect forced movement."
      }
    ],
    "tactics": "Suppressors hold firing lanes and slow approaching or retreating groups with Suppression. They favor ordinary attacks when no meaningful area can be controlled."
  },
  {
    "id": "automated-security-turret",
    "encounterPoints": 75,
    "name": "Automated Security Turret",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 17,
    "hp": 50,
    "speed": "0ft",
    "str": 18,
    "dex": 10,
    "con": 18,
    "int": 8,
    "wis": 14,
    "cha": 1,
    "traits": [
      "Overwatch",
      "Droid"
    ],
    "actions": [
      {
        "name": "Twin Blaster Cannons",
        "type": "action",
        "description": "Ranged Weapon Attack. +6 to hit, 100/400ft range. Hit: 1d10+3 damage."
      },
      {
        "name": "Fixed Emplacement",
        "type": "passive",
        "description": "The Turret cannot move, be forcibly moved or be knocked Prone."
      },
      {
        "name": "Limited Firing Arc",
        "type": "passive",
        "description": "The Turret can only target creatures within a fixed 90° firing arc, established when it is placed on the battlefield. It cannot change this arc during combat. This applies to all attacks, including Overwatch."
      },
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "This creature may make two weapon attacks per Action."
      },
      {
        "name": "Target Tracking",
        "type": "passive",
        "description": "The Turret gains +2 to attack rolls when making an Overwatch attack."
      }
    ],
    "tactics": "Turrets defend fixed approaches and cannot change their coverage. Make their firing arcs clear; the threat depends heavily on available cover, alternative approaches and overlapping fields of fire."
  },
  {
    "id": "security-enforcer-droid",
    "encounterPoints": 90,
    "name": "Security Enforcer Droid",
    "faction": "Security Forces",
    "size": "Large",
    "ac": 17,
    "hp": 80,
    "speed": "30ft",
    "str": 20,
    "dex": 10,
    "con": 18,
    "int": 8,
    "wis": 12,
    "cha": 6,
    "traits": [
      "Overwatch",
      "Droid"
    ],
    "actions": [
      {
        "name": "Heavy Strike",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, 10ft reach. Hit: 2d8+5 damage."
      },
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "This creature may make two attacks per Action. It may replace either attack with Seize or Throw."
      },
      {
        "name": "Reinforced Chassis",
        "type": "passive",
        "description": "Has Advantage on saving throws made to resist forced movement or being knocked Prone."
      },
      {
        "name": "Seize",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, 10ft reach. On a hit, grab a creature of Medium size or smaller, dealing no damage. The target cannot move independently and moves with the Droid. The Droid can hold only one creature. The target may use an Action to make a DC 15 Strength saving throw, escaping on a success. Release the target if the Droid is incapacitated or if they become separated beyond 10ft."
      },
      {
        "name": "Throw",
        "type": "action",
        "description": "Release a creature the Droid is holding, throwing it up to 15ft away. It takes 2d6+5 damage and falls Prone. No additional attack roll is required."
      }
    ],
    "tactics": "Enforcer Droids seize intruders and throw them out of cover or away from protected personnel. They can seize and throw a target within the same Action."
  },
  {
    "id": "rapid-response-officer",
    "encounterPoints": 110,
    "name": "Rapid Response Officer",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 17,
    "hp": 85,
    "speed": "35ft",
    "str": 16,
    "dex": 18,
    "con": 16,
    "int": 12,
    "wis": 14,
    "cha": 12,
    "traits": [
      "Overwatch"
    ],
    "actions": [
      {
        "name": "Blaster Carbine",
        "type": "action",
        "description": "Ranged Weapon Attack. +7 to hit, 80/320ft range. Hit: 2d8+4 damage."
      },
      {
        "name": "Vibroblade",
        "type": "action",
        "description": "Melee Weapon Attack. +7 to hit, 5ft reach. Hit: 2d6+4 damage."
      },
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "This creature may make two weapon attacks per Action."
      },
      {
        "name": "Tactical Advance",
        "type": "bonus",
        "description": "Move up to 15ft without provoking Opportunity Attacks."
      },
      {
        "name": "Stun Grenade",
        "type": "action",
        "description": "Choose a point within 60ft. All creatures within 10ft of that point must succeed on a DC 15 Dexterity saving throw or become Stunned for one turn. Once per combat."
      },
      {
        "name": "Interception",
        "type": "reaction",
        "description": "When an ally within 10ft is targeted by an attack, move up to 10ft toward the ally and become the target of that attack instead, provided the attacker can legally target the Officer."
      }
    ],
    "tactics": "Rapid Response Officers move to threatened positions, protect vulnerable allies and use stun grenades when intruders cluster together. Their Interception competes with Overwatch for their Reaction."
  },
  {
    "id": "security-marshal",
    "encounterPoints": 150,
    "name": "Security Marshal",
    "faction": "Security Forces",
    "size": "Medium",
    "ac": 17,
    "hp": 100,
    "speed": "30ft",
    "str": 18,
    "dex": 18,
    "con": 18,
    "int": 14,
    "wis": 16,
    "cha": 16,
    "traits": [
      "Overwatch",
      "Boss",
      "Commander",
      "Unrelenting"
    ],
    "actions": [
      {
        "name": "Heavy Blaster",
        "type": "action",
        "description": "Ranged Weapon Attack. +8 to hit, 100/400ft range. Hit: 1d10+4 damage."
      },
      {
        "name": "Electrostaff",
        "type": "action",
        "description": "Melee Weapon Attack. +8 to hit, 10ft reach. Hit: 1d10+4 damage."
      },
      {
        "name": "Extra Attack",
        "type": "passive",
        "description": "This creature may make two weapon attacks per Action."
      },
      {
        "name": "Lockdown",
        "type": "bonus",
        "description": "Choose a point within 60ft. Until the start of the Marshal’s next turn, hostile creatures that start their turn within 15ft of that point cannot Dash during that turn."
      },
      {
        "name": "Defensive Orders",
        "type": "bonus",
        "description": "Up to three allied Security Forces within 60ft may immediately move up to 10ft using their Reactions."
      },
      {
        "name": "Emergency Shields",
        "type": "bonus",
        "description": "Gain 25 Shields. Once per combat."
      },
      {
        "name": "Counterattack",
        "type": "reaction",
        "description": "When a creature misses the Marshal with a melee attack, the Marshal may immediately make one Electrostaff attack against it if it is within reach."
      }
    ],
    "tactics": "Marshals maintain defensive perimeters, deny rapid escapes and reposition allies. They use Emergency Shields under pressure and choose between Overwatch and Counterattack."
  },


  // ── SITH EMPIRE ──────────────────────────────────────────────────────
  {
    id: "sith-trooper",
    encounterPoints: 18,
    name: "Sith Trooper",
    faction: "Sith Empire",
    size: "Medium",
    ac: 14,
    hp: 20,
    speed: "30ft",
    str: 12,
    dex: 14,
    con: 12,
    int: 10,
    wis: 10,
    cha: 10,
    traits: [
      "Sith Empire"
    ],
    actions: [
      {
        name: "Shard Cannon",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, range 20/50ft. Hit: 1d10+2 damage."
      },
      {
        name: "Breaching Charge",
        type: "action",
        description: "Once per combat. Place a charge on an adjacent destructible obstacle. At the start of this creature's next turn, the charge detonates, dealing 8d6 damage to the obstacle. Creatures within 5ft of the charge make a DC 12 Dexterity saving throw, taking 2d6 damage on failure or half as much on success. Once placed, the charge detonates at the same time even if the Trooper dies."
      }
    ],
    tactics: "Advance directly towards a breach or the intended objective, using Interdictors to protect the approach. Place Breaching Charges when solid obstacles or cover prevent the assault from continuing; otherwise close to Shard Cannon range. Exploit openings and additional movement from allied deaths rather than maintaining a firing line."
  },
  {
    id: "sith-interdictor",
    encounterPoints: 40,
    name: "Sith Interdictor",
    faction: "Sith Empire",
    size: "Medium",
    ac: 14,
    hp: 30,
    speed: "30ft",
    str: 12,
    dex: 12,
    con: 14,
    int: 14,
    wis: 12,
    cha: 10,
    traits: [
      "Sith Empire"
    ],
    actions: [
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +3 to hit, range 30/60ft. Hit: 1d4+1 damage."
      },
      {
        name: "Directional Shield Projector",
        type: "action",
        description: "Once per combat. Deploy a 15ft-wide, 10ft-high directional barrier with 30 HP immediately in front of the Interdictor. The barrier moves with the Interdictor. Enemy projectiles whose line crosses the front of the barrier hit the barrier instead of their intended targets and deal their damage to it; excess damage from a projectile that destroys the barrier is not carried through. Allied outgoing fire passes through normally. The Interdictor may reorient the barrier at the start of each of its turns. It does not block movement, melee attacks, or non-projectile Force abilities, and collapses at 0 HP or when the Interdictor dies. The barrier does not regenerate."
      }
    ],
    tactics: "Deploy the projector early and lead the advance, positioning the barrier between friendly assault troops and hostile ranged fire. Keep moving toward the breakthrough while shielding as many allies as practical. Avoid being flanked; use the pistol when the shield is deployed or destroyed."
  },
  {
    id: "sith-commissar",
    encounterPoints: 40,
    name: "Sith Commissar",
    faction: "Sith Empire",
    size: "Medium",
    ac: 15,
    hp: 35,
    speed: "30ft",
    str: 14,
    dex: 14,
    con: 14,
    int: 14,
    wis: 12,
    cha: 16,
    traits: [
      "Sith Empire",
      "Commander"
    ],
    actions: [
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, range 30/60ft. Hit: 1d4+3 damage."
      },
      {
        name: "Vibrosword",
        type: "action",
        description: "Melee Weapon Attack. +5 to hit, reach 5ft. Hit: 1d8+3 damage. Vibrocutter."
      },
      {
        name: "Summary Execution",
        type: "action",
        description: "Once per combat. Execute one living allied Sith Trooper within 5ft, immediately killing it. All other living allies with the Sith Empire trait within 30ft, including the Commissar, gain +2 to weapon attack rolls and may make one additional weapon attack when taking the Attack action on each of their next two turns. Multiple instances of Summary Execution do not stack; a new instance refreshes the duration. The death triggers Sith Empire normally."
      }
    ],
    tactics: "Advance behind the foremost assault units. Use Summary Execution just before a decisive assault when several allied troops are close enough to attack; prefer sacrificing a wounded Trooper. Press the breach with the empowered survivors rather than staying behind."
  },
  {
    id: "sith-shock-trooper",
    encounterPoints: 60,
    name: "Sith Shock Trooper",
    faction: "Sith Empire",
    size: "Medium",
    ac: 17,
    hp: 50,
    speed: "35ft",
    str: 18,
    dex: 16,
    con: 16,
    int: 12,
    wis: 12,
    cha: 10,
    traits: [
      "Sith Empire",
      "Commando"
    ],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Action."
      },
      {
        name: "Sonic Cannon",
        type: "action",
        description: "Ranged Weapon Attack. +7 to hit, range 20/20ft. Hit: 1d12+4 damage. High Recoil, Spread Shot (20ft)."
      },
      {
        name: "Assault Armor",
        type: "passive",
        description: "This creature takes half damage from Opportunity Attacks."
      },
      {
        name: "Storm the Breach",
        type: "reaction",
        description: "Once per round, when an allied creature destroys an obstacle within 30ft, this creature may immediately move up to 15ft towards the opening without provoking Opportunity Attacks. This movement is in addition to normal movement."
      }
    ],
    tactics: "Follow assault leaders and breaching Troopers, use Storm the Breach as soon as a route opens, and use the Sonic Cannon to strike enemies in close quarters. Push through contested space rather than stopping to hold it."
  },
  {
    id: "sith-acolyte",
    encounterPoints: 40,
    name: "Sith Acolyte",
    faction: "Sith Empire",
    size: "Medium",
    ac: 15,
    hp: 32,
    speed: "35ft",
    str: 12,
    dex: 16,
    con: 12,
    int: 12,
    wis: 12,
    cha: 12,
    traits: [
      "Sith Empire",
      "Sith"
    ],
    actions: [
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +6 to hit, reach 5ft. Hit: 1d8+3 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Leap",
        type: "bonus",
        description: "Leap up to 20ft without consuming movement."
      },
      {
        name: "Force Pull",
        type: "action",
        description: "Two uses per combat. One creature within 30ft must succeed on a DC 13 Strength saving throw or be pulled up to 15ft towards the Acolyte."
      }
    ],
    tactics: "Stay close to the Troopers as they advance. Use Force Pull when it brings an enemy out of cover and into allied Shard Cannon range. Leap past obstacles to establish close-quarters pressure."
  },
  {
    id: "sith-apprentice",
    encounterPoints: 45,
    name: "Sith Apprentice",
    faction: "Sith Empire",
    size: "Medium",
    ac: 16,
    hp: 36,
    speed: "35ft",
    str: 12,
    dex: 16,
    con: 14,
    int: 12,
    wis: 12,
    cha: 14,
    traits: [
      "Sith Empire",
      "Sith"
    ],
    actions: [
      {
        name: "Ambition",
        type: "passive",
        description: "When an allied higher-ranking Force-wielding Sith (Marauder, Juggernaut, Inquisitor, Warcaster, or Lord) dies within 30ft, gain +2 to weapon attack rolls and damage for the remainder of combat. This bonus does not stack."
      },
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +6 to hit, reach 5ft. Hit: 1d8+3 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Lightning",
        type: "action",
        description: "Two uses per combat. Make a Force attack against a creature within 60ft, +5 to hit. On a hit, deal 3d10 lightning damage, and the target must succeed on a DC 13 Dexterity saving throw or be unable to take Reactions until the start of its next turn."
      },
      {
        name: "Force Leap",
        type: "bonus",
        description: "Leap up to 20ft without consuming movement."
      }
    ],
    tactics: "Follow a senior Sith or accompany the infantry into the breach. Use Force Lightning to remove enemy Reactions when it would enable allied advance. Become more reckless after a superior dies and Ambition triggers."
  },
  {
    id: "sith-marauder",
    encounterPoints: 75,
    name: "Sith Marauder",
    faction: "Sith Empire",
    size: "Medium",
    ac: 17,
    hp: 56,
    speed: "40ft",
    str: 16,
    dex: 18,
    con: 14,
    int: 12,
    wis: 12,
    cha: 14,
    traits: [
      "Sith Empire",
      "Sith"
    ],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Action."
      },
      {
        name: "Bloodlust",
        type: "passive",
        description: "Once per round, immediately after reducing an enemy to 0 HP, move up to 15ft without consuming normal movement and make one additional Lightsaber attack. This movement provokes Opportunity Attacks normally."
      },
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +7 to hit, reach 5ft. Hit: 1d8+4 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Scream",
        type: "action",
        description: "Two uses per combat. Creatures in a 15ft cone take 3d8 psychic damage and must succeed on a DC 14 Constitution saving throw or become Frightened until the end of their next turn."
      },
      {
        name: "Relentless Pursuit",
        type: "bonus",
        description: "Take the Dash action. Any movement gained must be used to approach a hostile creature."
      }
    ],
    tactics: "Exploit successful breaches and pursue isolated or wounded opponents. Use Force Scream against clustered defenders before pressing melee combat, and use Bloodlust to keep momentum when an enemy falls."
  },
  {
    id: "sith-juggernaut",
    encounterPoints: 90,
    name: "Sith Juggernaut",
    faction: "Sith Empire",
    size: "Medium",
    ac: 18,
    hp: 76,
    speed: "35ft",
    str: 18,
    dex: 14,
    con: 18,
    int: 12,
    wis: 14,
    cha: 14,
    traits: [
      "Sith Empire",
      "Sith"
    ],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Action."
      },
      {
        name: "Unstoppable Advance",
        type: "passive",
        description: "Ignores difficult terrain and penalties that reduce its movement speed. Conditions or effects that set speed to 0 or prevent movement still apply."
      },
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +8 to hit, reach 5ft. Hit: 1d8+4 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Repulse",
        type: "action",
        description: "Two uses per combat. Hostile creatures within 10ft make a DC 15 Strength saving throw. On failure, take 3d6 force damage, be pushed up to 15ft away and fall Prone. On success, take half damage and are neither moved nor knocked Prone."
      },
      {
        name: "Shatter",
        type: "action",
        description: "Target an adjacent destructible obstacle; deal 4d10 damage to it, applying the Lightsaber's Melting terrain damage multiplier. Cannot target creatures."
      }
    ],
    tactics: "Lead the assault and destroy obstacles that block the advance. Use Force Repulse to break a defensive melee line or clear a path for allied troops, then attack enemies in the opened position."
  },
  {
    id: "sith-inquisitor",
    encounterPoints: 80,
    name: "Sith Inquisitor",
    faction: "Sith Empire",
    size: "Medium",
    ac: 16,
    hp: 50,
    speed: "35ft",
    str: 10,
    dex: 14,
    con: 14,
    int: 14,
    wis: 16,
    cha: 16,
    traits: [
      "Sith Empire",
      "Sith"
    ],
    actions: [
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +6 to hit, reach 5ft. Hit: 1d8+2 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Lightning",
        type: "action",
        description: "Three uses per combat. Make a Force attack against a creature within 60ft, +7 to hit. On a hit, deal 3d10 lightning damage, and the target must succeed on a DC 15 Dexterity saving throw or be unable to take Reactions until the start of its next turn."
      },
      {
        name: "Force Choke",
        type: "action",
        description: "Two uses per combat. Choose a creature within 30ft. It makes a DC 15 Constitution saving throw. On failure it becomes Restrained for up to one minute while the Inquisitor maintains Concentration, takes 3d8 force damage at the start of each of its turns and cannot speak. It repeats the saving throw before taking recurring damage at the start of each of its turns, ending the effect without that damage on success. While maintaining this effect, the Inquisitor may use a Bonus Action to deal an additional 1d8 force damage to the target."
      },
      {
        name: "Terror",
        type: "bonus",
        description: "Two uses per combat. Hostile creatures within 10ft must succeed on a DC 15 Wisdom saving throw or become Frightened until the end of their next turn."
      },
      {
        name: "Exploit Weakness",
        type: "passive",
        description: "When the Inquisitor deals damage to a Frightened or Restrained enemy, it deals an additional 1d6 damage to that enemy, once per turn."
      }
    ],
    tactics: "Advance behind the first wave and disrupt enemies who threaten to halt the offensive. Deny Reactions with Force Lightning, restrain key defenders with Force Choke, and use Terror when the enemy attempts a close-quarters stand."
  },
  {
    id: "sith-warcaster",
    encounterPoints: 105,
    name: "Sith Warcaster",
    faction: "Sith Empire",
    size: "Medium",
    ac: 16,
    hp: 62,
    speed: "30ft",
    str: 10,
    dex: 14,
    con: 16,
    int: 14,
    wis: 18,
    cha: 18,
    traits: [
      "Sith Empire",
      "Sith"
    ],
    actions: [
      {
        name: "Force Reserve",
        type: "passive",
        description: "Begins combat with 8 Force Points. Force Storm and Telekinetic Rupture spend these points; they do not regenerate during combat except through Feed on Suffering."
      },
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +6 to hit, reach 5ft. Hit: 1d8+2 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Storm",
        type: "action",
        description: "Spend 4 Force Points. Choose a point within 60ft and Concentrate until the start of the Warcaster's next turn. If Concentration is maintained, all creatures in a 15ft-radius sphere centered on the point make a DC 16 Dexterity saving throw, taking 6d10 lightning damage on a failure or half on success."
      },
      {
        name: "Telekinetic Rupture",
        type: "action",
        description: "Spend 2 Force Points. Target a destructible obstacle within 60ft. Deal 5d8 force damage to it. Creatures within 5ft of the obstacle make a DC 16 Strength saving throw; on failure they take 2d6 force damage and are pushed up to 10ft away from it, or take half damage and are not moved on success."
      },
      {
        name: "Feed on Suffering",
        type: "passive",
        description: "Once per round, when an allied creature within 30ft dies, regain 2 Force Points, up to the starting maximum of 8."
      }
    ],
    tactics: "Use Force Storm to threaten clustered defenders and Telekinetic Rupture to open routes through cover. Stay behind advancing infantry while Concentrating, but continue moving with the assault. Take advantage of allied deaths to replenish Force Points."
  },
  {
    id: "sith-lord",
    encounterPoints: 175,
    name: "Sith Lord",
    faction: "Sith Empire",
    size: "Medium",
    ac: 19,
    hp: 115,
    speed: "40ft",
    str: 16,
    dex: 18,
    con: 16,
    int: 16,
    wis: 18,
    cha: 18,
    traits: [
      "Sith Empire",
      "Sith",
      "Boss",
      "Fast",
      "Commander"
    ],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Action."
      },
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +9 to hit, reach 5ft. Hit: 1d8+5 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Dark Battle Meditation",
        type: "action",
        description: "Once per combat. Concentrate for up to one minute. Other allies with the Sith Empire trait within 30ft deal +2 damage on successful weapon attacks while within range."
      },
      {
        name: "Sacrifice",
        type: "action",
        description: "Once per combat. Choose an allied Sith Empire creature within 30ft. Drain up to 20 of its remaining HP directly, ignoring Shields; the Sith Lord regains HP equal to the HP drained. The target can die from this effect, triggering Sith Empire normally."
      },
      {
        name: "Force Crush",
        type: "action",
        description: "Two uses per combat. Choose a creature within 30ft and Concentrate until the start of the Sith Lord's next turn. If Concentration is maintained, the target makes a DC 17 Strength saving throw, taking 8d6 force damage on a failure or half damage on success."
      },
      {
        name: "Saber Deflection",
        type: "reaction",
        description: "When targeted by a Blaster attack, roll 1d20+9. If the result equals or exceeds the attack roll, the Sith Lord takes no damage from the attack."
      },
      {
        name: "Command the Advance",
        type: "bonus",
        description: "Two uses per combat; no more than once per round. Choose up to three other allies with the Sith Empire trait within 30ft. Each may immediately move up to half its speed towards a hostile creature or an indicated breakthrough objective without spending normal movement. This movement provokes Opportunity Attacks normally."
      }
    ],
    tactics: "Lead a decisive offensive from the front using two Fast turns to pressure the objective. Use Dark Battle Meditation with large formations and Command the Advance to exploit a successful breach. Use Force Crush when concentrated damage against a priority target is more valuable than maintaining Battle Meditation. Sacrifice wounded subordinates when recovery is valuable. Avoid wasting the assault against irrelevant targets."
  },

  // ── OLD REPUBLIC ─────────────────────────────────────────────────────
  {
    id: "republic-trooper",
    encounterPoints: 20,
    name: "Republic Trooper",
    faction: "Old Republic",
    size: "Medium",
    ac: 15,
    hp: 22,
    speed: "30ft",
    str: 14,
    dex: 14,
    con: 14,
    int: 12,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic"
    ],
    actions: [
      {
        name: "Blaster Rifle",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, range 150/600ft. Hit: 1d8+2 damage."
      },
      {
        name: "Suppressive Fire",
        type: "action",
        description: "Designate a visible point within 150ft. Until the start of the Trooper's next turn, when an enemy voluntarily moves out of the 10ft radius around that point, the Trooper may use its Reaction to make a Blaster Rifle attack against it before it leaves."
      }
    ],
    tactics: "Establish suppression zones around defended positions and prevent enemies leaving allied heavy weapon arcs. Use the rifle normally when there is no effective escape route to suppress."
  },
  {
    id: "republic-suppressor",
    encounterPoints: 35,
    name: "Republic Suppressor",
    faction: "Old Republic",
    size: "Medium",
    ac: 15,
    hp: 32,
    speed: "30ft",
    str: 16,
    dex: 14,
    con: 14,
    int: 12,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic"
    ],
    actions: [
      {
        name: "Blaster Cannon",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, range 150/600ft. Hit: 1d10+3 damage. High Recoil."
      },
      {
        name: "Pinning Fire",
        type: "passive",
        description: "Enemies hit by the Blaster Cannon lose 10ft of movement on their next turn. Multiple applications of Pinning Fire do not stack."
      },
      {
        name: "Suppressive Fire",
        type: "action",
        description: "Designate a visible point within 150ft. Until the start of this creature's next turn, when an enemy voluntarily moves out of the 15ft radius around that point, the Suppressor may use a Reaction to make a Blaster Cannon attack against it before it leaves."
      },
      {
        name: "Sustained Suppression",
        type: "passive",
        description: "May make up to two Suppressive Fire Reaction attacks between its turns, one per triggering creature. The additional Reaction may only be used for this purpose."
      }
    ],
    tactics: "Maintain control over escape routes and punish enemies attempting to reposition. Use Pinning Fire on mobile enemies in allied firing arcs."
  },
  {
    id: "republic-trapper",
    encounterPoints: 30,
    name: "Republic Trapper",
    faction: "Old Republic",
    size: "Medium",
    ac: 14,
    hp: 28,
    speed: "30ft",
    str: 12,
    dex: 16,
    con: 14,
    int: 12,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic"
    ],
    actions: [
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, range 30/60ft. Hit: 1d4+3 damage."
      },
      {
        name: "Electro-Net Launcher",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, range 30/60ft. On a hit, deal no damage; the target becomes Restrained until the end of its second turn following the attack. The target or an adjacent ally may use an Action to remove the net."
      },
      {
        name: "Net Control",
        type: "passive",
        description: "Each Trapper may maintain only one active net. Deploying another releases the previous target."
      }
    ],
    tactics: "Prioritize mobile opponents and those already in heavy weapon firing arcs. Avoid replacing a net if the currently restrained enemy is a more valuable target."
  },
  {
    id: "republic-concussion-trooper",
    encounterPoints: 40,
    name: "Republic Concussion Trooper",
    faction: "Old Republic",
    size: "Medium",
    ac: 14,
    hp: 32,
    speed: "30ft",
    str: 14,
    dex: 14,
    con: 14,
    int: 12,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic"
    ],
    actions: [
      {
        name: "Micro-Grenade Launcher",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, range 50/80ft. Hit: 1d6+2 damage. Blast 5."
      },
      {
        name: "Concussive Rounds",
        type: "action",
        description: "Choose a point within 60ft. All creatures within 10ft make a DC 13 Constitution saving throw. On failure, take 2d6 damage, lose 15ft of movement and cannot Dash on their next turn. On success, take half damage with no additional effects. Multiple applications of Concussive Rounds do not stack."
      },
      {
        name: "Vibroknife",
        type: "action",
        description: "Melee Weapon Attack. +4 to hit, reach 5ft. Hit: 1d6+2 damage. Vibrocutter."
      }
    ],
    tactics: "Target clusters of enemies and make disengaging from allied firing arcs difficult. Use the grenade launcher against groups when preventing Dash is not required."
  },
  {
    id: "republic-combat-engineer",
    encounterPoints: 35,
    name: "Republic Combat Engineer",
    faction: "Old Republic",
    size: "Medium",
    ac: 14,
    hp: 30,
    speed: "30ft",
    str: 12,
    dex: 14,
    con: 14,
    int: 16,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic"
    ],
    actions: [
      {
        name: "Blaster Carbine",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, range 80/320ft. Hit: 1d8+2 damage."
      },
      {
        name: "Deploy Barricade",
        type: "action",
        description: "Place a 10ft-wide destructible barricade in unoccupied space within 5ft. It provides Heavy Cover and has a structural damage threshold of 20. Resolve damage using Environmental Destruction, not accumulated HP."
      },
      {
        name: "Gravitic Mine",
        type: "action",
        description: "Deploy a mine in unoccupied space within 5ft. The first enemy entering within 5ft of it must make a DC 14 Strength saving throw. On failure, its speed becomes 0 for the remainder of its turn. The mine is destroyed after triggering, regardless of the save."
      },
      {
        name: "Rapid Deployment",
        type: "bonus",
        description: "Once per combat, use either Deploy Barricade or Gravitic Mine."
      },
      {
        name: "Equipment Management",
        type: "passive",
        description: "May maintain two barricades and two active mines simultaneously."
      }
    ],
    tactics: "Restrict available routes and funnel enemies towards established firing positions. Use Rapid Deployment to quickly prepare a useful control point."
  },
  {
    id: "republic-fire-controller",
    encounterPoints: 40,
    name: "Republic Fire Controller",
    faction: "Old Republic",
    size: "Medium",
    ac: 15,
    hp: 34,
    speed: "30ft",
    str: 12,
    dex: 14,
    con: 14,
    int: 16,
    wis: 14,
    cha: 16,
    traits: [
      "Old Republic",
      "Commander"
    ],
    actions: [
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, range 30/60ft. Hit: 1d4+2 damage."
      },
      {
        name: "Target Designation",
        type: "action",
        description: "Mark one visible enemy within 120ft. Until the start of the Controller's next turn, the target suffers -2 to saving throws against allied weapon attacks."
      },
      {
        name: "Adjust Fire",
        type: "bonus",
        description: "One allied Old Republic unit within 60ft may use its Reaction to immediately change the facing of its deployed weapon."
      },
      {
        name: "Coordinate Suppression",
        type: "bonus",
        description: "Once per combat, restore the spent normal Reactions of up to two allied Old Republic creatures within 60ft. Does not reset additional specialized Reactions."
      }
    ],
    tactics: "Stay near heavy weapons, designate targets trapped inside firing arcs, and redirect fire if opponents attempt to flank. Restore fixing units' normal Reactions when enemies are approaching an escape route."
  },
  {
    id: "republic-repeater-team",
    encounterPoints: 55,
    name: "Republic Repeater Team",
    faction: "Old Republic",
    size: "Medium",
    ac: 15,
    hp: 40,
    speed: "25ft",
    str: 16,
    dex: 12,
    con: 16,
    int: 12,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic"
    ],
    actions: [
      {
        name: "Firing Position",
        type: "passive",
        description: "Cannot fire a weapon requiring Firing Position during a turn in which it has voluntarily moved, nor voluntarily move after firing that weapon that turn."
      },
      {
        name: "Repeating Blaster",
        type: "action",
        description: "All creatures in a 60ft cone make a DC 14 Dexterity saving throw, taking 4d6 damage on failure or half on success. High Recoil, Firing Position. Fire Discipline applies to this weapon's saving throw DC."
      },
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, range 30/60ft. Hit: 1d4+2 damage."
      },
      {
        name: "Braced Position",
        type: "passive",
        description: "Advantage on saving throws against forced movement while stationary."
      }
    ],
    tactics: "Establish long firing corridors behind fixing infantry. Choose the cone that best exploits fixed targets while avoiding friendly fire. Relocate if enemies escape the team's effective firing area."
  },
  {
    id: "republic-sonic-gunner",
    encounterPoints: 60,
    name: "Republic Sonic Gunner",
    faction: "Old Republic",
    size: "Medium",
    ac: 16,
    hp: 45,
    speed: "25ft",
    str: 16,
    dex: 12,
    con: 16,
    int: 12,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic"
    ],
    actions: [
      {
        name: "Firing Position",
        type: "passive",
        description: "Cannot fire a weapon requiring Firing Position during a turn in which it has voluntarily moved, nor voluntarily move after firing that weapon that turn."
      },
      {
        name: "Heavy Sonic Cannon",
        type: "action",
        description: "All creatures in a 20ft cone make a DC 14 Constitution saving throw. On failure, take 4d8 damage and become Prone. On success, take half damage and remain standing. High Recoil, Firing Position. Fire Discipline applies to this weapon's saving throw DC."
      },
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +4 to hit, range 30/60ft. Hit: 1d4+2 damage."
      },
      {
        name: "Braced Position",
        type: "passive",
        description: "Advantage on saving throws against forced movement while stationary."
      }
    ],
    tactics: "Guard narrow approaches and punish enemies that attempt to close with Republic emplacements. Fire when useful targets are inside the cone and avoid catching allied infantry."
  },
  {
    id: "republic-fragmentation-team",
    encounterPoints: 100,
    name: "Republic Fragmentation Team",
    faction: "Old Republic",
    size: "Medium",
    ac: 16,
    hp: 55,
    speed: "20ft",
    str: 18,
    dex: 14,
    con: 18,
    int: 14,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic"
    ],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Attack action."
      },
      {
        name: "Firing Position",
        type: "passive",
        description: "Cannot fire a weapon requiring Firing Position during a turn in which it has voluntarily moved, nor voluntarily move after firing that weapon that turn."
      },
      {
        name: "Deployed Weapon",
        type: "passive",
        description: "The Fragmentation Cannon requires an Action to deploy or pack up. This creature cannot move while it is deployed; its firing facing remains fixed until adjusted by Traverse or Adjust Fire."
      },
      {
        name: "Fragmentation Cannon",
        type: "action",
        description: "Ranged Weapon Attack. +7 to hit, range 60/60ft. Hit: 3d8+4 damage. Blast 10. High Recoil, Deployed Weapon, Firing Position. Select a target within the weapon's fixed 60ft firing cone; use normal Blast rules on each successful attack."
      },
      {
        name: "Blaster Pistol",
        type: "action",
        description: "Ranged Weapon Attack. +5 to hit, range 30/60ft. Hit: 1d4+3 damage."
      },
      {
        name: "Heavy Mount",
        type: "passive",
        description: "While the Fragmentation Cannon is deployed, this creature is immune to forced movement."
      },
      {
        name: "Traverse",
        type: "bonus",
        description: "Change the facing of the deployed Fragmentation Cannon."
      }
    ],
    tactics: "Establish a firing position covering the area in which fixing units are operating. Prioritize targets surrounded by other enemies and use both Fragmentation Cannon attacks wherever overlapping Blast damage will be greatest, while accounting for friendly fire. Pack up and redeploy if the position becomes unusable."
  },
  {
    id: "republic-siege-walker",
    encounterPoints: 130,
    name: "Republic Siege Walker",
    faction: "Old Republic",
    size: "Large",
    ac: 18,
    hp: 110,
    speed: "30ft",
    str: 22,
    dex: 10,
    con: 20,
    int: 12,
    wis: 12,
    cha: 10,
    traits: [
      "Old Republic",
      "Vehicle"
    ],
    actions: [
      {
        name: "Firing Position",
        type: "passive",
        description: "Cannot fire a weapon requiring Firing Position during a turn in which it has voluntarily moved, nor voluntarily move after firing that weapon that turn."
      },
      {
        name: "Heavy Repeating Cannon",
        type: "action",
        description: "All creatures in a 60ft cone make a DC 16 Dexterity saving throw, taking 6d8 damage on failure or half on success. High Recoil, Firing Position. Requires deployed Stabilizers. Fire Discipline applies to this weapon's saving throw DC."
      },
      {
        name: "Concussion Projector",
        type: "action",
        description: "Choose a point within 90ft. Creatures within 15ft make a DC 15 Constitution saving throw. On failure, take 3d6 damage, lose 15ft of movement and cannot Dash on their next turn. On success, take half damage with no additional effects. Multiple applications of Concussion Projector do not stack. Fire Discipline applies to this weapon's saving throw DC."
      },
      {
        name: "Auxiliary Blaster",
        type: "bonus",
        description: "Ranged Weapon Attack. +6 to hit, range 60/240ft. Hit: 1d8+3 damage."
      },
      {
        name: "Stabilizers",
        type: "bonus",
        description: "Deploy or retract the Walker's stabilizers. The Heavy Repeating Cannon requires deployed stabilizers to fire. The Walker cannot voluntarily move while they are deployed."
      },
      {
        name: "Stomp",
        type: "action",
        description: "Melee Weapon Attack. +8 to hit, reach 5ft. Hit: 2d8+6 damage. The target must pass a DC 16 Strength saving throw or fall Prone."
      }
    ],
    tactics: "Establish an advanced firing position, using the Concussion Projector to restrict enemy mobility while repositioning. Once stabilized, use the Heavy Repeating Cannon against concentrated enemies, keeping allied infantry clear of its cone."
  },
  {
    id: "republic-jedi-padawan",
    encounterPoints: 45,
    name: "Jedi Padawan",
    faction: "Old Republic",
    size: "Medium",
    ac: 16,
    hp: 34,
    speed: "35ft",
    str: 12,
    dex: 16,
    con: 14,
    int: 12,
    wis: 14,
    cha: 12,
    traits: [
      "Old Republic",
      "Jedi"
    ],
    actions: [
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +6 to hit, reach 5ft. Hit: 1d8+3 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Leap",
        type: "bonus",
        description: "Leap up to 20ft without consuming movement."
      },
      {
        name: "Force Pull",
        type: "action",
        description: "Two uses per combat. One creature within 30ft makes a DC 13 Strength saving throw or is pulled up to 15ft towards the Padawan."
      },
      {
        name: "Protective Deflection",
        type: "reaction",
        description: "When the Padawan or an adjacent ally is targeted by a Blaster attack, roll 1d20+5. If the result equals or exceeds the attack roll, negate the damage."
      }
    ],
    tactics: "Protect fixing infantry and heavy weapon crews. Use Force Pull to bring enemies into allied firing arcs, and use Protective Deflection to protect allies from dangerous attacks."
  },
  {
    id: "republic-jedi-consular",
    encounterPoints: 85,
    name: "Jedi Consular",
    faction: "Old Republic",
    size: "Medium",
    ac: 17,
    hp: 60,
    speed: "35ft",
    str: 12,
    dex: 14,
    con: 14,
    int: 16,
    wis: 18,
    cha: 14,
    traits: [
      "Old Republic",
      "Jedi"
    ],
    actions: [
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +6 to hit, reach 5ft. Hit: 1d8+2 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Shove",
        type: "action",
        description: "Three uses per combat. A creature within 30ft makes a DC 15 Strength saving throw. On failure, take 4d6 damage and be pushed or pulled 15ft. On success, take half damage and remain in place."
      },
      {
        name: "Force Barrier",
        type: "action",
        description: "Once per combat. Project a Force barrier along the outer edge of a 15ft cone, with 30 HP. Requires Concentration and lasts up to one minute or until destroyed. Blocks enemy movement and incoming damage while allowing allied movement and attacks through."
      },
      {
        name: "Force Anchor",
        type: "action",
        description: "Choose a creature within 60ft. It must succeed on a DC 15 Strength saving throw or lose 20ft of movement while the Consular maintains Concentration, for up to one minute. The creature repeats the save at the end of each of its turns, ending the effect on success. Multiple applications of Force Anchor do not stack."
      },
      {
        name: "Battle Meditation",
        type: "action",
        description: "Once per combat. While Concentrating for up to one minute, allies within 30ft gain +2 AC and +2 to attack rolls."
      }
    ],
    tactics: "Protect critical emplacements or anchor an enemy inside a firing arc. Choose carefully between competing Concentration abilities and use Force Shove to reposition enemies."
  },
  {
    id: "republic-jedi-battle-master",
    encounterPoints: 150,
    name: "Jedi Battle Master",
    faction: "Old Republic",
    size: "Medium",
    ac: 18,
    hp: 105,
    speed: "40ft",
    str: 16,
    dex: 18,
    con: 16,
    int: 14,
    wis: 18,
    cha: 16,
    traits: [
      "Old Republic",
      "Jedi",
      "Boss",
      "Fast"
    ],
    actions: [
      {
        name: "Extra Attack",
        type: "passive",
        description: "This creature may attack twice per Attack action."
      },
      {
        name: "Lightsaber",
        type: "action",
        description: "Melee Weapon Attack. +9 to hit, reach 5ft. Hit: 1d8+5 damage. Melting. The listed attack bonus includes Melting."
      },
      {
        name: "Force Leap",
        type: "bonus",
        description: "Leap up to 20ft without consuming movement."
      },
      {
        name: "Mass Stasis",
        type: "action",
        description: "Two uses per combat. Choose up to three creatures within 30ft. Each must succeed on a DC 16 Strength saving throw or become Frozen until the end of its next turn."
      },
      {
        name: "Telekinetic Sweep",
        type: "action",
        description: "Two uses per combat. Creatures within a 20ft cone must make a DC 16 Strength saving throw. On failure, take 3d6 force damage and be moved up to 15ft in a direction chosen by the Battle Master. On success, take half damage and are not moved."
      },
      {
        name: "Saber Deflection",
        type: "reaction",
        description: "When targeted by a Blaster attack, roll 1d20+8. If the result equals or exceeds the attack roll, negate the damage."
      },
      {
        name: "Protective Interception",
        type: "reaction",
        description: "When an ally within 15ft is targeted by a Blaster attack, move up to 15ft to intercept it, becoming its target instead, provided the attacker can legally target the Battle Master. This movement does not provoke Opportunity Attacks."
      }
    ],
    tactics: "Use the two Fast turns to control movement, protect vulnerable heavy weapon units and intercept enemies who penetrate the Republic formation. Choose between Saber Deflection and Protective Interception based on the immediate threat."
  },

];

export interface EnemyTrait {
  id: string;
  name: string;
  description: string;
}

export const enemyTraits: EnemyTrait[] = [
  { id: "overwatch", name: "Overwatch", description: "After completing a turn without willingly moving, this creature may use its Reaction to make one weapon attack against a hostile creature that willingly moves within 30ft of it. Normal weapon range, line of sight and any firing arc restrictions apply; resolve the attack at the triggering position. This is not available before its first completed stationary turn. Voluntary movement before its next turn also ends its eligibility; forced movement neither triggers nor removes Overwatch." },
  { id: "beast", name: "Beast", description: "Upon reaching half its maximum HP or less, this creature becomes Enraged for the remainder of combat, losing 2 AC and gaining +2 to attack rolls and damage rolls. Enrage does not end if the creature is healed above half HP." },
  { id: "dirty-fighter", name: "Dirty Fighter", description: "This creature deals an additional 2 damage when attacking a creature affected by a negative condition or ongoing impairment, such as being Prone, Disoriented, Slowed, Frozen, Burning, Tagged or Jammed (including Jammed equipment carried by the target). This bonus does not stack with itself." },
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
    description: "This creature is a Droid, immune to poison and mental or biological effects. Electronic disruption and other applicable physical effects affect it normally.",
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
    description: "After losing a turn to Stunned, the creature immediately recovers from Stunned and cannot be Stunned again until the corresponding turn in the following round begins. For a Fast creature, immunity gained on turn A lasts until turn A of the next round, not turn B.",
  },
  {
    id: "fast",
    name: "Fast",
    description: "This creature is extremely fast, and is able to act more frequently than others. It rolls initiative twice, and acts fully on both of its turns per round. Reactions, periodic resource effects and per-turn allowances refresh or resolve normally on both turns.",
  },
  {
    id: "commander",
    name: "Commander",
    description: "This creature commands and buffs others of its kind, increasing their combat effectiveness.",
  },
  {
    id: "sith-empire",
    name: "Sith Empire",
    description: "Whenever an allied creature within 30ft dies, this creature gains 10ft of additional movement on its next turn. Multiple qualifying deaths stack. Unspent additional movement expires at the end of that turn."
  },
  {
    id: "old-republic",
    name: "Old Republic",
    description: "If this creature has not moved during its turn, it may gain +1 to weapon attack rolls and +1 to the saving throw DC of its weapon attacks for the remainder of that turn. If it does so, it cannot voluntarily move until the end of that turn."
  },
];
