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

export const speederLodgingCapacity = 6;

export const speederModules: SpeederModule[] = [
  { id: "enhanced-engine", name: "Enhanced Engine", slots: 1, cost: 4000, description: "Increase tactical movement speed by 20ft. Does not affect travel speed.", repeatable: true },
  { id: "reinforced-chassis", name: "Reinforced Chassis", slots: 1, cost: 4000, description: "Increase maximum HP by 10.", repeatable: true },
  { id: "armor-plating", name: "Armor Plating", slots: 1, cost: 5000, description: "Increase vehicle AC by 1.", repeatable: true },
  { id: "cargo-bay", name: "Cargo Bay", slots: 1, cost: 2000, description: "Store two additional days’ worth of Supplies for the party.", repeatable: true },
  { id: "passenger-compartment", name: "Passenger Compartment", slots: 2, cost: 4000, description: "Increase occupant capacity by two.", repeatable: true },
  { id: "concealed-compartment", name: "Concealed Compartment", slots: 1, cost: 3000, description: "Gain Advantage on Deception checks made to conceal cargo during searches.", repeatable: false },
  { id: "silent-engine", name: "Silent Engine", slots: 2, cost: 6000, description: "Impose Disadvantage on auditory Perception checks made to detect the vehicle.", repeatable: false },
  { id: "deployable-lodging", name: "Deployable Lodging", slots: 4, cost: 25000, description: `When parked, the speeder can deploy a self-contained, climate-controlled shelter for up to ${speederLodgingCapacity} Medium creatures, independent of its seating capacity. Occupants inside the deployed shelter are protected from all environmental hazards, including environmental exposure, and may rest normally without suffering their effects. Enemy actions and normal rules for interruptions by enemies are unchanged. Does not provide Supplies. Stow the shelter before moving the speeder.`, repeatable: false },
  { id: "enhanced-repulsors", name: "Enhanced Repulsors", slots: 1, cost: 4000, description: "Temporarily thrust upwards an additional 5ft to clear obstacles. Does not grant sustained flight.", repeatable: true },
];

export const speederTravel = { roughTerrain: 30, roads: 60 };

export const speederTransportRule = "Any speeder can be transported aboard a Light Freighter or larger starship without requiring a Cargo Bay or using additional Module Slots.";

export const speederRules = [
  { title: "Operating a speeder", description: "Mounting or dismounting a speeder requires a Bonus Action. During combat, the pilot may use an Action to move the speeder up to its movement speed. Vehicle movement occurs only on the pilot’s turn. Occupants move with it and may otherwise act normally. Mounted movement provokes Opportunity Attacks against occupants normally. Forced movement of an occupant dismounts them. Personal movement speed and restrictions do not affect vehicle movement. Difficult maneuvers, pursuits and dangerous terrain may require Piloting checks at the GM’s discretion. Speeders have no dedicated mounted weapons." },
  { title: "Damage and destruction", description: "A speeder may be targeted by attacks and has its own HP and AC. Occupants have Light Cover while aboard the speeder. When damage reduces the speeder to 0 HP, it is destroyed. Each occupant takes the full amount of damage in excess of the speeder’s remaining HP; do not divide this damage between occupants. For example, if a speeder with 5 HP carrying three people takes 10 damage, the speeder is destroyed and each of the three occupants takes 5 damage. If there is no excess damage, the occupants take no damage from this overflow rule." },
  { title: "Vehicle Modules", description: "Installed Modules cannot exceed the speeder’s Module Slots. Repeatable Modules stack; each non-repeatable Module may only be installed once per vehicle. Occupant capacity includes the pilot." },
  { title: "Repulsorlift movement", description: "Speeders hover above the ground and can traverse relatively uneven surfaces, but cannot sustain flight. Enhanced Repulsors grant temporary vertical thrust to clear obstacles, stacking by 5ft per installed Module." },
  { title: "Travel", description: `All speeders travel at ${speederTravel.roughTerrain} mph on rough terrain and ${speederTravel.roads} mph on roads outside combat, regardless of chassis or Enhanced Engine Modules. Adverse weather and difficult terrain can reduce travel speed or require Piloting checks; see Vehicle travel and landing in Environmental Hazards.` },
  { title: "Starship transport", description: speederTransportRule },
];
