// Default environmental rules; the GM sets the actual area, severity and timing.
export const exposureLevels = [
  {severity:'Moderate', dc:10, interval:'4 hours'},
  {severity:'Severe', dc:13, interval:'1 hour'},
  {severity:'Extreme', dc:16, interval:'10 minutes'},
] as const;
export const environmentalRules = [
  'Strategic hazards affect preparation and travel; tactical hazards affect a local encounter. A strategic hazard can produce tactical events, such as a lightning strike during a thunderstorm.',
  'For each completed interval of unprotected exposure, make the listed Constitution Saving Throw. Failure adds one stack of Exhaustion. The GM may adjust severity and intervals. Track continuous exposure, not combat rounds. Appropriate protection removes the need for the relevant exposure save.',
  'Do not count the same source of exposure twice (for example, a blizzard and the cold it already causes). Independent hazards may coexist. Shelter prevents exposure to hazards it actually excludes. Locally adapted creatures may be immune.',
  'Visibility limits restrict sight, not physical Cover. Goggles protect eyes but cannot see through particles; Darkvision does not penetrate physical obscuration. Blindsense works within its normal range.',
  'Droids ignore respiratory and biological hazards that cannot affect them, but remain vulnerable to physical, corrosive and electronic hazards. Rebreathers and Airtight Seals supply breathable air; only Airtight Seals additionally protect against airborne toxin saves. Neither provides pressure protection.',
  'For tactical events the GM establishes affected spaces, timing, warning signs and escape routes. Effects lasting a number of turns from a hazard without an acting creature expire at the start of the affected creature’s corresponding subsequent turn. Unless stated otherwise, a recurring hazard triggered by entering or starting a turn in its area deals damage at most once per turn. Resolve damage, saves, forced movement and conditions normally; apply hazards to enemies and allies alike.',
  'The GM should announce foreseeable hazards before preparation or movement decisions. Values below are defaults, not a requirement to use every hazard on a planet.',
] as const;
export interface EnvironmentalHazard { id:string; name:string; layer:'Strategic'|'Tactical'; category:string; effect:string; protection:string }
function group(layer:EnvironmentalHazard['layer'],category:string,rows:[string,string,string,string?][]):EnvironmentalHazard[]{return rows.map(([name,effect,protection,stableId])=>({id:stableId??name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,layer,category,effect,protection}));}
export const environmentalHazards: EnvironmentalHazard[] = [
 ...group('Strategic','Weather & temperature',[
 ['Severe Cold','Severe cold exposure.','Thermal Regulation; Insulated Clothing; heated shelter.','extreme-cold'],
 ['Severe Heat','Severe heat exposure.','Thermal Regulation; Cooling Suit; cooled shelter.','extreme-heat'],
 ['Snowstorm','Visibility 60ft; deep snow is Difficult Terrain; severe cold exposure.','Protective Goggles; Thermal Regulation; Insulated Clothing; Adaptive Suspension.'],
 ['Blizzard','Visibility 20ft; snow-covered ground is Difficult Terrain; extreme cold exposure.','Thermal Regulation; Insulated Clothing; Protective Goggles; Emergency Shelter.'],
 ['Sandstorm','Visibility 30ft; without eye protection, Disadvantage on sight-based Perception checks and attack rolls. Severe exposure to blowing sand unless protected.','Protective Goggles plus Atmospheric Filter Mask (or other appropriate breathing protection); shelter from the storm.'],
 ['Heavy Rain','Visibility 60ft; Disadvantage on hearing-based Perception checks; surfaces may become slippery.','Shelter; Traction System for slipping.'],
 ['Thunderstorm','Heavy Rain effects; exposed positions may be struck by lightning (see Lightning Strike).','Enclosed shelter; avoid exposed positions.'],
 ['Extreme Winds','When attempting to move against powerful gusts, DC 13 Strength save or be pushed 10ft and knocked Prone.','Anchoring System; Gravity Amplifier; Inertial Dampeners.'],
 ['Dense Fog','Visibility 30ft, or 10ft in especially dense fog.','Blindsense; suitable sensors.'],
 ]),
 ...group('Strategic','Atmosphere & radiation',[
 ['Heavy Air Pollution','Without eye protection, Disadvantage on sight-based Perception checks and attack rolls. Moderate inhalation exposure.','Protective Goggles for eyes; Atmospheric Filter Mask, Rebreather or Airtight Seals for breathing ordinary polluted air.'],
 ['Toxic Atmosphere','Severe or extreme airborne toxin exposure.','Airtight Seals; Environmental Suit; appropriate atmospheric filtration.'],
 ['Low-Oxygen Atmosphere','Severe exposure.','Rebreather; Airtight Seals.'],
 ['Oxygen-Free Atmosphere','Suffocation without a means of breathing; GM adjudicates timing under existing rules.','Rebreather; Airtight Seals; Vacuum Suit.'],
 ['Corrosive Atmosphere','1d6 damage every 10 minutes of unprotected exposure. Particularly corrosive environments may damage equipment.','Environmental Suit; sealed shelter.'],
 ['Industrial Smoke','Visibility 20ft; severe inhalation exposure.','Rebreather or Airtight Seals for breathable air; Blindsense for visibility.'],
 ['Acid Rain','1d6 damage every minute of exposure; more concentrated acid may deal damage each turn.','Covered shelter; chemically resistant equipment.'],
 ['Radiation','Moderate, severe or extreme exposure according to intensity.','Radiation Shielding.'],
 ['Volcanic Ash','Visibility 30ft; heavy accumulation is Difficult Terrain; severe inhalation exposure.','Protective Goggles; Airtight Seals; Adaptive Suspension.'],
 ['Solar Storms','Severe radiation exposure; electronic and communication interference possible.','Radiation Shielding; shielded facilities.'],
 ]),
 ...group('Strategic','Terrain & travel',[
 ['Deep Snow','Difficult Terrain.','Adaptive Suspension.'],
 ['Loose Sand','Difficult Terrain; steep dunes may require Athletics checks.','Adaptive Suspension; Traction System.'],
 ['Mud and Swampland','Difficult Terrain; deep mud may require a DC 13 Strength check to escape.','Adaptive Suspension; Repulsorlift Assist for jumping over patches.'],
 ['Rubble and Debris','Difficult Terrain; unstable debris may collapse.','Adaptive Suspension; jump over obstacles with Repulsorlift Assist.'],
 ['Dense Vegetation','Difficult Terrain; may restrict visibility.','Adaptive Suspension for movement.'],
 ['Deep Forest','Difficult Terrain where undergrowth is dense. Closely spaced trees and overhead canopy can restrict movement and visibility.','Adaptive Suspension for undergrowth; cleared trails and openings in the canopy.'],
 ['Mountainous Terrain','Steep or unstable ground may be Difficult Terrain; exposed ridges and cliffs may require Athletics checks.','Traction System; Stabilizing Struts; use passes or level routes.'],
 ['Dense Urban Ruins','Broken streets and rubble can be Difficult Terrain. Collapsed buildings and unstable structures may obstruct routes.','Adaptive Suspension; reconnaissance and clear routes.'],
 ['Flooding','Submerged terrain may impede movement, create strong currents and trap creatures.','Ballast Plating; Rebreather; Underwater Propulsion Unit.'],
 ]),
 ...group('Strategic','Gravity & extreme environments',[
 ['Low Gravity','Double jump and forced movement distances; halve falling damage.','Gravity Amplifier; Inertial Dampeners.'],
 ['High Gravity','Reduce movement speed by 10ft (minimum 5ft for positive speeds); halve jump distances. Severe exposure for unadapted creatures.','Suitable gravity compensation; adapted creatures.'],
 ['Zero Gravity','No normal walking without an appropriate surface or propulsion. Continue drifting until stopped or redirected.','Null-G Maneuver Pack; Magnetic Boots; secured Fibercord.'],
 ['Vacuum','Requires breathable air and pressure protection. Without pressure protection take 2d6 damage at the start of each turn, independently of suffocation.','Vacuum Suit; pressurized shelter.'],
 ['Extreme Atmospheric Pressure','Severe or extreme exposure; particularly dangerous pressure may also deal damage as determined by GM.','Pressure-resistant equipment or vehicles.'],
 ['Electromagnetic Storms','Communication and sensors unreliable. Severe pulses may require a DC 13 Constitution save against Jammed for one turn; unattended electronics adjudicated by GM.','Grounding Circuit; shielded electronics.'],
 ]),
 ...group('Strategic','Biological & Force phenomena',[
 ['Toxic Spores','Severe inhalation exposure. Concentrated clouds may act as Toxic Gas Pockets.','Airtight Seals; Environmental Suit.'],
 ['Airborne Pathogens','Constitution save after prolonged exposure; GM determines disease, DC and symptoms.','Airtight Seals where airborne toxins are involved; Environmental Suit; isolation.'],
 ['Parasitic Insects','Moderate exposure. Dense swarms may impose Disadvantage on Concentration saves.','Sealed clothing; suitable repellent.'],
 ['Contaminated Food or Water','DC 13 Constitution save after consumption or gain one stack of Exhaustion.','Safe Supplies; purification.'],
 ['Dark Side Corruption','Periodic Wisdom saves against Frightened or Disoriented. GM determines DC, duration and interval; rare narrative hazard.','Avoidance; leave the affected area.'],
 ]),
 ...group('Tactical','Terrain & natural events',[
 ['Ice','When moving more than half your speed across ice on a turn, DC 12 Dexterity save or fall Prone.','Traction System; cautious movement.'],
 ['Quicksand','Become Restrained upon sinking; Action and DC 14 Athletics check to escape.','Fibercord; assistance from allies.'],
 ['Unstable Ground','When ground collapses, DC 13 Dexterity save to avoid affected area if possible; normal falling damage.','Careful traversal; jump over weak areas.'],
 ['Steep Slopes and Cliffs','Athletics checks may be required to climb; failure can cause falling.','Traction System; Stabilizing Struts; climbing gear.'],
 ['Strong Water Currents','At start of turn, DC 13 Strength save or forcibly moved 15ft.','Underwater Propulsion Unit; Gravity Amplifier; Anchoring System when secured.'],
 ['Earthquakes','DC 13 Dexterity save or fall Prone; structures and Cover may change.','Anchoring System; open ground.'],
 ['Avalanches','DC 15 Dexterity save; 6d6 damage, half on success. Caught creatures may become Restrained beneath debris.','Shelter; evacuation; rescue equipment.'],
 ['Rockfalls','DC 13 Dexterity save; 3d6 damage, half on success.','Solid overhead shelter.'],
 ['Lava','6d10 damage when entering or starting a turn in lava.','Avoidance; safe routes.'],
 ['Geothermal Vents','When a vent erupts, DC 14 Dexterity save; 3d6 damage, half on success.','Timed movement; avoid vents.'],
 ['Wildfires','2d6 damage when entering or starting a turn within active flames. Smoke may add visibility and inhalation hazards.','Fire Suppressant Grenade; evacuation.'],
 ['Thin Ice','When ice collapses, DC 13 Dexterity save to avoid falling into the water below if possible. Apply water and cold hazards separately.','Test ice; secured Fibercord; alternate routes.'],
 ['Flash Floods','DC 14 Strength save or be swept 30ft away and knocked Prone.','Gravity Amplifier; Anchoring System; Inertial Dampeners.'],
 ['Lightning Strike','In an exposed strike area, DC 15 Dexterity save; 4d10 damage, half on success.','Enclosed shelter; avoid exposed positions.'],
 ]),
 ...group('Tactical','Industrial & urban',[
 ['Toxic Gas Pockets','When entering or starting a turn in gas, DC 13 Constitution save; 2d6 damage, half on success.','Airtight Seals automatically succeeds on the save; Environmental Suit prevents inhalation exposure.'],
 ['Extreme Noise','Disadvantage on hearing-based Perception checks; ordinary verbal communication ineffective in the area.','Commlink where usable; signals; leave area.'],
 ['Fuel Spills','Difficult Terrain; ignition creates fire dealing 2d6 damage when entering or starting a turn inside.','Avoidance; Fire Suppressant Grenade.'],
 ['Exposed Power Conduits','On contact, 3d6 damage and DC 13 Constitution save against Stunned for one turn.','Grounding Circuit for Stunned; isolate power.'],
 ['Electrified Water','2d6 damage when entering or starting a turn in affected water.','Isolate power; avoid water.'],
 ['Coolant Leaks','On exposure, DC 13 Dexterity save or take 2d6 damage and become Frozen for one turn.','Avoid spray; isolate leak.'],
 ['Industrial Machinery','Contact with dangerous moving parts deals 4d6 damage; trapped creatures may become Restrained.','Stop machinery; avoid moving components.'],
 ['Structural Collapse','DC 15 Dexterity save; 4d10 damage, half on success. Creatures may be buried; terrain and Cover can change.','Evacuate; stable shelter; rescue equipment.'],
 ['Dense Crowds','Difficult Terrain; crowds may obstruct movement and line of sight.','Alternate routes; crowd dispersal.'],
 ['Magnetic Fields','Creatures carrying susceptible metallic gear make a DC 14 Strength save or are pulled up to 15ft toward the source.','Gravity Amplifier; Inertial Dampeners; disable field.'],
 ]),
 ...group('Tactical','Space & anomalous events',[
 ['Sudden Decompression','DC 15 Strength save or be pulled up to 30ft toward breach and knocked Prone if landing on a surface.','Anchoring System; Gravity Amplifier; Inertial Dampeners. Vacuum Suit protects against pressure damage, not displacement.'],
 ['Gravity Fluctuations','Local gravity switches between normal, low, high and zero gravity; apply the relevant gravity rules while active.','Magnetic Boots; Null-G Maneuver Pack; secured Fibercord.'],
 ]),
 ...group('Tactical','Biological',[
 ['Toxic Vegetation','On contact, DC 13 Constitution save or take 2d6 damage.','Protective clothing; avoid contact.'],
 ['Thorned Vegetation','Difficult Terrain; 1d4 damage per 10ft willingly moved through particularly hazardous growth.','Clear a path; avoid growth.'],
 ['Hallucinogenic Spores','On entering or starting a turn in a cloud, DC 13 Constitution save or become Disoriented for two turns; repeated applications refresh.','Airtight Seals; Environmental Suit.'],
 ['Explosive Flora','When triggered, creatures within 10ft make DC 13 Dexterity save; 3d6 explosive damage, half on success.','Blast Dampeners; avoid disturbing flora.'],
 ]),
];
export const planetaryProfiles = [
 ['Frozen — Hoth, Ilum','Severe Cold, Snowstorm, Blizzard, Deep Snow, Ice, Thin Ice, Avalanches, Mountainous Terrain'],
 ['Desert — Tatooine, Geonosis','Severe Heat, Sandstorm, Loose Sand, Extreme Winds, Rockfalls'],
 ['Industrial — Nar Shaddaa, Bracca','Heavy Air Pollution, Industrial Smoke, Toxic Gas Pockets, Acid Rain, Radiation, Fuel Spills, Electrified Water, Dense Urban Ruins'],
 ['Jungle — Felucia, Kashyyyk','Deep Forest, Dense Vegetation, Toxic Spores, Parasitic Insects, Heavy Rain, Toxic Vegetation, Explosive Flora'],
 ['Volcanic — Mustafar, Sullust','Severe Heat, Lava, Volcanic Ash, Geothermal Vents, Earthquakes'],
 ['Swamp — Dagobah, Nal Hutta','Dense Fog, Mud and Swampland, Quicksand, Toxic Vegetation, Contaminated Food or Water'],
 ['Ocean — Kamino, Mon Cala','Thunderstorm, Extreme Winds, Flooding, Strong Water Currents, Extreme Atmospheric Pressure'],
 ['Asteroids & space installations','Vacuum, Zero Gravity, Low Gravity, Sudden Decompression, Radiation, Solar Storms, Gravity Fluctuations'],
] as const;
export const weatherFrequency = [['Rare','1'],['Occasional','1–2'],['Frequent','1–3'],['Persistent','Always']] as const;

// Vehicle-specific defaults use the same hazard IDs as the on-foot reference.
export interface VehicleHazardEffect {
  hazardId: string;
  speeder: string;
  starship: string;
}
export const vehicleHazards: readonly VehicleHazardEffect[] = [
  {hazardId:'extreme-winds', speeder:'DC 15 Piloting check or travel at half speed.', starship:'DC 15 Piloting check to land safely.'},
  {hazardId:'sandstorm', speeder:'Half travel speed; DC 13 Piloting check to navigate safely.', starship:'DC 15 Piloting check to land safely.'},
  {hazardId:'volcanic-ash', speeder:'Half travel speed; DC 15 Piloting check to avoid engine complications.', starship:'DC 17 Piloting check to land safely.'},
  {hazardId:'blizzard', speeder:'Half travel speed; DC 15 Piloting check to navigate safely.', starship:'DC 17 Piloting check to land safely.'},
  {hazardId:'mud-and-swampland', speeder:'Half travel speed; DC 15 Piloting check to cross particularly difficult terrain.', starship:'DC 18 Piloting check to locate and land on a suitable surface.'},
  {hazardId:'deep-forest', speeder:'Half travel speed; DC 15 Piloting check to navigate dense woodland.', starship:'DC 20 Piloting check to land among available clearings.'},
  {hazardId:'mountainous-terrain', speeder:'DC 15 Piloting check to traverse steep or narrow routes.', starship:'DC 18 Piloting check to land safely.'},
  {hazardId:'rubble-and-debris', speeder:'Half travel speed; DC 13 Piloting check to traverse heavily obstructed areas.', starship:'DC 15 Piloting check to land safely.'},
  {hazardId:'dense-urban-ruins', speeder:'DC 15 Piloting check to navigate obstructed streets.', starship:'DC 18 Piloting check to find sufficient landing clearance.'},
];
export const vehicleHazardRows = vehicleHazards.map(effect => ({
  ...effect,
  name: environmentalHazards.find(hazard=>hazard.id===effect.hazardId)!.name,
}));
export const vehicleHazardRules = [
  'These are strategic travel and landing rules. Use the pilot’s Dexterity (Piloting) check, not the vehicle’s Dexterity or a saving throw. The GM calls for a check when crossing a meaningful obstacle or route segment, encountering materially changed conditions, or attempting a hazardous landing; do not roll for every few hundred feet of travel.',
  'Apply half travel speed to the normal route speed (30 mph rough terrain or 60 mph on roads). A stated half-speed restriction applies even on a successful check unless the row makes it conditional on failure. Multiple half-speed restrictions do not compound; the GM may adjust speed further for exceptional conditions. These rules do not automatically alter tactical movement.',
  'Unless a more specific result is listed, a failed speeder check may cause a delay, becoming stuck, a detour or turning back. Engine complications and damage on especially dangerous failures are at the GM’s discretion.',
  'Landing checks are only required when attempting a difficult landing. A genuinely safe, suitable clearing or landing pad bypasses the check; the GM considers the ship’s size, terrain and weather. An impossible landing remains impossible. On failure, the pilot may abort or divert rather than automatically crash; damage on especially dangerous failures is at the GM’s discretion.',
  'Vehicles do not automatically protect occupants against environmental exposure. Apply the relevant personal hazard rules unless the vehicle or shelter provides suitable protection.',
] as const;

// Spaceflight hazards are separate from personal exposure and planetary terrain.
// A ship's hull, shields, movement, and existing ship rules absorb the effects.
export const starshipHazardRules = [
 'Strategic spaceflight hazards affect route selection and passage; tactical spaceflight hazards affect particular areas or events in an encounter. A strategic hazard may produce a tactical one. Apply the same hazard to allied and hostile ships.',
 'Use the pilot’s normal Dexterity (Piloting) modifier for Piloting checks. Starship saving throws use the ship’s relevant ability score, not the pilot’s. Sensor-based Perception checks use the acting crewmember’s normal modifier; a Sensor Suite and damaged or disabled generators apply as usual.',
 'Spaceflight hazards deal damage to the ship, not automatically to its crew. Resolve ship damage against starship Shields and hull HP normally. Count qualifying hull damage toward the Critical Damage Threshold; do not cause a Systems Critical merely because a hazard dealt damage. A hazard that explicitly causes a Systems Critical can bypass Shields. Personal-scale exposure applies separately only if crew are exposed.',
 'Outside combat, resolve hazardous passage with one check per meaningful route segment or materially changed condition. Charted, safe routes require no check. Do not make repeated turn-by-turn rolls for a long journey. The GM establishes the duration, danger zones, visible warnings and viable detours.',
 'In combat, use nautical miles (nmi) for movement, distances and visibility. Unless stated otherwise, a recurring hazard resolves at most once per turn for each ship, even if it crosses the same area more than once. A specified movement cost only applies to voluntary movement within the affected area. Forced displacement does not use the ship’s Movement or Turning allowance.',
 'Sensor and visibility interference does not itself provide physical Cover or AC. Actual obstructions may block movement or line of fire. Sensor Suite applies its normal bonus but does not automatically defeat a hazard or extend its stated detection limit.',
 'Normal hyperspace charge-up rules still apply: a ship cannot move or fire while charging, and an applicable Systems Critical is required to interrupt an existing charge-up. Restrictions on initiating a jump are not themselves interruption effects. All values below are adjustable defaults.'
] as const;
export const starshipHazards: EnvironmentalHazard[] = [
 ...group('Strategic','Navigation & route hazards',[
  ['Asteroid Belts','Charted passages and clear regions need no check. Taking a shortcut through an uncharted, crowded portion requires a DC 13 Piloting check. On failure, choose a delay or detour, or resolve an Asteroid Field encounter if the pilot presses onward.','Use current navigational data, scout a clear passage, or take a longer route.'],
  ['Planetary Rings','Safe approaches pass above, below or through known gaps in the ring. Crossing a dense, unmapped ring requires a DC 15 Piloting check. Failure causes delay, a diversion, or an Asteroid Field encounter if continuing through the debris.','Approach through a known gap; avoid the dense ring plane.'],
  ['Gravity Wells','A ship inside the GM-designated strong gravity well cannot initiate a hyperspace jump. A known safe approach or departure corridor needs no check; drift into unstable regions may expose a ship to Gravitational Shear.','Plot a departure corridor beyond the well before charging the hyperdrive.'],
 ]),
 ...group('Strategic','Space weather & visibility',[
  ['Nebulae','In a dense nebula, ordinary sensor and visual detection is limited to 50nmi through the cloud; sensor-based Perception checks have Disadvantage. External communications through the cloud are unreliable. This applies in travel and combat. Other reliable information may allow targeting at the GM’s discretion, but the normal weapon range and firing arcs still apply.','Navigate using known reference points and cautious movement; Sensor Suite applies its normal bonus.'],
  ['Stellar Storms','When stellar activity is severe, long-range communications and sensor readings may become unreliable. The GM identifies forecast or observed periods of dangerous activity. Crossing during an intense eruption may expose a ship to a Solar Flare or Ion Cloud.','Wait for a safer window, use another route, or shelter behind a suitable celestial body.'],
 ]),
 ...group('Tactical','Collisions & debris',[
  ['Asteroid Fields','Each 1nmi of voluntary movement in a dense collision zone costs 2nmi of Movement. On the first occasion each turn a ship voluntarily moves through such a zone, the pilot makes a DC 15 Piloting check; on failure, the ship takes 3d6 damage. Large asteroids may block a route or line of fire.','Follow clear gaps, maneuver outside the collision zone, or use reliable sensor observations. Deflector Shields absorb collision damage normally.'],
  ['Orbital Debris Fields','When voluntarily moving through a dense patch of wreckage, make a DC 13 Piloting check; on failure, the ship takes 2d6 damage. Intact wrecks and large fragments may obstruct movement and line of fire.','Slow down outside the crowded area, find openings, and avoid drifting wreckage. Deflector Shields absorb damage normally.'],
  ['Micrometeoroid Swarms','When a moving swarm reaches the ship, make a DC 14 Dexterity saving throw using the ship’s Dexterity. On failure, take 3d6 damage; on success, take half damage. Resolve each distinct swarm once.','Track approaching swarms, move out of their path, or interpose a sufficiently large solid obstacle. Deflector Shields absorb damage normally.'],
 ]),
 ...group('Tactical','Ionization & stellar activity',[
  ['Ion Clouds','When entering or starting a ship turn within an active ion cloud, make a DC 13 Constitution saving throw using the ship’s Constitution. On failure, if the ship had Shields when the save was made, it loses 2d6 Shields (no excess loss carries over to hull HP). If it had no Shields, external communications are disabled and sensor-based Perception checks have Disadvantage until the start of its next turn. This effect does not itself cause a Systems Critical.','Avoid active pockets, wait for the ionization to dissipate, or use Deflector Shields to protect onboard electronics.'],
  ['Solar Flares','When a flare reaches the ship, make a DC 15 Constitution saving throw using the ship’s Constitution. On failure, take 3d8 damage; on success, take half damage. After resolving the damage, the ship suffers one additional Systems Critical regardless of the saving throw result or remaining Shields. The GM indicates the exposed region and when the flare reaches it.','Look for warning signs, leave the exposed region, or take shelter behind a suitable celestial body. Deflector Shields absorb damage normally.'],
 ]),
 ...group('Tactical','Gravity & atmospheric flight',[
  ['Gravitational Shear','When a ship enters or starts its turn within a region of powerful gravitational currents, the pilot makes a DC 15 Piloting check. On failure, the ship is displaced 10nmi along the current’s direction, without changing its heading. This displacement does not consume voluntary Movement or Turning. The GM identifies physical obstructions along the path.','Plot a route that avoids strong currents and maintain room to maneuver.'],
  ['Gas Giant Turbulence','Each 1nmi of voluntary movement through a region of extreme atmospheric turbulence costs 2nmi of Movement. On the first occasion each turn a ship voluntarily moves through it, make a DC 18 Piloting check; on failure, take 3d8 damage. Remaining at a safe altitude avoids the effect.','Use a safe altitude or approach corridor, avoid storm cells and leave the atmosphere before charging for departure.'],
  ['Shockwaves','When a major shockwave reaches the ship, make a DC 15 Constitution saving throw using the ship’s Constitution. On failure, take 3d6 damage and be displaced 10nmi away from the source without changing heading. On success, take half damage and suffer no displacement.','Avoid the affected area and take shelter behind a sufficiently massive obstruction if appropriate. Deflector Shields absorb damage normally.'],
 ]),
];
