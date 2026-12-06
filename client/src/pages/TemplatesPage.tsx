import { FileDown } from "lucide-react";
import { SheetDownloads } from "@/components/SheetDownloads";

export default function TemplatesPage() {
  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="ability-tag text-amber-400 border-amber-400/40 bg-amber-400/10">
            <FileDown size={10} className="inline mr-1" />
            TEMPLATES
          </span>
        </div>
        <h1
          className="text-4xl font-bold text-foreground mb-2"
          style={{ fontFamily: "Rajdhani, sans-serif" }}
        >
          Templates
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Printable PDF sheets for use at the table. Download, print, and fill in by hand — or open in a PDF viewer that supports form filling.
        </p>
        <div className="section-divider mt-5" />
      </div>

      <SheetDownloads/>
    </div>
  );
}

