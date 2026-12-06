export type ClassAccent =
  | "blue"
  | "teal"
  | "red"
  | "amber"
  | "green"
  | "orange"
  | "cyan"
  | "yellow"
  | "purple"
  | "pink";

export interface ClassResource {
  name: string;
  description: string;
  maxValue?: number | string;
  recharge?: string;
}

export interface LevelFeature {
  level: number;
  name: string;
  description: string;
  type?: "passive" | "active" | "asi" | "subclass" | "resource";
  actionType?: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  saveType?: string;
  duration?: string;
  trigger?: string;
  target?: string;
}

export interface MutagenicAbility {
  id: string;
  name: string;
  description: string;
  overload: string;
}

export interface SniperGadget {
  id: string;
  name: string;
  slots: number;
  uses?: number;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
}

export interface OperativeGadget {
  id: string;
  name: string;
  slots: number;
  uses?: string;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
}

export interface CommandoShot {
  id: string;
  name: string;
  cost: string;
  description: string;
  overcharge?: string;
}

export interface VanguardAbility {
  id: string;
  name: string;
  cost: string;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
  overcharge?: string;
}

export interface ScoundrelPresent {
  id: string;
  name: string;
  cost: string;
  description: string;
}

export interface MercenaryAbility {
  id: string;
  name: string;
  heatCost: number;
  description: string;
  tier50?: string;
  tier70?: string;
  noAction?: boolean;
}

export interface DroidChassis {
  id: string;
  name: string;
  hitDie: string;
  ac: number;
  size: string;
  movement: string;
  proficiency: string;
  stats: { str: number; dex: number; con: number; int: number; wis: number; cha: number };
}

export interface Subclass {
  id: string;
  name: string;
  parentClass: string;
  description: string;
  playstyle?: string;
  chooseIf?: string;
  classResource?: ClassResource;
  features: LevelFeature[];
  /** Optional pool of selectable abilities (e.g. Alchemist mutagenic abilities) */
  mutagenicAbilities?: MutagenicAbility[];
  /** Sniper-exclusive gadgets with action economy */
  sniperGadgets?: SniperGadget[];
  /** Operative-exclusive gadgets with action economy */
  operativeGadgets?: OperativeGadget[];
  /** Commando selectable shots */
  commandoShots?: CommandoShot[];
  /** Vanguard selectable abilities */
  vanguardAbilities?: VanguardAbility[];
  /** Scoundrel selectable presents */
  scoundrelPresents?: ScoundrelPresent[];
  /** Mercenary selectable arsenal abilities */
  mercenaryAbilities?: MercenaryAbility[];
  /** Powertech droid chassis options */
  droidChassis?: DroidChassis[];
  /** Marauder selectable Channel Hatred abilities */
  marauderAbilities?: MarauderAbility[];
  /** Juggernaut selectable Channel Hatred abilities */
  juggernautAbilities?: JuggernautAbility[];
}

export interface MarauderAbility {
  id: string;
  name: string;
  rageCost: number;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
  overcharge?: string;
}

export interface JuggernautAbility {
  id: string;
  name: string;
  rageCost: number;
  actionType: "Action" | "Bonus Action" | "Reaction" | "Free Action";
  description: string;
  overcharge?: string;
}

export interface CharacterClass {
  id: string;
  name: string;
  accent: ClassAccent;
  tagline: string;
  description: string;
  playstyle?: string;
  hitDie: string;
  armorProficiencies: string[];
  weaponProficiencies: string[];
  savingThrows: string[];
  skills: {
    choose: number;
    from: string[];
  };
  spellcastingAbility?: string;
  resources: ClassResource[];
  features: LevelFeature[];
  subclasses: Subclass[];
}
