import { useState, useCallback } from "react";
import { Gauge, Zap, BarChart3, LineChart, Cpu, Calculator } from "lucide-react";
import InputRail from "@/components/InputRail";
import PredictionResult from "@/components/PredictionResult";
import MarketInsights from "@/components/MarketInsights";
import ModelComparison from "@/components/ModelComparison";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function simulatePrice(data: { brand: string; model: string; year: number; kilometers: number; fuelType: string; transmission: string; ownerHistory: string }) {
  const basePrices: Record<string, number> = {
    "Maruti Suzuki": 800000, "Tata Motors": 900000, Mahindra: 1200000,
    Hyundai: 1100000, Kia: 1150000, Toyota: 1800000, Honda: 1200000,
    BMW: 4500000, "Mercedes-Benz": 5500000, Audi: 4200000,
    Ford: 1400000, Volkswagen: 1500000, Tesla: 4000000,
    "MG Motor": 1400000, Skoda: 1500000,
  };
  const base = basePrices[data.brand] || 30000;
  const age = 2025 - data.year;
  const depRate = 1 - age * 0.07;
  const kmFactor = 1 - (data.kilometers / 500000) * 0.4;
  const fuelMult: Record<string, number> = { Petrol: 1, Diesel: 0.95, CNG: 0.88, Electric: 1.15 };
  const transMult = data.transmission === "Automatic" ? 1.05 : 1;
  const ownerMult: Record<string, number> = { "1st Owner": 1, "2nd Owner": 0.9, "3rd Owner": 0.8, "4th+ Owner": 0.7 };
  const price = base * Math.max(depRate, 0.2) * kmFactor * (fuelMult[data.fuelType] || 1) * transMult * (ownerMult[data.ownerHistory] || 0.7);
  return Math.round(price / 100) * 100;
}

export default function Index() {
  const [price, setPrice] = useState<number | null>(null);
  const [isComputing, setIsComputing] = useState(false);
  const [vehicleInfo, setVehicleInfo] = useState<{ brand: string; model: string; year: number } | undefined>();
  const [activeTab, setActiveTab] = useState("valuation");

  const handleEstimate = useCallback((data: Parameters<typeof simulatePrice>[0]) => {
    setIsComputing(true);
    setPrice(null);
    setVehicleInfo({ brand: data.brand, model: data.model, year: data.year });
    setActiveTab("valuation");
    setTimeout(() => {
      setPrice(simulatePrice(data));
      setIsComputing(false);
    }, 2000);
  }, []);

  return (
    <div className="min-h-screen bg-background relative">
      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Gauge size={18} strokeWidth={1.5} className="text-primary" />
            </div>
            <span className="font-display font-semibold text-foreground tracking-tight text-lg">AutoValuate</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Zap size={14} className="text-primary animate-pulse-glow" />
            <span>ML Ensemble Active</span>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Input Rail — 4 cols */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">
                Car Value Advisor
              </h1>
              <p className="text-muted-foreground mt-2 text-sm">
                Get precision appraisals powered by multi-model ensemble analysis.
              </p>
            </div>
            <InputRail onEstimate={handleEstimate} />
          </div>

          {/* Analysis Section — 8 cols */}
          <div className="lg:col-span-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full grid grid-cols-3 mb-6">
                <TabsTrigger value="valuation" className="flex items-center gap-2">
                  <Calculator size={14} />
                  <span>Valuation</span>
                </TabsTrigger>
                <TabsTrigger value="market" className="flex items-center gap-2">
                  <LineChart size={14} />
                  <span>Market Analysis</span>
                </TabsTrigger>
                <TabsTrigger value="model" className="flex items-center gap-2">
                  <Cpu size={14} />
                  <span>AI Architecture</span>
                </TabsTrigger>
              </TabsList>
              
              <div className="mt-4">
                <TabsContent value="valuation" className="space-y-6 focus-visible:ring-0">
                  <PredictionResult price={price} isComputing={isComputing} vehicleInfo={vehicleInfo} />
                  {!price && !isComputing && (
                    <div className="glass-card p-10 flex flex-col items-center justify-center text-center opacity-60">
                      <Gauge size={40} className="text-muted-foreground mb-4 opacity-20" />
                      <h3 className="text-lg font-medium">Ready for Appraisal</h3>
                      <p className="text-sm text-muted-foreground max-w-xs mt-1">
                        Configure your vehicle details on the left to generate a precise market valuation.
                      </p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="market" className="space-y-6 focus-visible:ring-0">
                  <MarketInsights />
                </TabsContent>
                
                <TabsContent value="model" className="space-y-6 focus-visible:ring-0">
                  <ModelComparison />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </main>
    </div>

  );
}
