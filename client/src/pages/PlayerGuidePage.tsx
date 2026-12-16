import GuidePage from "@/components/GuidePage";
import SubclassGuides from "@/components/SubclassGuides";
import { playerGuide } from "@/lib/gameData";

export default function PlayerGuidePage() {
  return <GuidePage title="Player Guide" audience="PLAYER" chapters={playerGuide}
    description="Practical advice for surviving firefights, working as a team and completing operations. These are suggestions, not additional rules."
    relatedLinks={[{ href: "/quick-reference", label: "Player Quick Reference" }]}
    chapterContent={{ "subclass-guides": <SubclassGuides /> }}
    links={{
      "before-the-operation": [{ href: "/character-creation", label: "Character Creation" }, { href: "/pregenerated-characters", label: "Pregenerated Characters" }, { href: "/configuration-calculator", label: "Configuration Calculator" }],
      "positioning-and-cover": [{ href: "/rules", label: "Combat Rules" }],
      "weapons-and-consumables": [{ href: "/weapons", label: "Weapons" }, { href: "/items", label: "Items" }, { href: "/gadgets", label: "Gadgets" }],
      "fight-as-a-team": [{ href: "/rules", label: "Core Rules" }, { href: "/environmental-hazards", label: "Environmental Hazards" }],
      "resources-and-recovery": [{ href: "/classes", label: "Classes" }, { href: "/rules", label: "Rules" }],
    }} />;
}
