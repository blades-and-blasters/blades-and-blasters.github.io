// =============================================================================
// Layout.tsx — Blades & Blasters sidebar layout
// Fixed left sidebar + scrollable main content area
// =============================================================================
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Swords,
  Zap,
  Wrench,
  BookOpen,
  Home,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Shield,
  Menu,
  Package,
  Sword,
  ScrollText,
  GitBranch, Skull, UserPlus,
  Rocket,
  Crosshair,
  FileDown, Search, Compass, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { navigationGroups } from "@/lib/navigation";
import { classes } from "@/lib/gameData";
import { readPreference, writePreference, isStringArray } from "@/lib/localPreferences";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}
const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: <Home size={18} /> },
  { label: "Getting Started", href: "/getting-started", icon: <Compass size={18} /> },
  { label: "Rules Search", href: "/search", icon: <Search size={18} /> },
  { label: "Player Guide", href: "/player-guide", icon: <BookOpen size={18} /> },
  { label: "Quick Reference", href: "/quick-reference", icon: <BookOpen size={18} /> },
  { label: "Classes", href: "/classes", icon: <Swords size={18} /> },
  { label: "Styles", href: "/stances", icon: <Shield size={18} /> },
  { label: "Force Abilities", href: "/force-abilities", icon: <Zap size={18} /> },
  { label: "Weapons", href: "/weapons", icon: <Sword size={18} /> },
  { label: "Armor", href: "/armor", icon: <Shield size={18} /> },
  { label: "Configuration Calculator", href: "/configuration-calculator", icon: <Wrench size={18} /> },
  { label: "Items", href: "/items", icon: <Package size={18} /> },
  { label: "Gadgets", href: "/gadgets", icon: <Wrench size={18} /> },
  { label: "Talent Trees", href: "/talent-trees", icon: <GitBranch size={18} /> },
  { label: "Enemies", href: "/enemies", icon: <Skull size={18} /> },
  { label: "Merchant Generator", href: "/merchant-generator", icon: <Package size={18} /> },
  { label: "Faction Tracker", href: "/faction-tracker", icon: <Compass size={18} /> },
  { label: "Planet Generator", href: "/planet-generator", icon: <Compass size={18} /> },
  { label: "Galactic Sector Tracker", href: "/galactic-sector-tracker", icon: <Compass size={18} /> },
  { label: "Operation Planner", href: "/operation-planner", icon: <GitBranch size={18} /> },
  { label: "Encounter Calculator", href: "/encounter-calculator", icon: <Crosshair size={18} /> },
  { label: "Character Workshop", href: "/character-workshop", icon: <UserPlus size={18} /> },
  { label: "Character Creation", href: "/character-creation", icon: <UserPlus size={18} /> },
  { label: "Pregenerated Characters", href: "/pregenerated-characters", icon: <UserPlus size={18} /> },
  { label: "Speeders", href: "/speeders", icon: <Package size={18} /> },
  { label: "Ships", href: "/ships", icon: <Rocket size={18} /> },
  { label: "Templates", href: "/templates", icon: <FileDown size={18} /> },
  { label: "Core Rules", href: "/rules", icon: <BookOpen size={18} /> },
  { label: "Environmental Hazards", href: "/environmental-hazards", icon: <BookOpen size={18} /> },
  { label: "GM Guide", href: "/gm-guide", icon: <BookOpen size={18} /> },
  { label: "Changelog", href: "/changelog", icon: <ScrollText size={18} /> },
];
interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [collapsed, setCollapsed] = useState(()=>readPreference("sidebarCollapsed", false, (v):v is boolean=>typeof v==="boolean"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [closedGroups, setClosedGroups] = useState<string[]>(()=>readPreference("closedGroups", [], isStringArray));
  const [location,navigate] = useLocation();
  const [query,setQuery] = useState("");
  useEffect(()=>writePreference("sidebarCollapsed", collapsed),[collapsed]);
  useEffect(()=>writePreference("closedGroups", closedGroups),[closedGroups]);
  useEffect(()=>{setMobileOpen(false);},[location]);
  useEffect(()=>{if(!mobileOpen)return;const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setMobileOpen(false);};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[mobileOpen]);
  function submitSearch(event: React.FormEvent<HTMLFormElement>){event.preventDefault();navigate(`/search?q=${encodeURIComponent(query.trim())}`);}
  const path=location.split("?")[0];
  const topPath=path==="/"?"/":`/${path.split("/")[1]}`;
  const topItem=navItems.find(item=>item.href===topPath);
  const [, ,classId,subId]=path.split("/");
  const cls=topPath==="/classes"?classes.find(c=>c.id===classId):undefined;
  const sub=cls?.subclasses.find(s=>s.id===subId);
  const breadcrumbGroup=navigationGroups.find(g=>g.hrefs.includes(topPath));

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location === href || location.startsWith(`${href}/`);
  };
  useEffect(() => {
    const group = navigationGroups.find((entry) => entry.hrefs.some((href) => location === href || location.startsWith(`${href}/`)));
    if (group) setClosedGroups((old) => old.filter((id) => id !== group.id));
  }, [location]);
  function renderItem(item: NavItem) {
    const active = isActive(item.href);
    return (
      <li key={item.href}>
        <Link href={item.href} title={item.label} aria-label={item.label}
          aria-current={active ? "page" : undefined}
          onClick={() => setMobileOpen(false)}
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-150 cursor-pointer select-none border",
            active ? "bg-primary/15 text-primary border-primary/30" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border-transparent"
          )}>
          <span className="shrink-0" aria-hidden="true">{item.icon}</span>
          {(!collapsed || mobileOpen) && <span className="font-medium truncate">{item.label}</span>}
        </Link>
      </li>
    );
  }
  return (
    <div className="bb-site flex min-h-screen bg-background">
      <a className="bb-skip-link" href="#main-content">Skip to main content</a>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      {/* Sidebar */}
      <aside id="site-sidebar"
        className={cn(
          "fixed top-0 left-0 z-50 h-full flex flex-col transition-all duration-200",
          "bg-sidebar border-r border-sidebar-border",
          collapsed && !mobileOpen ? "w-16" : "w-64",
          "lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo / Title */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border min-h-[64px]">
          <div className="w-8 h-8 rounded flex items-center justify-center bg-primary/20 border border-primary/40 shrink-0">
            <Swords size={16} className="text-primary" />
          </div>
          {(!collapsed || mobileOpen) && (
            <div className="overflow-hidden flex-1">
              <div className="text-sm font-bold text-foreground leading-tight font-[Rajdhani] tracking-wide uppercase">
                Blades &amp; Blasters
              </div>
            </div>
          )}
        </div>
        {mobileOpen && <button type="button" className="absolute right-2 top-3 lg:hidden bb-secondary" aria-label="Close navigation" onClick={()=>setMobileOpen(false)}><X size={18}/></button>}
        {/* Navigation */}
        <nav aria-label="Main navigation" className="flex-1 py-3 overflow-y-auto px-2">
          <ul className="space-y-1">
            {navItems.filter((item) => ["/", "/getting-started", "/search"].includes(item.href)).map(renderItem)}
          </ul>
          {navigationGroups.map((group) => {
            const items = group.hrefs.flatMap((href) => navItems.filter((item) => item.href === href));
            const containsActive = items.some((item) => isActive(item.href));
            const expanded = (collapsed && !mobileOpen) || !closedGroups.includes(group.id);
            return (
              <section key={group.id} className="mt-3 pt-3 border-t border-sidebar-border" aria-label={group.label}>
                {(!collapsed || mobileOpen) && (
                  <button type="button" aria-expanded={expanded} aria-controls={`nav-${group.id}`}
                    onClick={() => setClosedGroups((old) => old.includes(group.id) ? old.filter((id) => id !== group.id) : [...old, group.id])}
                    className={cn("flex w-full items-center justify-between gap-2 px-3 py-1.5 mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground", containsActive && "text-primary")}>
                    {group.label}
                    <ChevronDown size={14} className={cn("shrink-0 transition-transform", !expanded && "-rotate-90")} />
                  </button>
                )}
                <ul id={`nav-${group.id}`} hidden={!expanded} className="space-y-1">
                  {items.map(renderItem)}
                </ul>
              </section>
            );
          })}
        </nav>
        {/* Collapse toggle (desktop only) */}
        <div className="hidden lg:flex border-t border-sidebar-border p-2">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </aside>
      {/* Main content */}
      <div
        className={cn(
          "flex-1 min-w-0 flex flex-col min-h-screen transition-all duration-200",
          collapsed ? "lg:ml-16" : "lg:ml-64"
        )}
      >
        {/* Mobile top bar */}
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-border bg-card sticky top-0 z-30">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Open menu" aria-expanded={mobileOpen} aria-controls="site-sidebar"
          >
            <Menu size={20} />
          </button>
          <span className="font-bold text-foreground font-[Rajdhani] tracking-wide uppercase text-sm">
            Blades &amp; Blasters
          </span>
        </header>
        {/* Page content */}
        <div className="bb-topbar" aria-label="Page navigation">
          <nav aria-label="Breadcrumb" className="bb-crumbs"><Link href="/" className="hover:text-primary">Home</Link>{path!=="/"&&<>{breadcrumbGroup&&<><span aria-hidden="true">/</span><span>{breadcrumbGroup.label}</span></>}<span aria-hidden="true">/</span>{topItem&&<Link href={topPath} className="hover:text-primary">{topItem.label}</Link>}{cls&&<><span aria-hidden="true">/</span><Link href={`/classes/${cls.id}`} className="hover:text-primary">{cls.name}</Link></>}{sub&&<><span aria-hidden="true">/</span><span aria-current="page">{sub.name}</span></>}</>}</nav>
          <form onSubmit={submitSearch} className="bb-global-search" role="search"><Search size={16} className="shrink-0 text-muted-foreground"/><input aria-label="Search the site" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search rules…" type="search"/><button type="submit" className="text-sm font-semibold text-primary">Search</button></form>
        </div>
        <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 bb-main" data-class-theme={cls?.id} data-page-theme={topPath.slice(1)||"home"}>
          {location === "/character-creation" && (
            <div className="px-6 lg:px-8 pt-6 max-w-3xl">
              <Link href="/getting-started?guide=5e" className="glass-card rounded-lg border border-primary/30 p-4 flex items-center gap-3 text-primary hover:bg-primary/10 transition-colors">
                <BookOpen size={20} className="shrink-0" />
                <span className="flex-1"><span className="block font-semibold text-sm">Coming from D&amp;D or SW5e?</span><span className="block text-xs text-muted-foreground mt-1">Learn what works differently before building your character.</span></span>
                <ChevronRight size={16} className="shrink-0" />
              </Link>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
