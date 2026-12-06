export interface Skill {
  name: string;
  ability: string;
  description: string;
  specialRule?: string;
}

export const skills: Skill[] = [
  {
    name: "Athletics",
    ability: "Strength",
    description: "Covers physical feats of strength, athleticism, and bodily control, including climbing, jumping, swimming, vaulting over obstacles, landing safely, maintaining balance during strenuous movement, grappling, and other physically demanding activities.",
  },
  {
    name: "Deception",
    ability: "Charisma",
    description: "Covers convincingly hiding the truth through lies, misdirection, disguise, or similar methods.",
  },
  {
    name: "Insight",
    ability: "Wisdom",
    description: "Covers reading a creature's intentions, detecting deception, and anticipating behavior.",
  },
  {
    name: "Intimidation",
    ability: "Charisma",
    description: "Covers influencing others through threats, hostile actions, or displays of force.",
  },
  {
    name: "Investigation",
    ability: "Intelligence",
    description: "Covers searching for clues and drawing conclusions from available evidence.",
  },
  {
    name: "Lore",
    ability: "Intelligence",
    description: "Covers knowledge of history, legends, cultures, organizations, and the wider lore of the galaxy.",
  },
  {
    name: "Medicine",
    ability: "Wisdom",
    description: "Covers stabilizing the dying, diagnosing illness or injury, and applying medical treatment.",
  },
  {
    name: "Perception",
    ability: "Intelligence",
    description: "Covers noticing details in your environment through your senses, including hidden creatures, distant sounds, and subtle changes.",
  },
  {
    name: "Performance",
    ability: "Charisma",
    description: "Covers entertaining an audience through music, dance, acting, storytelling, or other performances.",
  },
  {
    name: "Persuasion",
    ability: "Charisma",
    description: "Covers influencing others through tact, reason, social grace, or good faith.",
  },
  {
    name: "Piloting",
    ability: "Dexterity",
    description: "Covers operating vehicles and starships, including navigation, evasive maneuvers, combat flying, and maneuvering through hazardous environments such as asteroid fields.",
  },
  {
    name: "Sleight of Hand",
    ability: "Dexterity",
    description: "Covers tasks requiring manual dexterity, including picking pockets, planting items, and concealing objects.",
  },
  {
    name: "Stealth",
    ability: "Dexterity",
    description: "Covers concealing yourself, slipping past observers, and moving quietly.",
  },
  {
    name: "Survival",
    ability: "Wisdom",
    description: "Covers tracking, hunting, navigation through wilderness, predicting weather, and avoiding natural hazards.",
  },
  {
    name: "Technology",
    ability: "Intelligence",
    description: "Covers operating, repairing, and hacking technological devices, from slicing computer systems to jury-rigging machinery.",
  },
  {
    name: "Animal Handling",
    ability: "Wisdom",
    description: "Covers calming, controlling, and understanding animals and mounts.",
  },
];
