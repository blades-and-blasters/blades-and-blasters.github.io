export interface Gadget {
  id: string;
  name: string;
  slots: number;
  uses: string;
  description: string;
  tags: string[];
  actionType?: "Action" | "Bonus Action" | "Reaction" | "Free Action" | "Passive";
  saveType?: string;
  area?: string;
  duration?: string;
}

export const gadgets: Gadget[] = [
  {
    id: "flamethrower",
    name: "Flamethrower",
    slots: 1,
    uses: "2 uses",
    description:
      "Create a 10ft diameter patch of fire on the ground or a 20x5ft wall within 60ft of you, lasting five turns. An enemy starting its turn in the fire or passing through it takes 3d6 damage, at most once per turn.",
    tags: ["Damage", "Area"],
    actionType: "Action",
  },
  {
    id: "remote-bomb",
    name: "Remote Bomb",
    slots: 3,
    uses: "1 use",
    description: "Plant a bomb that becomes armed after 20 seconds. Once armed, you may detonate it at any time while within comms range or set a timer. Creatures in the blast make a Dexterity saving throw for half damage.",
    tags: ["Damage", "Area"],
    actionType: "Action",
  },
  {
    id: "auto-hacking-device",
    name: "Auto-Hacking Device",
    slots: 1,
    uses: "Unlimited",
    description:
      "Gain Advantage on all Technology rolls to hack devices.",
    tags: ["Utility", "Technology"],
    actionType: "Bonus Action",
  },
  {
    id: "jetpack",
    name: "Jetpack",
    slots: 2,
    uses: "3 uses",
    description: "Gain 45ft of flying speed for 1 round.",
    tags: ["Movement", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "micro-missile-launcher",
    name: "Micro-Missile Launcher",
    slots: 1,
    uses: "1 base (2/slot extra)",
    description: "Launch a micro-missile up to 60ft, dealing 2d6 damage in a 10ft radius. Targets may make a Dexterity saving throw for half damage.",
    tags: ["Damage", "Area"],
    actionType: "Bonus Action",
  },
  {
    id: "macro-missile-launcher",
    name: "Macro-Missile Launcher",
    slots: 2,
    uses: "1 base (1/slot extra)",
    description: "Launch a macro-missile up to 60ft, dealing 4d6 damage in a 15ft radius. Targets may make a Dexterity saving throw for half damage.",
    tags: ["Damage", "Area"],
    actionType: "Bonus Action",
  },
  {
    id: "quick-seal-paste",
    name: "Quick-Seal Paste",
    slots: 1,
    uses: "1 use",
    description:
      "Fill a 5x5ft cube with quick-seal paste of similar strength to duracrete. Falls apart after one day.",
    tags: ["Utility", "Construction"],
    actionType: "Bonus Action",
  },
  {
    id: "grappling-hook",
    name: "Grappling Hook",
    slots: 1,
    uses: "5 uses per Long Rest",
    description:
      "Choose a Large or smaller creature within 15ft. It makes a Strength saving throw; on failure, pull it adjacent to you. A creature larger than you has Advantage on this save. Alternatively, launch the hook up to 30ft to create a rope for climbing.",
    tags: ["Movement", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "holo-decoy",
    name: "Holo-Decoy",
    slots: 1,
    uses: "1 use",
    description:
      "Create a holographic clone of a person capable of limited action and noise generation (but not movement). Lasts 5 minutes.",
    tags: ["Illusion", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "web-launcher",
    name: "Web Launcher",
    slots: 1,
    uses: "1 use",
    description:
      "Launch a web at a point within 30ft, entangling all targets in a 10ft radius. Entangled targets cannot move until free. As an Action, a target may make a Strength saving throw to break free, or an ally may use Help to free it.",
    tags: ["Control", "Area"],
    actionType: "Bonus Action",
  },
  {
    id: "tracking-beacon",
    name: "Tracking Beacon",
    slots: 2,
    uses: "1 use",
    description:
      "Attach a tracking beacon to a target or vehicle. Can track them anywhere within a hundred parsecs.",
    tags: ["Utility", "Surveillance"],
    actionType: "Bonus Action",
  },
  {
    id: "enhanced-sensor-suite",
    name: "Enhanced Sensor Suite",
    slots: 2,
    uses: "30 min (2/slot extra)",
    description: "Gain 60ft of Darkvision, the ability to see through up to 20ft of walls within 60ft of you and through smoke, and Advantage on Perception checks for 30 minutes.",
    tags: ["Utility", "Vision", "Surveillance"],
    actionType: "Bonus Action",
  },
  {
    id: "ionic-pulsar",
    name: "Ionic Pulsar",
    slots: 3,
    uses: "1 use",
    description:
      "Throw a beacon up to 30ft. In a 15ft radius, deal 3d6 damage to all Droids unless they pass a Constitution saving throw. Destroy all non-hardened electronics in the area. The GM determines which electronics are hardened and how unattended objects are affected.",
    tags: ["Damage", "Anti-Droid", "Area"],
    actionType: "Bonus Action",
  },
  {
    id: "smoke-projector",
    name: "Smoke Projector",
    slots: 2,
    uses: "2 uses",
    description:
      "Create a 10x10ft cloud of multispectral smoke lasting six turns. Only an Enhanced Sensor Suite can see through it.",
    tags: ["Utility", "Concealment"],
    actionType: "Bonus Action",
  },
  {
    id: "breaching-charge",
    name: "Breaching Charge",
    slots: 2,
    uses: "1 use",
    description:
      "Explosively destroy up to 5ft of wall or door, dealing 2d6 damage to all enemies in a 20ft cone behind the charge.",
    tags: ["Damage", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "bio-signature-masker",
    name: "Bio-Signature Masker",
    slots: 1,
    uses: "30 min (2/slot extra)",
    description:
      "Gain the ability to mask your bio-signature, becoming invisible to bio-scans.",
    tags: ["Stealth", "Utility"],
    actionType: "Bonus Action",
  },
  {
    id: "repulsor-disc",
    name: "Repulsor Disc",
    slots: 1,
    uses: "1 use",
    description:
      "Gain the ability to lift a 1000lb object 5ft off the ground for one hour.",
    tags: ["Utility", "Telekinesis"],
    actionType: "Bonus Action",
  },
  {
    id: "miniature-cutting-torch",
    name: "Miniature Cutting Torch",
    slots: 1,
    uses: "5 uses",
    description:
      "Gain the ability to cut through fences, locks, and similarly-durable items over the course of thirty seconds.",
    tags: ["Utility", "Tool"],
    actionType: "Bonus Action",
  },
  {
    id: "signal-falsifier",
    name: "Signal Falsifier",
    slots: 1,
    uses: "1 use",
    description:
      "Gain the ability to spoof a known signal with an already-known message. In cases of substantial power mismatch, may require a signal booster.",
    tags: ["Utility", "Technology"],
    actionType: "Bonus Action",
  },
  {
    id: "jamming-beacon",
    name: "Jamming Beacon",
    slots: 2,
    uses: "2 uses",
    description:
      "Jam all comms and sensors within a 30ft radius.",
    tags: ["Utility", "Technology"],
    actionType: "Bonus Action",
  },
  {
    id: "phase-shift-lockpick",
    name: "Phase-Shift Lockpick",
    slots: 2,
    uses: "Unlimited",
    description:
      "Gain Advantage on Sleight of Hand rolls against physical locks.",
    tags: ["Utility", "Infiltration"],
    actionType: "Bonus Action",
  },
  {
    id: "slicer-spike",
    name: "Slicer Spike",
    slots: 2,
    uses: "1 use",
    description:
      "Place on a computer or data-carrying wire to give Advantage on Technology rolls to hack it, and allows for continued surveillance of the computer or wire for one week unless it is removed.",
    tags: ["Technology", "Surveillance"],
    actionType: "Bonus Action",
  },
  {
    id: "aural-dampener",
    name: "Aural Dampener",
    slots: 2,
    uses: "2 uses",
    description: "Silence all sound within a 30ft radius for five minutes.",
    tags: ["Utility", "Stealth"],
    actionType: "Bonus Action",
  },
  {
    id: "micro-tractor-beam",
    name: "Micro-Tractor Beam",
    slots: 1,
    uses: "3 uses",
    description: "Pull all objects weighing up to 20 lbs in a 15ft line toward you.",
    tags: ["Utility", "Telekinesis"],
    actionType: "Bonus Action",
  },
  {
    id: "carbonite-capsule",
    name: "Carbonite Capsule",
    slots: 2,
    uses: "1 use",
    description:
      "Throw a capsule 45ft, where it explodes into a 10ft radius cloud of freezing carbonite gas. Enemies take 1d8 damage and must pass a Strength saving throw or be Frozen for two turns. Breaking the ice with kinetic damage deals an additional 1d8 damage.",
    tags: ["Damage", "Control", "Area"],
    actionType: "Action",
  },
  {
    id: "mag-boots",
    name: "Mag-Boots",
    slots: 1,
    uses: "Unlimited",
    description:
      "Gain the ability to stick to any metal surface, no matter its angle.",
    tags: ["Movement", "Utility"],
    actionType: "Passive",
  },
  {
    id: "grenade-launcher",
    name: "Grenade Launcher",
    slots: 2,
    uses: "Unlimited (requires grenades)",
    description:
      "When you would throw or place a grenade or mine, you may launch it up to 120 feet. This uses the grenade's normal action cost.",
    tags: ["Weapon", "Area"],
    actionType: "Passive",
  },
  {
    id: "welding-kit",
    name: "Welding Kit",
    slots: 1,
    uses: "Three uses",
    description:
      "Gain the ability to weld man-sized doors and other similarly-sized things.",
    tags: ["Utility", "Tool"],
    actionType: "Bonus Action",
  },
  {
    id: "electromagnetic-attractor",
    name: "Electromagnetic Attractor",
    slots: 2,
    uses: "Unlimited",
    description:
      "Gain two electromagnetic attractors, each of which may be placed as an Action. As another action, they may be enabled or disabled. As long as they are within 45ft of each other, the two objects they are attached to will pull towards each other with 500lbs of force each. If you target an enemy with this, you must make a proficient Dexterity-based melee attack roll to successfully plant it.",
    tags: ["Utility", "Control"],
    actionType: "Action",
  },
];
