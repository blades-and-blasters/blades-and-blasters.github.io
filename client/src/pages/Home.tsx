import { glossary } from "@/lib/glossary";
import { pregeneratedCharacters } from "@/lib/pregeneratedCharacters";
// =============================================================================
// Home.tsx — Blades & Blasters landing / dashboard
// =============================================================================
import { Link } from "wouter";
import {
  Swords,
  Zap,
  Wrench,
  BookOpen,
  ChevronRight,
  Sword,
  Package,
  Shield as ShieldIcon,
  Star,
  GitBranch, Skull, UserPlus,
  Rocket,
  Crosshair,
  FileDown,
  ScrollText,
} from "lucide-react";
import { classes, forceAbilities, gadgets, skills, talentTrees, ships, speeders, enemies, gmGuide, playerGuide, lightsaberStances, fightingStyles } from "@/lib/gameData";
import { accentColorMap } from "@/lib/gameData";
import { cn } from "@/lib/utils";
import { navigationGroups } from "@/lib/navigation";
import { PortalLink } from "@/components/SitePrimitives";
import { changelog } from "@/lib/gameData";
const sections = [
  {label:"Choose a Class", href:"/choose-a-class", icon:<Swords size={22}/>, count:classes.length, description:"Compare classes, resources and subclass playstyles.", accent:"text-blue-400",border:"border-blue-400/30",bg:"bg-blue-400/5"},
  {label:"Equipment Comparison", href:"/equipment-comparison", icon:<Wrench size={22}/>, count:null, description:"Compare weapons and armor side by side using their base statistics.", accent:"text-cyan-400",border:"border-cyan-400/30",bg:"bg-cyan-400/5"},
  {
    label: "Quick Reference", href: "/quick-reference", icon: <BookOpen size={22} />,
    count: null,
    description: "Look up combat, conditions, equipment, skills and class resource recovery during play.",
    accent: "text-teal-400", border: "border-teal-400/30", bg: "bg-teal-400/5",
  },
  {
    label: "GM Quick Reference", href: "/gm-quick-reference", icon: <BookOpen size={22} />,
    count: null,
    description: "Encounter budgets, enemy traits, structural damage and between-encounter tracking at a glance.",
    accent: "text-amber-400", border: "border-amber-400/30", bg: "bg-amber-400/5",
  },
  {
    label: "Player Guide", href: "/player-guide", icon: <BookOpen size={22} />,
    count: playerGuide.length, countLabel: "chapters",
    description: "Practical advice on Cover, grenades, teamwork, recovery and completing operations.",
    accent: "text-teal-400", border: "border-teal-400/30", bg: "bg-teal-400/5",
  },
  {
    label: "Coming from 5e?", href: "/coming-from-5e", icon: <BookOpen size={22} />,
    count: null,
    description: "Learn what works differently from D&D or SW5e before playing.",
    accent: "text-blue-400", border: "border-blue-400/30", bg: "bg-blue-400/5",
  },
  {
    label: "Changelog", href: "/changelog", icon: <ScrollText size={22} />,
    count: null,
    description: "Follow rules and website updates by version.",
    accent: "text-sky-400", border: "border-sky-400/30", bg: "bg-sky-400/5",
  },
  {
    label: "Classes",
    href: "/classes",
    icon: <Swords size={22} />,
    count: classes.length,
    description: "Base classes with unique resources, features, and subclass paths.",
    accent: "text-blue-400",
    border: "border-blue-400/30",
    bg: "bg-blue-400/5",
  },
  {
    label: "Styles",
    href: "/stances",
    icon: <ShieldIcon size={22} />,
    count: lightsaberStances.length + fightingStyles.length,
    description: "Lightsaber stances and fighting styles for martial and Force-sensitive characters.",
    accent: "text-teal-400",
    border: "border-teal-400/30",
    bg: "bg-teal-400/5",
  },
  {
    label: "Force Abilities",
    href: "/force-abilities",
    icon: <Zap size={22} />,
    count: forceAbilities.length,
    description: "Force powers available to Jedi Knights and Jedi Consulars.",
    accent: "text-violet-400",
    border: "border-violet-400/30",
    bg: "bg-violet-400/5",
  },
  {
    label: "Weapons",
    href: "/weapons",
    icon: <Sword size={22} />,
    count: null,
    description: "Lightsabers, blasters, vibroweapons, weapon properties and Modifications.",
    accent: "text-sky-400",
    border: "border-sky-400/30",
    bg: "bg-sky-400/5",
  },
  {
    label: "Armor",
    href: "/armor",
    icon: <ShieldIcon size={22} />,
    count: null,
    description: "Light, medium, and heavy armor with AC values and properties.",
    accent: "text-orange-400",
    border: "border-orange-400/30",
    bg: "bg-orange-400/5",
  },
  {
    label: "Configuration Calculator",
    href: "/configuration-calculator",
    icon: <Wrench size={22} />,
    count: null,
    description: "Configure weapons, armor, speeders and starships; check slots, costs and effects.",
    accent: "text-amber-400",
    border: "border-amber-400/30",
    bg: "bg-amber-400/5",
  },
  {
    label: "Items",
    href: "/items",
    icon: <Package size={22} />,
    count: null,
    description: "Consumables, tools, survival gear, clothing, and more.",
    accent: "text-cyan-400",
    border: "border-cyan-400/30",
    bg: "bg-cyan-400/5",
  },
  {
    label: "Gadgets",
    href: "/gadgets",
    icon: <Wrench size={22} />,
    count: gadgets.length,
    description: "Technology items available to Agents, Bounty Hunters, and Troopers.",
    accent: "text-amber-400",
    border: "border-amber-400/30",
    bg: "bg-amber-400/5",
  },
  {
    label: "Skills",
    href: "/skills",
    icon: <Star size={22} />,
    count: skills.length,
    description: "All skills and their governing ability scores.",
    accent: "text-green-400",
    border: "border-green-400/30",
    bg: "bg-green-400/5",
  },
  {
    label: "Talent Trees",
    href: "/talent-trees",
    icon: <GitBranch size={22} />,
    count: talentTrees.length,
    description: "Tiered specialisation paths — gain a Talent Point alongside each Ability Score Improvement.",
    accent: "text-purple-400",
    border: "border-purple-400/30",
    bg: "bg-purple-400/5",
  },
  {
    label: "Enemies",
    href: "/enemies",
    icon: <Skull size={22} />,
    count: enemies.length,
    description: "Enemy stat blocks organized by faction — Droids, Clones, Empire, Rebels, and Force Users.",
    accent: "text-red-400",
    border: "border-red-400/30",
    bg: "bg-red-400/5",
  },
  { label: "Operation Planner", href: "/operation-planner", icon: <GitBranch size={22} />, count: null, description: "Prepare open-ended operations, opportunities, objectives, locations and clocks.", accent: "text-red-400", border: "border-red-400/30", bg: "bg-red-400/5" },
  {
    label: "Encounter Calculator",
    href: "/encounter-calculator",
    icon: <Crosshair size={22} />,
    count: null,
    description: "Build enemy rosters with a party-level Encounter Point budget.",
    accent: "text-red-400",
    border: "border-red-400/30",
    bg: "bg-red-400/5",
  },
  {
    label: "Character Creation",
    href: "/character-creation",
    icon: <UserPlus size={22} />,
    count: null,
    description: "Step-by-step guide to building a new character.",
    accent: "text-blue-400",
    border: "border-blue-400/30",
    bg: "bg-blue-400/5",
  },
  {
    label: "Pregenerated Characters",
    href: "/pregenerated-characters",
    icon: <UserPlus size={22} />,
    count: pregeneratedCharacters.length,
    countLabel: "characters",
    description: "Ready-to-play Level 5 examples for every subclass, with printable sheets and full ability references.",
    accent: "text-blue-400",
    border: "border-blue-400/30",
    bg: "bg-blue-400/5",
  },
  {
    label: "Speeders",
    href: "/speeders",
    icon: <Package size={22} />,
    count: speeders.length,
    countLabel: "chassis",
    description: "Ground transportation, vehicle Modules, travel and destruction rules.",
    accent: "text-cyan-400",
    border: "border-cyan-400/30",
    bg: "bg-cyan-400/5",
  },
  {
    label: "Ships",
    href: "/ships",
    icon: <Rocket size={22} />,
    count: ships.length,
    description: "Starship classes, modules, systems criticals, and supplies rules.",
    accent: "text-sky-400",
    border: "border-sky-400/30",
    bg: "bg-sky-400/5",
  },
  {
    label: "Templates",
    href: "/templates",
    icon: <FileDown size={22} />,
    count: 2,
    description: "Printable PDF sheets — character sheet and ship sheet.",
    accent: "text-amber-400",
    border: "border-amber-400/30",
    bg: "bg-amber-400/5",
  },
  {
    label: "Rules",
    href: "/rules",
    icon: <BookOpen size={22} />,
    count: null,
    description: "Special rules, errata, and core mechanics of the system.",
    accent: "text-rose-400",
    border: "border-rose-400/30",
    bg: "bg-rose-400/5",
  },
  {
    label: "Rules Glossary",
    href: "/glossary",
    icon: <BookOpen size={22} />,
    count: glossary.length,
    countLabel: "terms",
    description: "Search mechanical terms, conditions, weapon properties, and named abilities.",
    accent: "text-rose-400",
    border: "border-rose-400/30",
    bg: "bg-rose-400/5",
  },
  {
    label: "GM Guide",
    href: "/gm-guide",
    icon: <BookOpen size={22} />,
    count: gmGuide.length,
    countLabel: "chapters",
    description: "Guidance for Game Masters on operations, encounters, battlefields, rewards, attrition, and starship combat.",
    accent: "text-amber-400",
    border: "border-amber-400/30",
    bg: "bg-amber-400/5",
  },
];
export default function Home() {
  return (
    <div className="bb-page bb-home">
      {/* Header */}
      <div className="bb-hero mb-8 bb-cinematic">
        <div className="bb-kicker mb-3">TACTICAL TABLETOP ROLEPLAYING · v{changelog[0].version}</div>
        <h1 className="bb-hero-title">
          Blades &amp; Blasters
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
          A comprehensive reference for classes, abilities, gadgets, and game mechanics for this fanmade Star Wars game.
          Start with the Player Guide, build a character, or browse the reference sections below.
        </p>
        <div className="flex flex-wrap gap-3 mt-6"><Link href="/getting-started" className="bb-primary">Get Started <ChevronRight size={16}/></Link><Link href="/choose-a-class" className="bb-secondary">Explore Classes</Link></div>
        <div className="grid grid-cols-3 gap-2 mt-8 max-w-xl">{[[classes.length,"Classes"],[classes.reduce((sum,c)=>sum+c.subclasses.length,0),"Subclasses"],[Math.max(...classes.flatMap(c=>c.features.map(f=>f.level))),"Character Levels"]].map(([n,label])=><div key={label} className="bb-metric"><span className="bb-number">{n}</span><span className="text-xs text-muted-foreground block">{label}</span></div>)}</div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 mb-10">
        <PortalLink href="/character-creation" title="Create a Character" description="Build a character or choose a pregen." icon={<UserPlus size={24}/>}/>
        <PortalLink href="/player-guide" title="Learn to Play" description="Tactical combat, teamwork and resource management." icon={<BookOpen size={24}/>}/>
        <PortalLink href="/gm-guide" title="Run an Operation" description="Plan objectives, opposition and battlefields." icon={<Crosshair size={24}/>}/>
        <PortalLink href="/templates" title="Resources & Downloads" description="Printable character and ship sheets." icon={<FileDown size={24}/>}/>
      </div>
      <div className="flex flex-wrap gap-4 mb-10 text-sm"><Link href="/quick-reference" className="text-primary hover:underline">Player Quick Reference →</Link><Link href="/gm-quick-reference" className="text-primary hover:underline">GM Quick Reference →</Link><Link href="/search" className="text-primary hover:underline">Search all rules →</Link><a href="/reference/bb-quick-reference-draft.pdf" download className="text-primary hover:underline">Printable reference PDF →</a></div>
      <h2 className="bb-section-title mb-6">Explore the full rulebook</h2>
      {/* Section groups use the same order as the sidebar. */}
      {navigationGroups.map((group) => (
      <section key={group.id} className="mb-10" aria-labelledby={`home-${group.id}`}>
        <h2 id={`home-${group.id}`} className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "Rajdhani, sans-serif" }}>
          {group.label}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {group.hrefs.flatMap((href) => sections.filter((section) => section.href === href)).map((section) => (
            <Link key={section.href} href={section.href} className="h-full">
              <div
                className={cn(
                  "bb-directory-card glass-card rounded-lg p-5 cursor-pointer transition-all duration-150 hover:scale-[1.01] group h-full flex flex-col",
                  section.border,
                  section.bg
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={cn("p-2 rounded-md bg-card", section.accent)}>
                    {section.icon}
                  </div>
                  {section.count !== null && section.count !== undefined ? (
                    <span className="text-xs text-muted-foreground mono">
                      {section.count} {section.countLabel ?? "entries"}
                    </span>
                  ) : (
                    <span className="text-xs text-transparent select-none mono">0 entries</span>
                  )}
                </div>
                <div className={cn("font-bold text-base mb-1", section.accent)} style={{ fontFamily: "Rajdhani, sans-serif" }}>
                  {section.label}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {section.description}
                </p>
                <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                  <span>Browse</span>
                  <ChevronRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
        {group.id === "character" && (
          <div>
          {/* Class quick-access */}
      <div className="mt-6">
        <h3 className="text-lg font-bold text-foreground mb-4" style={{ fontFamily: "Rajdhani, sans-serif" }}>
          Class Quick Access
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {classes.map((cls) => {
            const colors = accentColorMap[cls.accent];
            return (
              <Link key={cls.id} href={`/classes/${cls.id}`}>
                <div
                  data-class-theme={cls.id}
                  className={cn(
                    "bb-class-card glass-card rounded-lg p-4 cursor-pointer transition-all duration-150 hover:scale-[1.02] group",
                    `border-l-4 ${colors.border}`,
                    `hover:${colors.bgMuted}`
                  )}
                >
                  <div className={cn("text-sm font-bold mb-1", colors.text)} style={{ fontFamily: "Rajdhani, sans-serif" }}>
                    {cls.name}
                  </div>
                  <div className="text-xs text-muted-foreground leading-snug ">
                    {cls.tagline}
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <span className={cn("ability-tag text-[10px]", colors.badge)}>
                      {cls.hitDie}
                    </span>
                    <span className={cn("ability-tag text-[10px]", colors.badge)}>
                      {cls.subclasses.length} subclasses
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
          </div>
        )}
      </section>
      ))}

    </div>
  );
}
