import { useEffect, useState } from "react";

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

// These opaque source images need luminance-to-alpha conversion. Do this once
// at native resolution, before reducing them to a mask, rather than applying a
// high-contrast SVG filter to the already-downscaled 26px / 38px icon.
const readyMasks = new Map<string, string>();
const pendingMasks = new Map<string, Promise<string>>();

function maskOpacity(red: number, green: number, blue: number, alpha: number): number {
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  // Both logos have dark shapes and uniformly light backgrounds (including
  // the Sith checkerboard). Keep dark interiors solid and preserve soft edges.
  return Math.round(alpha * Math.max(0, Math.min(1, (224 - luminance) / (224 - 96))));
}

function loadRasterMask(source: string): Promise<string> {
  const ready = readyMasks.get(source);
  if (ready) return Promise.resolve(ready);
  const pending = pendingMasks.get(source);
  if (pending) return pending;

  const job = new Promise<string>((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) throw new Error("Faction mask canvas is unavailable");
        ctx.drawImage(image, 0, 0);
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < pixels.data.length; i += 4) {
          pixels.data[i + 3] = maskOpacity(pixels.data[i], pixels.data[i + 1], pixels.data[i + 2], pixels.data[i + 3]);
          pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = 255;
        }
        ctx.putImageData(pixels, 0, 0);

        // Resample the finished alpha mask, not the original colors. A 512px
        // maximum dimension matches the rest of the faction-mask assets.
        const mask = document.createElement("canvas");
        const scale = Math.min(1, 512 / Math.max(canvas.width, canvas.height));
        mask.width = Math.max(1, Math.round(canvas.width * scale));
        mask.height = Math.max(1, Math.round(canvas.height * scale));
        const maskCtx = mask.getContext("2d");
        if (!maskCtx) throw new Error("Faction mask resampling is unavailable");
        maskCtx.imageSmoothingEnabled = true;
        maskCtx.imageSmoothingQuality = "high";
        maskCtx.drawImage(canvas, 0, 0, mask.width, mask.height);
        const url = mask.toDataURL("image/png");
        readyMasks.set(source, url);
        resolve(url);
      } catch (error) {
        reject(error);
      }
    };
    image.onerror = () => reject(new Error("Faction insignia could not be loaded"));
    image.src = source;
  }).finally(() => {
    pendingMasks.delete(source);
  });

  pendingMasks.set(source, job);
  return job;
}

function RasterFactionInsignia({ faction, file, size }: { faction: string; file: string; size: "small" | "large" }) {
  const source = `${import.meta.env.BASE_URL}factions/${file}`;
  const [loaded, setLoaded] = useState<{ source: string; url: string } | null>(null);

  useEffect(() => {
    let active = true;
    loadRasterMask(source).then(
      url => { if (active) setLoaded({ source, url }); },
      () => { /* Leave the normal faction fallback visible if loading fails. */ },
    );
    return () => { active = false; };
  }, [source]);

  const mask = readyMasks.get(source) ?? (loaded?.source === source ? loaded.url : undefined);
  if (!mask) return null;
  const url = `url("${mask}")`;
  return <span aria-hidden="true" data-faction={faction} className={`bb-faction-insignia bb-faction-insignia--${size}`} style={{ maskImage: url, WebkitMaskImage: url }} />;
}

export function FactionInsignia({ faction, size = "small" }: { faction: string; size?: "small" | "large" }) {
  const file = insignia[faction];
  if (!file) return null;
  if (file.endsWith(".webp")) return <RasterFactionInsignia faction={faction} file={file} size={size} />;
  const url = `url("${import.meta.env.BASE_URL}factions/${file.endsWith(".svg") ? file : `${file}.png`}")`;
  return <span aria-hidden="true" className={`bb-faction-insignia bb-faction-insignia--${size}`} style={{ maskImage: url, WebkitMaskImage: url }} />;
}
