import GuidePage from "@/components/GuidePage";
import { gmGuide } from "@/lib/gameData";

export default function GMGuidePage() {
  return <GuidePage title="GM Guide" audience="GAME MASTER" chapters={gmGuide}
    description="Guidance for building the galaxy, preparing operations, designing enemies and tactical encounters, managing the economy, and running Blades & Blasters."
    relatedLinks={[{ href: "/quick-reference?audience=gm", label: "GM Quick Reference" }]}
    links={{
      "sectors-and-planets": [{ href: "/galactic-sector-tracker", label: "Galactic Sector Tracker" }, { href: "/planet-generator", label: "Planet Generator" }, { href: "/environmental-hazards", label: "Environmental Hazards" }],
      "tracking-factions": [{ href: "/faction-tracker", label: "Faction Tracker" }, { href: "/galactic-sector-tracker", label: "Galactic Sector Tracker" }, { href: "/operation-planner", label: "Operation Planner" }],
      "running-merchants": [{ href: "/merchant-generator", label: "Merchant Generator" }, { href: "/planet-generator", label: "Planet Generator" }, { href: "/gm-guide?chapter=rewards-and-economy", label: "Rewards & Economy" }],
      "designing-operations": [{ href: "/operation-planner", label: "Operation Planner" }, { href: "/operation-planner?tab=dossier", label: "Intelligence Dossier" }],
      "creating-new-enemies": [{ href: "/enemies", label: "Bestiary & Traits" }, { href: "/rules", label: "Core Rules & Conditions" }, { href: "/encounter-calculator", label: "Encounter Calculator" }, { href: "/operation-planner", label: "Operation Planner" }],
      "running-starship-combat": [{ href: "/ships", label: "Starship Rules" }, { href: "/environmental-hazards#starship-hazards", label: "Spaceflight Hazards" }],
      "rewards-and-economy": [{ href: "/galactic-sector-tracker", label: "Galactic Sector Tracker" }, { href: "/planet-generator", label: "Planet Generator" }, { href: "/faction-tracker", label: "Faction Tracker" }, { href: "/merchant-generator", label: "Merchant Generator" }], "building-encounters": [{ href: "/encounter-calculator", label: "Open Encounter Calculator" }] }} />;
}
