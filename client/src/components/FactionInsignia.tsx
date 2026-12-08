// Silhouettes extracted from user-supplied faction references.
const insignia: Record<string, string> = {
  "Droid Forces": "confederacy",
  "Clones": "republic",
  "Galactic Empire": "empire",
  "Rebel Alliance": "rebel",
  "Beasts": "beasts",
  "Criminals": "criminals",
  "Security Forces": "security.svg",
};
export function FactionInsignia({ faction, size = "small" }: { faction: string; size?: "small" | "large" }) {
  const file = insignia[faction];
  if (!file) return null;
  const url = `url("${import.meta.env.BASE_URL}factions/${file.endsWith(".svg") ? file : `${file}.png`}")`;
  return <span aria-hidden="true" className={`bb-faction-insignia bb-faction-insignia--${size}`} style={{ maskImage: url, WebkitMaskImage: url }} />;
}
