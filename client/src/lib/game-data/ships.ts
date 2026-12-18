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
  { id: "ion-cannon", name: "Ion Cannon", slots: 1, cost: 50000, description: "1d4 damage, 50nmi range, STR-based. Deals 3x damage to Shields, and on a critical, cause a Systems Critical even if the target has Shields. After one day, this System Critical is automatically repaired. Choose Frontal or Broadside mounting at the listed slot cost, or Turreted mounting for +1 Module Slot." },
  { id: "concussion-missile-battery", name: "Concussion Missile Battery", slots: 1, cost: 60000, description: "1d12+4 damage, 30nmi range, DEX-based. Takes one turn to reload after firing. Choose Frontal or Broadside mounting at the listed slot cost, or Turreted mounting for +1 Module Slot." },
  { id: "fighter-bay", name: "Fighter Bay", slots: 1, cost: 20000, description: "Allows the ship to carry one fighter with it and deploy it as needed. May not be used on Fighters." },
  { id: "defensive-ecm", name: "Defensive ECM", slots: 1, cost: 100000, description: "Add +2 AC. May only install 2." },
  { id: "offensive-ecm", name: "Offensive ECM", slots: 2, cost: 100000, description: "Designate one enemy target at no action cost. Its weapon range is reduced by 20nmi. You may change the designated target at no action cost." },
  { id: "reinforced-hull", name: "Reinforced Hull", slots: 1, cost: 45000, description: "Adds 15 HP." },
  { id: "deflector-shields", name: "Deflector Shields", slots: 1, cost: 90000, description: "Adds 20 starship Shields, regenerating after 6 hours. Starship Shields are not personal Temporary HP and do not expire after ten minutes." },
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
  firingSequence: "Movement and turning may be split around weapon fire and Crew Actions during the ship’s turn. Determine range and firing arcs at the moment each weapon fires. Each weapon retains its normal firing and reload limits. Reactive point-defense fire retains its normal timing.",
  weaponMounting: "When installing an offensive weapon, choose a Frontal, Broadside, or Turreted mounting. Frontal weapons fire within 45° of the forward heading. Broadside weapons fire within 45° of either side (port or starboard), but may only fire to one side per turn. Turreted weapons fire in any direction and cost one additional Module Slot, not additional credits. The free Light Turbolaser Battery and included offensive weapons may use a Frontal or Broadside mounting for no additional slots; converting them to Turreted mountings costs one Module Slot each. A target exactly on an arc boundary is eligible for either adjacent arc. Point-Defense Batteries are exempt from these restrictions.",
  moduleInstallation: "Installing or replacing a ship module requires 1 week of downtime and costs 20% of the incoming module's purchase price. A removed module must either be stored somewhere capable of holding it or abandoned.",
  landing: "Hazardous terrain and weather may require the pilot to make a Piloting check to land safely. An appropriate safe landing site needs no check. See Vehicle travel and landing in Environmental Hazards for default DCs and failure consequences.",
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
  { roll: 6, name: "Damaged Generators", description: "Shields now regenerate after 12 hours rather than 6, and may only regenerate up to half of your normal maximum. Gain Disadvantage on Perception Checks." },
  { roll: 7, name: "Damaged Module", description: "Roll among all your modules, and disable the one selected. Anything stored in said module is destroyed." },
  { roll: 8, name: "Fire", description: "At the start of each of the ship's turns, each Fire deals its current damage. A new Fire begins at 1d6 damage. After taking the damage, make a Constitution saving throw with a DC equal to half the ship's Critical Damage Threshold. On a success, that Fire is extinguished. On a failure, increase that Fire's damage by 1d6 for its next turn. Track each Fire separately." },
];
