import type { Enemy } from "./game-data/enemies";

// Generator-only metadata. EP, traits, stat blocks and combat rules remain canonical.
export type EncounterRole = "infantry" | "heavy" | "specialist" | "support" | "elite" | "commander" | "vehicle";
const roles: Readonly<Record<string, EncounterRole>> = {
  "b1-battle-droid": "infantry",
  "b2-super-battle-droid": "heavy",
  "t1-tactical-droid": "commander",
  "bx-commando-droid": "specialist",
  "droideka": "heavy",
  "dwarf-spider-droid": "support",
  "magnaguard": "elite",
  "st-x-super-tactical-droid": "commander",
  "clone-trooper": "infantry",
  "clone-sergeant": "commander",
  "clone-heavy-gunner": "heavy",
  "clone-sharpshooter": "specialist",
  "clone-shieldbearer": "support",
  "clone-combat-engineer": "support",
  "arc-trooper": "elite",
  "clone-commando": "elite",
  "stormtrooper": "infantry",
  "stormtrooper-sergeant": "commander",
  "heavy-stormtrooper": "heavy",
  "imperial-probe-droid": "support",
  "at-rt": "vehicle",
  "at-dp": "vehicle",
  "tx-225-occupier": "vehicle",
  "death-trooper": "elite",
  "purge-trooper": "elite",
  "at-dt": "vehicle",
  "at-st": "vehicle",
  "imperial-inquisitor": "elite",
  "rebel-ambusher": "infantry",
  "rebel-pathfinder": "support",
  "rebel-marksman": "specialist",
  "rebel-rocketeer": "heavy",
  "rebel-grenadier": "specialist",
  "rebel-demolitionist": "specialist",
  "rebel-saboteur": "specialist",
  "rebel-heavy-gunner": "heavy",
  "rebel-field-medic": "support",
  "rebel-cell-commander": "commander",
  "rebel-specforce-operative": "elite",
  "womp-rat": "infantry",
  "gorger": "infantry",
  "nydak": "heavy",
  "mogu": "heavy",
  "skriton": "elite",
  "wampa": "elite",
  "vornskyr": "specialist",
  "gundark": "elite",
  "rancor": "elite",
  "gangster": "infantry",
  "veteran": "elite",
  "smasher": "heavy",
  "tagger": "specialist",
  "torch": "heavy",
  "saboteur": "support",
  "enforcer": "heavy",
  "cutthroat": "specialist",
  "mercenary": "elite",
  "underworld-executioner": "elite",
  "security-guard": "infantry",
  "patrol-droid": "specialist",
  "riot-officer": "support",
  "suppressor": "heavy",
  "detention-officer": "specialist",
  "security-technician": "support",
  "automated-security-turret": "support",
  "security-enforcer-droid": "heavy",
  "rapid-response-officer": "elite",
  "security-marshal": "commander",
  "sith-assassin": "elite",
  "jedi-knight-enemy": "elite",
};

export function encounterRole(enemy: Enemy): EncounterRole {
  if (enemy.traits.includes("Commander")) return "commander";
  if (enemy.traits.includes("Vehicle")) return "vehicle";
  return roles[enemy.id] ?? (enemy.traits.includes("Boss") || enemy.traits.includes("Commando") ? "elite" : "infantry");
}

interface FactionProfile {
  /** Preferred position between the fewest and most feasible enemies in Mixed mode. */
  mixedSize: number;
  infantryShare: number;
  commandSupport: number;
}
const defaultProfile: FactionProfile = { mixedSize: 0.4, infantryShare: 0.35, commandSupport: 2 };
const profiles: Readonly<Record<string, FactionProfile>> = {
  "Droid Forces": { mixedSize: 0.55, infantryShare: 0.6, commandSupport: 3 },
  "Clones": { mixedSize: 0.35, infantryShare: 0.35, commandSupport: 2 },
  "Galactic Empire": { mixedSize: 0.4, infantryShare: 0.4, commandSupport: 2 },
  "Rebel Alliance": { mixedSize: 0.35, infantryShare: 0.2, commandSupport: 2 },
  "Beasts": { mixedSize: 0.3, infantryShare: 0, commandSupport: 0 },
  "Criminals": { mixedSize: 0.48, infantryShare: 0.22, commandSupport: 0 },
  "Security Forces": { mixedSize: 0.4, infantryShare: 0.35, commandSupport: 2 },
  "Force Users": { mixedSize: 0.1, infantryShare: 0, commandSupport: 0 },
};
export function encounterProfile(faction: string): FactionProfile {
  return profiles[faction] ?? defaultProfile;
}
