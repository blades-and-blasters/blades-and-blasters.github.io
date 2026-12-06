export interface Item {
  id: string;
  name: string;
  description: string;
  category: string;
  price?: number;
}

export const items: Item[] = [
  // ── Medical ──────────────────────────────────────────────────────────────
  {
    id: "bacta-patch",
    name: "Bacta Patch",
    category: "Medical",
    description: "Heals 2d4+2 HP.",
    price: 250,

  },

  {
    id: "bacta-autoinjector",
    name: "Bacta Autoinjector",
    category: "Medical",
    description: "Heals 4d4+4 HP.",
    price: 750,

  },

  {
    id: "stim-injector",
    name: "Stim Injector",
    category: "Medical",
    description:
      "Heal 1d6 HP and gain an additional 10ft of movement and an additional Bonus Action for five turns. Each turn after the first, take 1d6 damage.",
    price: 1500,

  },

  {
    id: "medical-kit",
    name: "Medical Kit",
    category: "Medical",
    description:
      "A medical kit containing basic first aid supplies. Grants Advantage on Medicine checks.",
    price: 500,

  },

  // ── Grenades ─────────────────────────────────────────────────────────────
  {
    id: "thermal-detonator",
    name: "Thermal Detonator",
    category: "Grenade",
    description:
      "Deals 2d6+2 damage in a 10ft area.",
    price: 1250,

  },

  {
    id: "concussion-grenade",
    name: "Concussion Grenade",
    category: "Grenade",
    description:
      "Deals 2d4 damage in a 10ft area. Propels all hit targets 5ft away from the grenade.",
    price: 500,

  },

  {
    id: "ion-grenade",
    name: "Ion Grenade",
    category: "Grenade",
    description:
      "Deals 1d6 damage in a 10ft area. Deals double damage to Shields and droids.",
    price: 750,

  },

  {
    id: "incendiary-grenade",
    name: "Incendiary Grenade",
    category: "Grenade",
    description:
      "Creates a 10ft-radius patch of fire that lasts for 3 turns. Creatures in the fire take 1d6 damage.",
    price: 750,

  },

  {
    id: "smoke-grenade",
    name: "Smoke Grenade",
    category: "Grenade",
    description:
      "Creates a 10ft-radius smoke cloud that lasts for one turn. Normal vision is obscured, but advanced sensors are unaffected.",
    price: 250,

  },

  // ── Gear & Tools ─────────────────────────────────────────────────────────
  {
    id: "mechanic-kit",
    name: "Mechanic's Kit",
    category: "Tool",
    description:
      "A kit full of tools. Grants Advantage on Technology rolls to repair mechanical devices.",
    price: 2500,

  },

  {
    id: "thiefs-kit",
    name: "Thief's Kit",
    category: "Tool",
    description:
      "A kit full of lockpicks, shims, and all other devices needed to break into places. Grants Advantage on Sleight of Hand rolls to break into physically locked places.",
    price: 2500,

  },

  {
    id: "forgery-kit",
    name: "Forgery Kit",
    category: "Tool",
    description:
      "A kit full of makeup, wigs, and all other necessities for disguises. Grants Advantage on Deception checks to maintain a disguise.",
    price: 2500,

  },

  {
    id: "nvgs",
    name: "NVGs",
	category: "Tool",
    description: "Gain 60ft of Darkvision.",
    price: 2000,
  },
  
  {
    id: "rebreather",
    name: "Rebreather",
	category: "Tool",
    description:
      "Gain the ability to breathe in low or no-oxygen environments, including underwater and in space.",
	  price: 1500,
  },
  {
    id: "motion-sensor",
    name: "Motion Sensor",
    category: "Tool",
    description:
      "A motion sensor capable of detecting any motion within 30ft. Does not see through walls, and lasts for 8 hours once placed. May be configured for remote or direct warning.",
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
    description:
      "A small, hand-sized holoprojector capable of configuration to display data or images in a 1ft cube.",
    price: 3000,

  },

  {
    id: "personal-locator-beacon",
    name: "Personal Locator Beacon",
    category: "Tool",
    description:
      "A locator beacon visible on all emergency comm systems, capable of broadcasting your location for 50 miles in all directions, including up.",
    price: 1200,

  },

  {
    id: "commlink",
    name: "Commlink",
    category: "Tool",
    description:
      "An earpiece capable of communication with other tuned-in comms systems. It may only transmit up to 25mi away, but more powerful transmitters may be received by it further, depending on the transmitter.",
    price: 1000,

  },

  {
    id: "firestarter",
    name: "Firestarter",
    category: "Tool",
    description:
      "A small tinderbox capable of lighting small fires on appropriate material.",
    price: 100,

  },

  {
    id: "binoculars",
    name: "Binoculars",
    category: "Tool",
    description: "Binoculars capable of 5x zoom.",
    price: 500,

  },

  {
    id: "flashlight",
    name: "Flashlight",
    category: "Tool",
    description: "Capable of creating a 30ft cone of light.",
    price: 300,

  },

  {
    id: "fibercord",
    name: "Fibercord (50ft)",
    category: "Tool",
    description:
      "50ft of fibercord rope. May be ripped with a DC 17 Strength check.",
    price: 300,

  },

  {
    id: "handcuffs",
    name: "Handcuffs",
    category: "Tool",
    description:
      "Metal handcuffs capable of holding two limbs together. May be broken with a DC 19 Strength check.",
    price: 500,

  },

  {
    id: "signal-flare",
    name: "Signal Flare",
    category: "Tool",
    description:
      "A flare that shoots up 50ft, creating a flare visible for up to five miles away.",
    price: 250,

  },

  // ── Survival & Misc ───────────────────────────────────────────────────────
  {
    id: "thermal-cloak",
    name: "Thermal Cloak",
    category: "Survival",
    description:
      "An insulated, heated cloak capable of keeping warm in extreme cold.",
    price: 800,

  },

  {
    id: "emergency-raft",
    name: "Emergency Raft",
    category: "Survival",
    description:
      "An inflatable raft capable of holding four people. This raft has 5 HP, but autoinflates.",
    price: 1200,

  },

  {
    id: "anti-grav-chute",
    name: "Anti-Grav Chute",
    category: "Survival",
    description:
      "A backpack-sized safety device allowing for the complete elimination of falling damage, no matter the height. May only be used once.",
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
    name: "Goggles",
    category: "Survival",
    description:
      "Basic plastic goggles capable of keeping most things out of your eyes.",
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
    description:
      "Illicit stimulants, highly prized on the black market.",
    price: 1000,

  },

];
