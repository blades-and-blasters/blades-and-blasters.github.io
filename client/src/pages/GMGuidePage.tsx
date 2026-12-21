import GuidePage from "@/components/GuidePage";
import { gmGuide } from "@/lib/gameData";

export default function GMGuidePage() {
  return <GuidePage title="GM Guide" audience="GAME MASTER" chapters={gmGuide}
    description="Guidance for constructing operations, designing tactical encounters, managing the economy, and running Blades & Blasters."
    relatedLinks={[{ href: "/quick-reference?audience=gm", label: "GM Quick Reference" }]}
    links={{ "rewards-and-economy": [{ href: "/galactic-sector-tracker", label: "Galactic Sector Tracker" }, { href: "/planet-generator", label: "Planet Generator" }, { href: "/faction-tracker", label: "Faction Tracker" }, { href: "/merchant-generator", label: "Merchant Generator" }], "building-encounters": [{ href: "/encounter-calculator", label: "Open Encounter Calculator" }] }} />;
}
