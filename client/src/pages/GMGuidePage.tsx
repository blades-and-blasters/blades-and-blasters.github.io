import GuidePage from "@/components/GuidePage";
import { gmGuide } from "@/lib/gameData";

export default function GMGuidePage() {
  return <GuidePage title="GM Guide" audience="GAME MASTER" chapters={gmGuide}
    description="Guidance for constructing operations, designing tactical encounters, managing the economy, and running Blades & Blasters."
    relatedLinks={[{ href: "/gm-quick-reference", label: "GM Quick Reference" }]}
    links={{ "building-encounters": [{ href: "/encounter-calculator", label: "Open Encounter Calculator" }] }} />;
}
