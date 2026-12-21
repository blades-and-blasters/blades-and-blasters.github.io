// =============================================================================
// App.tsx — TTRPG Rulebook
// Blades & Blasters application shell with sidebar navigation
// =============================================================================
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, Redirect, useSearch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import GettingStartedPage from "./pages/GettingStartedPage";
import SiteSearchPage from "./pages/SiteSearchPage";
import ClassWorkspace from "./components/ClassWorkspace";
import "./site-refresh.css";
import ClassesPage from "./pages/ClassesPage";
import ClassDetailPage from "./pages/ClassDetailPage";
import SubclassDetailPage from "./pages/SubclassDetailPage";
import ForceAbilitiesPage from "./pages/ForceAbilitiesPage";
import GadgetsPage from "./pages/GadgetsPage";
import StancesPage from "./pages/StancesPage";
import RulesPage from "./pages/RulesPage";
import WeaponsPage from "./pages/WeaponsPage";
import ItemsPage from "./pages/ItemsPage";
import ArmorPage from "./pages/ArmorPage";
import ChangelogPage from "./pages/ChangelogPage";
import TalentTreesPage from "./pages/TalentTreesPage";
import EnemiesPage from "./pages/EnemiesPage";
import OperationPlannerPage from "./pages/OperationPlannerPage";
import EncounterCalculatorPage from "./pages/EncounterCalculatorPage";
import CharacterWorkshopPage from "./pages/CharacterWorkshopPage";
import CharacterCreationPage from "./pages/CharacterCreationPage";
import PregeneratedCharactersPage from "./pages/PregeneratedCharactersPage";
import SpeedersPage from "./pages/SpeedersPage";
import ShipsPage from "./pages/ShipsPage";
import TemplatesPage from "./pages/TemplatesPage";
import GMGuidePage from "./pages/GMGuidePage";
import PlayerGuidePage from "./pages/PlayerGuidePage";
import CombinedQuickReferencePage from "./pages/QuickReferencePage";
import EquipmentToolsPage from "./pages/EquipmentToolsPage";
import MerchantGeneratorPage from "./pages/MerchantGeneratorPage";
import FactionTrackerPage from "./pages/FactionTrackerPage";
import PlanetGeneratorPage from "./pages/PlanetGeneratorPage";
import GalacticSectorTrackerPage from "./pages/GalacticSectorTrackerPage";
import EnvironmentalHazardsPage from "./pages/EnvironmentalHazardsPage";
import { glossary, glossaryHref } from "./lib/glossary";
function LegacyRoute({path, params = {}, hash}: {path:string; params?:Record<string,string>; hash?:string}) {
  const [target, fragment] = path.split("#");
  const [pathname, targetQuery] = target.split("?");
  const search = new URLSearchParams(useSearch());
  new URLSearchParams(targetQuery).forEach((value,key)=>search.set(key,value));
  for(const [key,value] of Object.entries(params)) search.set(key,value);
  const query = search.toString();
  return <Redirect to={`${pathname}${query?`?${query}`:""}${window.location.hash || (fragment?`#${fragment}`:hash) || ""}`} replace/>;
}
function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/getting-started" component={GettingStartedPage} />
        <Route path="/choose-a-class"><LegacyRoute path="/classes"/></Route>
        <Route path="/search" component={SiteSearchPage} />
        <Route path="/equipment-comparison"><LegacyRoute path="/configuration-calculator" params={{mode:"compare"}}/></Route>
        <Route path="/classes" component={ClassesPage} />
        <Route path="/classes/:classId"><ClassWorkspace><ClassDetailPage /></ClassWorkspace></Route>
        <Route path="/classes/:classId/:subclassId"><ClassWorkspace><SubclassDetailPage /></ClassWorkspace></Route>
        <Route path="/force-abilities" component={ForceAbilitiesPage} />
        <Route path="/gadgets" component={GadgetsPage} />
        <Route path="/skills"><LegacyRoute path="/rules" hash="#skills"/></Route>
        <Route path="/stances" component={StancesPage} />
        <Route path="/weapons" component={WeaponsPage} />
        <Route path="/items" component={ItemsPage} />
        <Route path="/armor" component={ArmorPage} />
        <Route path="/rules" component={RulesPage} />
        <Route path="/glossary/:term">{params=><LegacyRoute path={glossaryHref(glossary.find(g=>g.id===(params.term==="load-distribution"?"adaptive-suspension":params.term==="gadgeteer"?"combined-arsenal":params.term)))}/>}</Route>
        <Route path="/glossary"><LegacyRoute path="/rules"/></Route>
        <Route path="/environmental-hazards" component={EnvironmentalHazardsPage} />
        <Route path="/changelog" component={ChangelogPage} />
        <Route path="/talent-trees" component={TalentTreesPage} />
        <Route path="/enemies" component={EnemiesPage} />
        <Route path="/configuration-calculator" component={EquipmentToolsPage} />
        <Route path="/merchant-generator" component={MerchantGeneratorPage} />
        <Route path="/faction-tracker" component={FactionTrackerPage} />
        <Route path="/planet-generator" component={PlanetGeneratorPage} />
        <Route path="/galactic-sector-tracker" component={GalacticSectorTrackerPage} />
        <Route path="/operation-planner" component={OperationPlannerPage} />
        <Route path="/encounter-calculator" component={EncounterCalculatorPage} />
        <Route path="/character-workshop" component={CharacterWorkshopPage} />
        <Route path="/character-creation" component={CharacterCreationPage} />
        <Route path="/pregenerated-characters" component={PregeneratedCharactersPage} />
        <Route path="/speeders" component={SpeedersPage} />
        <Route path="/ships" component={ShipsPage} />
        <Route path="/templates" component={TemplatesPage} />
        <Route path="/gm-guide" component={GMGuidePage} />
        <Route path="/player-guide" component={PlayerGuidePage} />
        <Route path="/quick-reference" component={CombinedQuickReferencePage} />
        <Route path="/gm-quick-reference"><LegacyRoute path="/quick-reference" params={{audience:"gm"}}/></Route>
        <Route path="/coming-from-5e"><LegacyRoute path="/getting-started" params={{guide:"5e"}}/></Route>
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
