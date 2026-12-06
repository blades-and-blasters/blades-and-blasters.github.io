import { Link, useSearch } from "wouter";
import EquipmentConfigurationPage from "./EquipmentConfigurationPage";
import EquipmentComparisonPage from "./EquipmentComparisonPage";
export default function EquipmentToolsPage() {
  const compare = new URLSearchParams(useSearch()).get("mode") === "compare";
  return <><nav className="bb-class-nav flex flex-wrap gap-2" aria-label="Equipment tools"><Link href="/configuration-calculator" className={`bb-secondary ${!compare?'bb-selected':''}`} aria-current={!compare?'page':undefined}>Configure equipment</Link><Link href="/configuration-calculator?mode=compare" className={`bb-secondary ${compare?'bb-selected':''}`} aria-current={compare?'page':undefined}>Compare base equipment</Link></nav>{compare?<EquipmentComparisonPage/>:<EquipmentConfigurationPage/>}</>;
}
