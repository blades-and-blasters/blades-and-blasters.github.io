// =============================================================================
// App.tsx — TTRPG Rulebook
// Blades & Blasters application shell with sidebar navigation
// =============================================================================
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import GettingStartedPage from "./pages/GettingStartedPage";
import ClassFinderPage from "./pages/ClassFinderPage";
import SiteSearchPage from "./pages/SiteSearchPage";
import EquipmentComparisonPage from "./pages/EquipmentComparisonPage";
import ClassWorkspace from "./components/ClassWorkspace";
import "./site-refresh.css";
import ClassesPage from "./pages/ClassesPage";
import ClassDetailPage from "./pages/ClassDetailPage";
import SubclassDetailPage from "./pages/SubclassDetailPage";
import ForceAbilitiesPage from "./pages/ForceAbilitiesPage";
import GadgetsPage from "./pages/GadgetsPage";
import SkillsPage from "./pages/SkillsPage";
import StancesPage from "./pages/StancesPage";
import RulesPage from "./pages/RulesPage";
import WeaponsPage from "./pages/WeaponsPage";
import ItemsPage from "./pages/ItemsPage";
import ArmorPage from "./pages/ArmorPage";
import ChangelogPage from "./pages/ChangelogPage";
import TalentTreesPage from "./pages/TalentTreesPage";
import EnemiesPage from "./pages/EnemiesPage";
import EquipmentConfigurationPage from "./pages/EquipmentConfigurationPage";
import OperationPlannerPage from "./pages/OperationPlannerPage";
import EncounterCalculatorPage from "./pages/EncounterCalculatorPage";
import CharacterCreationPage from "./pages/CharacterCreationPage";
import PregeneratedCharactersPage from "./pages/PregeneratedCharactersPage";
import SpeedersPage from "./pages/SpeedersPage";
import ShipsPage from "./pages/ShipsPage";
import TemplatesPage from "./pages/TemplatesPage";
import GMGuidePage from "./pages/GMGuidePage";
import PlayerGuidePage from "./pages/PlayerGuidePage";
import { PlayerQuickReferencePage, GMQuickReferencePage } from "./pages/QuickReferencePage";
import ComingFrom5ePage from "./pages/ComingFrom5ePage";
import GlossaryPage from "./pages/GlossaryPage";
function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/getting-started" component={GettingStartedPage} />
        <Route path="/choose-a-class" component={ClassFinderPage} />
        <Route path="/search" component={SiteSearchPage} />
        <Route path="/equipment-comparison" component={EquipmentComparisonPage} />
        <Route path="/classes" component={ClassesPage} />
        <Route path="/classes/:classId"><ClassWorkspace><ClassDetailPage /></ClassWorkspace></Route>
        <Route path="/classes/:classId/:subclassId"><ClassWorkspace><SubclassDetailPage /></ClassWorkspace></Route>
        <Route path="/force-abilities" component={ForceAbilitiesPage} />
        <Route path="/gadgets" component={GadgetsPage} />
        <Route path="/skills" component={SkillsPage} />
        <Route path="/stances" component={StancesPage} />
        <Route path="/weapons" component={WeaponsPage} />
        <Route path="/items" component={ItemsPage} />
        <Route path="/armor" component={ArmorPage} />
        <Route path="/rules" component={RulesPage} />
        <Route path="/glossary/:term" component={GlossaryPage} />
        <Route path="/glossary" component={GlossaryPage} />
        <Route path="/changelog" component={ChangelogPage} />
        <Route path="/talent-trees" component={TalentTreesPage} />
        <Route path="/enemies" component={EnemiesPage} />
        <Route path="/configuration-calculator" component={EquipmentConfigurationPage} />
        <Route path="/operation-planner" component={OperationPlannerPage} />
        <Route path="/encounter-calculator" component={EncounterCalculatorPage} />
        <Route path="/character-creation" component={CharacterCreationPage} />
        <Route path="/pregenerated-characters" component={PregeneratedCharactersPage} />
        <Route path="/speeders" component={SpeedersPage} />
        <Route path="/ships" component={ShipsPage} />
        <Route path="/templates" component={TemplatesPage} />
        <Route path="/gm-guide" component={GMGuidePage} />
        <Route path="/player-guide" component={PlayerGuidePage} />
        <Route path="/quick-reference" component={PlayerQuickReferencePage} />
        <Route path="/gm-quick-reference" component={GMQuickReferencePage} />
        <Route path="/coming-from-5e" component={ComingFrom5ePage} />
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
