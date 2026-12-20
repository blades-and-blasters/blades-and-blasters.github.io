export interface Item {
  id: string;
  name: string;
  description: string;
  category: string;
  price?: number;
}

export const items: Item[] = [
  {"id": "insulated-clothing", "name": "Insulated Clothing", "category": "Survival", "price": 800, "description": "Protects against extreme environmental cold. Does not reduce direct cold damage."},
  {"id": "atmospheric-filter-mask", "name": "Atmospheric Filter Mask", "category": "Survival", "price": 750, "description": "Protects against ordinary airborne pollution and particulates, but not toxic gases or oxygen deprivation."},
  {"id": "magnetic-boots", "name": "Magnetic Boots", "category": "Survival", "price": 2000, "description": "Allow normal walking along suitable metallic surfaces in zero gravity."},
  {"id": "environmental-suit", "name": "Environmental Suit", "category": "Survival", "price": 4000, "description": "Non-armored protective garment worn instead of combat armor. Protects against corrosive atmospheres, airborne contaminants and extreme temperatures. Requires breathable air or a separate Rebreather. Does not prevent direct damaging attacks or vacuum decompression."},
  {"id": "vacuum-suit", "name": "Vacuum Suit", "category": "Survival", "price": 5000, "description": "Non-armored protective garment worn instead of combat armor. Provides breathable air and protects against vacuum and decompression while sealed."},
  // Trade lots are commercial abstractions, not usable equipment.
  {"id": "trade-agricultural-produce", "name": "Agricultural Produce", "category": "Trade Goods", "price": 100, "description": "Bulk fresh crops. Typical source: Agricultural worlds. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-processed-foodstuffs", "name": "Processed Foodstuffs", "category": "Trade Goods", "price": 200, "description": "Preserved commercial food shipments. Typical source: Agricultural worlds. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-water-reserves", "name": "Water Reserves", "category": "Trade Goods", "price": 150, "description": "Sealed bulk water containers. Typical source: Resource-rich worlds. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-raw-ore", "name": "Raw Ore", "category": "Trade Goods", "price": 250, "description": "Unprocessed mineral concentrate. Typical source: Mining colonies. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-refined-alloys", "name": "Refined Alloys", "category": "Trade Goods", "price": 600, "description": "Processed structural metals. Typical source: Industrial centers. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-industrial-chemicals", "name": "Industrial Chemicals", "category": "Trade Goods", "price": 400, "description": "Bulk manufacturing feedstock. Typical source: Industrial centers. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-construction-materials", "name": "Construction Materials", "category": "Trade Goods", "price": 300, "description": "Prefabricated building materials. Typical source: Industrial centers. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-fuel-cells", "name": "Fuel Cells", "category": "Trade Goods", "price": 500, "description": "Commercial energy stock. Typical source: Fuel refineries. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-machine-components", "name": "Machine Components", "category": "Trade Goods", "price": 750, "description": "Industrial spare parts. Typical source: Manufacturing centers. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-droid-components", "name": "Droid Components", "category": "Trade Goods", "price": 1000, "description": "Bulk droid manufacturing parts. Typical source: Technology centers. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-microelectronics", "name": "Microelectronics", "category": "Trade Goods", "price": 1250, "description": "Precision electronic components. Typical source: Technology centers. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-medical-cargo", "name": "Medical Cargo", "category": "Trade Goods", "price": 800, "description": "Packaged wholesale medical merchandise. Typical source: Medical manufacturers. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-pharmaceutical-compounds", "name": "Pharmaceutical Compounds", "category": "Trade Goods", "price": 1500, "description": "Commercial pharmaceutical feedstock. Typical source: Research facilities. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-scientific-instruments", "name": "Scientific Instruments", "category": "Trade Goods", "price": 1750, "description": "Crated laboratory instrumentation. Typical source: Research facilities. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-fine-textiles", "name": "Fine Textiles", "category": "Trade Goods", "price": 500, "description": "Bolts of high-quality fabric. Typical source: Commercial worlds. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-luxury-spirits", "name": "Luxury Spirits", "category": "Trade Goods", "price": 750, "description": "Collector-grade bottled merchandise. Typical source: Prosperous worlds. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-luxury-goods", "name": "Luxury Goods", "category": "Trade Goods", "price": 1500, "description": "Assorted high-end consumer merchandise. Typical source: Prosperous worlds. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-precious-metals", "name": "Precious Metals", "category": "Trade Goods", "price": 2000, "description": "Refined precious metal stock. Typical source: Mining colonies. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-exotic-spices", "name": "Exotic Spices", "category": "Trade Goods", "price": 2500, "description": "Rare culinary seasonings, not illicit Spice. Typical source: Specialized producers. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-rare-crystals", "name": "Rare Crystals", "category": "Trade Goods", "price": 4000, "description": "Commercial mineral specimens, not usable Lightsaber components. Typical source: Specialized mining colonies. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-historical-artifacts", "name": "Historical Artifacts", "category": "Trade Goods", "price": 5000, "description": "Curated historical collectibles. Typical source: Collectors and archaeological sites. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  {"id": "trade-restricted-technology", "name": "Restricted Technology", "category": "Trade Goods", "price": 3000, "description": "Controlled commercial technology consignments. Typical source: Military and black markets. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit or Supplies recovery."},
  { id: "emergency-shield-generator", name: "Emergency Shield Generator", category: "Tactical", price: 1500, description: "As a Bonus Action, gain 15 Shields lasting three turns. Single-use." },
  // ── Medical ──────────────────────────────────────────────────────────────
  {
    id: "bacta-patch",
    name: "Bacta Patch",
    category: "Medical",
    description: "As a Bonus Action, apply to yourself or an adjacent living creature, restoring 2d4+2 HP. Single-use.",
    price: 250,
  },

  {
    id: "bacta-autoinjector",
    name: "Bacta Autoinjector",
    category: "Medical",
    description: "As an Action, administer to yourself or an adjacent living creature, restoring 4d4+4 HP. Single-use.",
    price: 750,
  },

  {
    id: "stim-injector",
    name: "Stim Injector",
    category: "Medical",
    description: "As a Bonus Action, heal 1d6 HP and gain 10ft of additional movement and one additional Bonus Action for five of your turns, including the turn of activation. At the start of each of the following four turns, take 1d6 damage. Single-use. Cannot be used again while the effect is active; multiple doses do not stack.",
    price: 1500,
  },

  {
    id: "medical-kit",
    name: "Medical Kit",
    category: "Medical",
    description: "A reusable kit containing basic first aid tools. Grants Advantage on Medicine checks. Does not independently restore HP.",
    price: 500,
  },

  // ── Grenades ─────────────────────────────────────────────────────────────
  {
    id: "thermal-detonator",
    name: "Thermal Detonator",
    category: "Grenade",
    description: "As an Action, throw to a point within 30ft. Deals 2d6+2 damage to all creatures within a 10ft radius. Single-use.",
    price: 1250,
  },

  {
    id: "concussion-grenade",
    name: "Concussion Grenade",
    category: "Grenade",
    description: "As an Action, throw to a point within 30ft. Deals 2d4 damage to all creatures within a 10ft radius and pushes them 10ft away from the center. Single-use.",
    price: 500,
  },

  {
    id: "ion-grenade",
    name: "Ion Grenade",
    category: "Grenade",
    description: "As an Action, throw to a point within 30ft. Deals 1d6 damage to all creatures within a 10ft radius. Deals double damage to Shields and droids. Single-use.",
    price: 750,
  },

  {
    id: "incendiary-grenade",
    name: "Incendiary Grenade",
    category: "Grenade",
    description: "As an Action, throw to a point within 30ft. Creates a 10ft-radius patch of fire that lasts for three turns. A creature takes 1d6 damage when it starts its turn in the fire or enters it for the first time on a turn; a creature takes this damage no more than once per turn. Single-use.",
    price: 750,
  },

  {
    id: "smoke-grenade",
    name: "Smoke Grenade",
    category: "Grenade",
    description: "As an Action, throw to a point within 30ft. Creates a 10ft-radius smoke cloud until the start of your second turn after throwing it. Normal vision is obscured, but advanced sensors are unaffected. Single-use.",
    price: 250,
  },

  // ── Gear & Tools ─────────────────────────────────────────────────────────
  {
    id: "mechanic-kit",
    name: "Mechanic's Kit",
    category: "Tool",
    description: "Contains reusable tools for ordinary mechanical repairs and disassembly. Grants Advantage on Technology checks to repair mechanical devices.",
    price: 2500,
  },

  {
    id: "thiefs-kit",
    name: "Thief's Kit",
    category: "Tool",
    description: "Contains lockpicks, shims and other tools for bypassing physical locks. Grants Advantage on Sleight of Hand checks to bypass physical locks. Does not bypass electronic security systems.",
    price: 2500,
  },

  {
    id: "forgery-kit",
    name: "Disguise Kit",
    category: "Tool",
    description: "Contains makeup, wigs and other tools for altering physical appearance. Grants Advantage on Deception checks to maintain a disguise.",
    price: 2500,
  },

  {
    id: "nvgs",
    name: "Night Vision Goggles",
    category: "Tool",
    description: "While worn, gain 60ft of Darkvision. Does not allow vision through smoke or solid surfaces.",
    price: 2000,
  },
  
  {
    id: "rebreather",
    name: "Rebreather",
    category: "Tool",
    description: "Gain the ability to breathe in low- or no-oxygen environments, including underwater and in space. Does not protect against other environmental hazards of vacuum.",
    price: 1500,
  },
  {
    id: "motion-sensor",
    name: "Motion Sensor",
    category: "Tool",
    description: "Detects movement within 30ft and reports its approximate direction, but cannot identify creatures or see through walls. Lasts for 8 hours once placed. May be configured for remote or direct warning.",
    price: 1500,
  },

  {
    id: "compact-comms-array",
    name: "Compact Comms Array",
    category: "Tool",
    description:
      "A backpack-sized comms array capable of reaching from surface to orbit on most planets and cutting through most jamming. May not work under heavy jamming or electromagnetic interference.",
    price: 7500,

  },

  {
    id: "portable-holoprojector",
    name: "Portable Holoprojector",
    category: "Tool",
    description: "A hand-sized holoprojector capable of displaying stored maps, recordings and three-dimensional models within a 1ft cube. Cannot create convincing interactive decoys.",
    price: 1000,
  },

  {
    id: "personal-locator-beacon",
    name: "Personal Locator Beacon",
    category: "Tool",
    description: "Broadcasts your location for 50 miles in all directions, including up. Can be activated manually or at a preset time. Its signal can be detected by anyone monitoring emergency comm frequencies.",
    price: 1200,
  },

  {
    id: "commlink",
    name: "Commlink",
    category: "Tool",
    description: "An earpiece capable of communication with other tuned-in comms systems. Transmits up to 25 miles away, but can receive more powerful transmitters from farther away, depending on the transmitter.",
    price: 500,
  },

  {
    id: "firestarter",
    name: "Igniter",
    category: "Tool",
    description: "A compact electronic device capable of igniting suitable combustible materials.",
    price: 100,
  },

  {
    id: "binoculars",
    name: "Binoculars",
    category: "Tool",
    description: "Allows distant visual details to be examined at five times their apparent size. Does not grant a general bonus to Perception checks.",
    price: 500,
  },

  {
    id: "flashlight",
    name: "Flashlight",
    category: "Tool",
    description: "Creates an adjustable cone of light up to 30ft long. Can be mounted on clothing or armor, leaving both hands free.",
    price: 300,
  },

  {
    id: "fibercord",
    name: "Fibercord (50ft)",
    category: "Tool",
    description: "50ft of fibercord rope. Supports up to 500lbs when properly secured. May be ripped with a DC 17 Strength check.",
    price: 300,
  },

  {
    id: "handcuffs",
    name: "Binders",
    category: "Tool",
    description: "Metal restraints capable of holding two limbs together. A resisting creature must first be subdued before the binders can be applied. May be broken with a DC 19 Strength check. The physical restrictions depend on which limbs are bound; binders do not independently inflict a condition.",
    price: 500,
  },

  {
    id: "signal-flare",
    name: "Signal Flare",
    category: "Tool",
    description: "Shoots up 50ft and creates a signal visible for up to five miles away for one minute. Single-use.",
    price: 250,
  },

  // ── Survival & Misc ───────────────────────────────────────────────────────
  {
    id: "thermal-cloak",
    name: "Thermal Cloak",
    category: "Survival",
    description: "An insulated, heated cloak that protects against extreme environmental cold. Does not reduce damage from cold-based attacks.",
    price: 800,
  },

  {
    id: "emergency-raft",
    name: "Emergency Raft",
    category: "Survival",
    description: "An inflatable raft capable of holding four people. Automatically inflates when deployed. Has 5 HP.",
    price: 1200,
  },

  {
    id: "anti-grav-chute",
    name: "Anti-Grav Chute",
    category: "Survival",
    description: "A backpack-sized safety device. May be activated as a Reaction while falling to eliminate falling damage, no matter the height. Single-use.",
    price: 1000,
  },

  {
    id: "null-g-maneuver-pack",
    name: "Null-G Maneuver Pack",
    category: "Survival",
    description:
      "A pack that grants 30ft of fly speed, but only in zero-G environments.",
    price: 4000,

  },

  {
    id: "goggles",
    name: "Protective Goggles",
    category: "Survival",
    description: "Protects the eyes against ordinary dust, debris and environmental irritants, but does not prevent combat-inflicted conditions.",
    price: 200,
  },

  // ── Clothing ─────────────────────────────────────────────────────────────
  {
    id: "clothes-fine",
    name: "Clothes (Fine)",
    category: "Clothing",
    description: "Fine clothes, suitable for a formal event.",
    price: 1500,

  },

  {
    id: "clothes-normal",
    name: "Clothes (Normal)",
    category: "Clothing",
    description: "Normal clothes, suitable for daily use.",
    price: 500,

  },

  {
    id: "clothes-ragged",
    name: "Clothes (Ragged)",
    category: "Clothing",
    description: "Ragged clothes, suitable for those down on their luck.",
    price: 100,

  },

  // ── Illicit ───────────────────────────────────────────────────────────────
  {
    id: "spice",
    name: "Spice",
    category: "Illicit",
    description: "Illicit spice cargo. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit.",
    price: 1000,
  },

  {"id": "trade-tibanna-gas", "name": "Tibanna Gas", "category": "Trade Goods", "price": 1200, "description": "Regulated industrial gas cargo; local licensing and restrictions are determined by the GM. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit."},
  {"id": "trade-death-sticks", "name": "Death Sticks", "category": "Illicit", "price": 750, "description": "Contraband death stick cargo. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit."},
  {"id": "trade-glitterstim", "name": "Glitterstim Spice", "category": "Illicit", "price": 2500, "description": "Premium illicit spice cargo. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit."},
  {"id": "trade-ryll", "name": "Ryll Spice", "category": "Illicit", "price": 1500, "description": "Restricted spice cargo traded through illicit contacts. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit."},
  {"id": "trade-stolen-droid-cores", "name": "Stolen Droid Cores", "category": "Illicit", "price": 1800, "description": "Illicitly acquired droid components. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit."},
  {"id": "trade-forged-identities", "name": "Forged Identity Records", "category": "Illicit", "price": 1600, "description": "Contraband identity records; not usable as a Disguise Kit. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit."},
  {"id": "trade-stolen-intelligence", "name": "Stolen Military Intelligence", "category": "Illicit", "price": 3500, "description": "Restricted intelligence cargo; conveys no automatic mission information. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit."},
  {"id": "trade-smuggled-kyber", "name": "Smuggled Kyber Crystals", "category": "Illicit", "price": 5000, "description": "Illicit crystal cargo; cannot substitute for lightsaber equipment or modifications. Price per trade lot. For trading, barter or GM-approved restoration materials; no direct mechanical benefit."},
  // Additional mission-preparation equipment
  {
    id: "portable-barricade",
    name: "Portable Barricade",
    category: "Tactical",
    description: "Deploy as an Action in an adjacent unoccupied space, creating a 5ft-wide barrier that provides Light Cover against attacks it obstructs. It has a structural damage threshold of 20 and follows Environmental Destruction rules. Requires an Action to pack away if not destroyed.",
    price: 2500,
  },
  {
    id: "land-mine",
    name: "Land Mine",
    category: "Tactical",
    description: "Place in an adjacent unoccupied space as an Action. Once placed, the mine detonates when a creature, including an ally, subsequently passes within 5ft. Deals 2d6+2 damage to creatures within a 10ft radius centered on the mine. Single-use.",
    price: 1500,
  },
  {
    id: "flash-grenade",
    name: "Flash Grenade",
    category: "Grenade",
    description: "As an Action, throw to a point within 30ft. All creatures within a 10ft radius must succeed on a DC 13 Constitution saving throw or become Disoriented until the end of their next turn. Deals no damage. Single-use.",
    price: 1000,
  },
  {
    id: "marker-grenade",
    name: "Marker Grenade",
    category: "Grenade",
    description: "As an Action, throw to a point within 30ft. Coats creatures and surfaces within a 10ft radius with brightly colored fluorescent dye that remains until washed off. Does not reveal Invisible creatures. Deals no damage. Single-use.",
    price: 500,
  },
  {
    id: "fire-suppressant-grenade",
    name: "Fire Suppressant Grenade",
    category: "Grenade",
    description: "As an Action, throw to a point within 30ft. Extinguishes ordinary flames within a 15ft radius, including fire created by Incendiary Grenades, but does not prevent new fires from being ignited. Deals no damage. Single-use.",
    price: 500,
  },
  {
    id: "fiberoptic-probe",
    name: "Fiberoptic Probe",
    category: "Infiltration",
    description: "A flexible 10ft camera probe capable of inspecting areas through small openings. Cannot see through solid surfaces.",
    price: 750,
  },
  {
    id: "concealed-recorder",
    name: "Concealed Recorder",
    category: "Infiltration",
    description: "A miniature device capable of recording nearby audio for up to 24 hours. Must be physically recovered to retrieve recordings.",
    price: 1000,
  },
  {
    id: "blank-code-cylinder",
    name: "Blank Code Cylinder",
    category: "Infiltration",
    description: "Can be programmed with access credentials already obtained by the user. Does not generate credentials or bypass security independently.",
    price: 1500,
  },
  {
    id: "encrypted-datachip",
    name: "Encrypted Datachip",
    category: "Infiltration",
    description: "Stores encrypted information and may be configured to erase its contents after failed access attempts.",
    price: 500,
  },
  {
    id: "concealed-holster",
    name: "Concealed Holster",
    category: "Infiltration",
    description: "Grants Advantage on Sleight of Hand checks to conceal a pistol or similarly sized weapon during a physical search.",
    price: 750,
  },
  {
    id: "false-bottom-case",
    name: "False-Bottom Case",
    category: "Infiltration",
    description: "An ordinary-looking carrying case with a concealed compartment. Grants Advantage on checks to conceal its contents from physical inspection, but does not defeat electronic scanners.",
    price: 1000,
  },
  {
    id: "forensic-scanner",
    name: "Forensic Scanner",
    category: "Infiltration",
    description: "Analyzes collected physical samples, identifying their chemical composition and comparing biological samples against available reference data.",
    price: 2000,
  },
  {
    id: "translation-unit",
    name: "Translation Unit",
    category: "Infiltration",
    description: "Translates spoken and written languages from its installed database. Cannot decipher encrypted messages or unknown languages.",
    price: 1500,
  },
  {
    id: "emergency-power-cell",
    name: "Emergency Power Cell",
    category: "Engineering",
    description: "Powers a compatible unpowered electronic device for up to one hour. Cannot replenish class resources, Shields or Gadget uses. Single-use.",
    price: 750,
  },
  {
    id: "remote-inspection-rover",
    name: "Remote Inspection Rover",
    category: "Engineering",
    description: "A small wheeled camera with a 100ft operating range and 20ft movement speed. Requires continuous manual control; controlling its movement during combat requires the operator’s Action. Has 10 AC and 5 HP. Cannot attack or manipulate objects.",
    price: 2000,
  },
  {
    id: "portable-floodlight",
    name: "Portable Floodlight",
    category: "Engineering",
    description: "A freestanding light illuminating a 60ft cone for up to eight hours. Can be positioned independently of its owner.",
    price: 750,
  },
  {
    id: "collapsible-stretcher",
    name: "Collapsible Stretcher",
    category: "Engineering",
    description: "Allows two creatures to carry an incapacitated Medium or smaller creature without reducing their movement speed, provided both move together and each has a free hand.",
    price: 500,
  },
  {
    id: "portable-winch",
    name: "Portable Winch",
    category: "Engineering",
    description: "Requires one minute to securely install. Capable of lifting or pulling objects weighing up to 500lbs at 10ft per round. Cannot forcibly move resisting creatures.",
    price: 2000,
  },
  {
    id: "camouflage-net",
    name: "Camouflage Net",
    category: "Engineering",
    description: "Requires one minute to deploy. Grants Advantage on checks to conceal stationary vehicles, equipment or encampments. Provides no combat concealment or protection against advanced sensors.",
    price: 1500,
  },
  {
    id: "cooling-suit",
    name: "Cooling Suit",
    category: "Survival",
    description: "Protects the wearer against extreme environmental heat. Does not reduce direct fire damage.",
    price: 800,
  },
  {
    id: "atmospheric-analyzer",
    name: "Atmospheric Analyzer",
    category: "Survival",
    description: "Identifies atmospheric composition, pressure and hazardous gases in the immediate environment.",
    price: 750,
  },
  {
    id: "emergency-shelter",
    name: "Emergency Shelter",
    category: "Survival",
    description: "A portable insulated shelter accommodating four Medium creatures. Requires ten minutes to assemble and protects against severe weather. Does not provide ballistic Cover.",
    price: 2500,
  },
  {
    id: "underwater-propulsion-unit",
    name: "Underwater Propulsion Unit",
    category: "Survival",
    description: "Grants a 30ft swimming speed while held in both hands. Cannot operate outside water.",
    price: 3000,
  },

];
