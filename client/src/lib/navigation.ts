// Main navigation and home dashboard share the same groups. Legacy URLs remain routable.
export const navigationGroups = [
  { id: "player", label: "Rules & Player Guides", hrefs: ["/rules", "/quick-reference", "/environmental-hazards", "/player-guide"] },
  { id: "character", label: "Character & Abilities", hrefs: ["/character-creation", "/character-workshop", "/classes", "/pregenerated-characters", "/stances", "/force-abilities", "/gadgets"] },
  { id: "equipment", label: "Equipment", hrefs: ["/weapons", "/armor", "/items", "/configuration-calculator"] },
  { id: "vehicles", label: "Vehicles & Starships", hrefs: ["/speeders", "/ships"] },
  { id: "gm", label: "GM Tools", hrefs: ["/gm-guide", "/enemies", "/encounter-calculator", "/merchant-generator", "/galactic-sector-tracker", "/planet-generator", "/faction-tracker", "/operation-planner"] },
  { id: "site", label: "Site", hrefs: ["/changelog"] },
];
