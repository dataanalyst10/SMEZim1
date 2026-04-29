import { useState } from "react";
import { DataUpload } from "@/components/DataUpload";
import { DataPreview } from "@/components/DataPreview";
import { SalesDashboard } from "@/components/SalesDashboard";
import { Forecast } from "@/components/Forecast";
import { RestockAlerts } from "@/components/RestockAlerts";
import { AiRecommendations } from "@/components/AiRecommendations";
import { OfflineBanner } from "@/components/OfflineBanner";
import { Button } from "@/components/ui/button";
import { BarChart3, RotateCcw } from "lucide-react";
import type { SalesRow } from "@/lib/sampleData";

const Index = () => {
  const [rows, setRows] = useState<SalesRow[]>([]);
  const [source, setSource] = useState<string>("");

  const reset = () => { setRows([]); setSource(""); };

  return (
    <div className="min-h-screen bg-background">
      <OfflineBanner />
      <header className="bg-gradient-primary text-primary-foreground">
        <div className="container py-6 md:py-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-accent flex items-center justify-center shadow-elevated">
              <BarChart3 className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold leading-tight">SME Insight Tool</h1>
              <p className="text-xs md:text-sm text-primary-foreground/80">AI-powered decisions for your business</p>
            </div>
          </div>
          {rows.length > 0 && (
            <Button variant="ghost" size="sm" onClick={reset} className="text-primary-foreground hover:bg-white/10 hover:text-primary-foreground">
              <RotateCcw className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">New data</span>
            </Button>
          )}
        </div>
      </header>

      <main className="container py-6 md:py-10">
        {rows.length === 0 ? (
          <div className="max-w-2xl mx-auto">
            <DataUpload onLoaded={(r, s) => { setRows(r); setSource(s); }} />
            <p className="text-center text-xs text-muted-foreground mt-6">
              Your data stays on your device. Only an aggregated summary is sent to the AI for recommendations.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <SalesDashboard rows={rows} />
            <Forecast rows={rows} />
            <div className="grid gap-6 lg:grid-cols-2">
              <RestockAlerts rows={rows} />
              <DataPreview rows={rows} source={source} />
            </div>
            <AiRecommendations rows={rows} />
          </div>
        )}
      </main>

      <footer className="container py-8 text-center text-xs text-muted-foreground">
        Built for SMEs in Zimbabwe and emerging markets · Works offline (charts only)
      </footer>
    </div>
  );
};

export default Index;
