import { useId } from "react";

// Silhouettes extracted from user-supplied faction references.
const insignia: Record<string, string> = {
  "Droid Forces": "confederacy",
  "Clones": "republic",
  "Galactic Empire": "empire",
  "Rebel Alliance": "rebel",
  "Beasts": "beasts",
  "Criminals": "criminals",
  "Security Forces": "security.svg",
  "Old Republic": "old-republic.webp",
  "Sith Empire": "sith-empire.webp",
};

// These two original raster references have opaque, light backgrounds (one
// includes a baked-in checkerboard). Convert darkness to alpha at display time
// and tint the silhouettes with the same faction colors as the existing masks.
function RasterFactionInsignia({ faction, file, size }: { faction: string; file: string; size: "small" | "large" }) {
  const filterId = `bb-faction-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg aria-hidden="true" data-faction={faction} className={`bb-faction-insignia bb-faction-insignia--${size} bb-faction-insignia--raster`} viewBox="0 0 100 100" focusable="false">
      <defs>
        <filter id={filterId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.276 -4.2912 -0.4332 5 0" result="silhouette" />
          <feFlood floodColor="currentColor" style={{ floodColor: "var(--bb-faction, currentColor)" }} result="ink" />
          <feComposite in="ink" in2="silhouette" operator="in" />
        </filter>
      </defs>
      <image href={`${import.meta.env.BASE_URL}factions/${file}`} width="100" height="100" preserveAspectRatio="xMidYMid meet" filter={`url(#${filterId})`} />
    </svg>
  );
}

export function FactionInsignia({ faction, size = "small" }: { faction: string; size?: "small" | "large" }) {
  const file = insignia[faction];
  if (!file) return null;
  if (file.endsWith(".webp")) return <RasterFactionInsignia faction={faction} file={file} size={size} />;
  const url = `url("${import.meta.env.BASE_URL}factions/${file.endsWith(".svg") ? file : `${file}.png`}")`;
  return <span aria-hidden="true" className={`bb-faction-insignia bb-faction-insignia--${size}`} style={{ maskImage: url, WebkitMaskImage: url }} />;
}
