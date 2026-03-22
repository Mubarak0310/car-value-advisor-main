import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Calendar, Gauge, Fuel, Cog, Users, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VehicleData {
  brand: string;
  model: string;
  year: number;
  kilometers: number;
  fuelType: string;
  transmission: string;
  ownerHistory: string;
}

interface InputRailProps {
  onEstimate: (data: VehicleData) => void;
}

const brands = ["Maruti Suzuki", "Tata Motors", "Mahindra", "Hyundai", "Kia", "Toyota", "Honda", "BMW", "Mercedes-Benz", "Audi", "Ford", "Volkswagen", "Tesla", "MG Motor", "Skoda"];
const models: Record<string, string[]> = {
  "Maruti Suzuki": ["Swift", "Baleno", "Brezza", "Ertiga", "Dzire", "Alto", "WagonR", "XL6"],
  "Tata Motors": ["Nexon", "Punch", "Harrier", "Safari", "Altroz", "Tiago", "Tigor"],
  Mahindra: ["Thar", "XUV700", "Scorpio-N", "XUV400", "XUV300", "Bolero"],
  Hyundai: ["Creta", "Venue", "i20", "Verna", "Tucson", "Alcazar"],
  Kia: ["Seltos", "Sonet", "Carens", "EV6", "Carnival"],
  Toyota: ["Innova Crysta", "Fortuner", "Glanza", "Urban Cruiser Hyryder", "Camry"],
  Honda: ["City", "Amaze", "Elevate", "CR-V"],
  BMW: ["3 Series", "5 Series", "X1", "X3", "X5", "7 Series"],
  "Mercedes-Benz": ["C-Class", "E-Class", "GLC", "GLE", "A-Class", "S-Class"],
  Audi: ["A4", "A6", "Q3", "Q5", "Q7", "e-tron"],
  Ford: ["Endeavour", "EcoSport"],
  Volkswagen: ["Taigun", "Virtus", "Tiguan"],
  Tesla: ["Model 3", "Model Y", "Model S", "Model X"],
  "MG Motor": ["Hector", "Astor", "ZS EV", "Gloster", "Comet EV"],
  Skoda: ["Kushaq", "Slavia", "Superb", "Kodiaq"],
};
const years = Array.from({ length: 25 }, (_, i) => 2025 - i);
const fuelTypes = ["Petrol", "Diesel", "CNG", "Electric"];
const transmissions = ["Manual", "Automatic"];
const ownerOptions = ["1st Owner", "2nd Owner", "3rd Owner", "4th+ Owner"];

const steps = [
  { title: "Identity", subtitle: "Brand & Model", icon: Car },
  { title: "Condition", subtitle: "Odometer & Owner", icon: Gauge },
  { title: "Specifications", subtitle: "Fuel & Transmission", icon: Cog },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
};

export default function InputRail({ onEstimate }: InputRailProps) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState<VehicleData>({
    brand: "Toyota",
    model: "Camry",
    year: 2022,
    kilometers: 25000,
    fuelType: "Petrol",
    transmission: "Automatic",
    ownerHistory: "1st Owner",
  });

  const update = (field: keyof VehicleData, value: string | number) => {
    setData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "brand") next.model = models[value as string]?.[0] || "";
      return next;
    });
  };

  const next = () => { setDirection(1); setStep((s) => Math.min(s + 1, 2)); };
  const prev = () => { setDirection(-1); setStep((s) => Math.max(s - 1, 0)); };

  const SelectField = ({ label, icon: Icon, value, options, onChange }: {
    label: string; icon: React.ElementType; value: string | number; options: (string | number)[]; onChange: (v: string) => void;
  }) => (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Icon size={16} strokeWidth={1.5} />
        {label}
      </label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="glass-input w-full appearance-none cursor-pointer">
        {options.map((o) => <option key={o} value={o} className="bg-card text-foreground">{o}</option>)}
      </select>
    </div>
  );

  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-lg font-display font-semibold text-foreground">Vehicle Appraisal</h2>
        <p className="text-sm text-muted-foreground mt-1">Precision data for accurate valuation</p>
      </div>

      {/* Step indicators */}
      <div className="flex gap-2 mb-6">
        {steps.map((s, i) => (
          <button key={i} onClick={() => { setDirection(i > step ? 1 : -1); setStep(i); }}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-300 ${
              i === step ? "bg-primary/20 text-primary border border-primary/30" : i < step ? "bg-secondary text-secondary-foreground" : "bg-secondary/50 text-muted-foreground"
            }`}>
            {s.title}
          </button>
        ))}
      </div>

      {/* Form steps */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={step} custom={direction} variants={slideVariants}
            initial="enter" animate="center" exit="exit"
            transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
            className="space-y-5">
            {step === 0 && (
              <>
                <SelectField label="Brand" icon={Car} value={data.brand} options={brands} onChange={(v) => update("brand", v)} />
                <SelectField label="Model" icon={Car} value={data.model} options={models[data.brand] || []} onChange={(v) => update("model", v)} />
                <SelectField label="Year of Manufacture" icon={Calendar} value={data.year} options={years} onChange={(v) => update("year", parseInt(v))} />
              </>
            )}
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Gauge size={16} strokeWidth={1.5} />
                    Odometer Reading
                  </label>
                  <input type="range" min={0} max={300000} step={1000} value={data.kilometers}
                    onChange={(e) => update("kilometers", parseInt(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer bg-secondary accent-primary" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0 km</span>
                    <span className="text-primary font-semibold text-sm tabular-nums">{data.kilometers.toLocaleString()} km</span>
                    <span>300k km</span>
                  </div>
                </div>
                <SelectField label="Ownership Sequence" icon={Users} value={data.ownerHistory} options={ownerOptions} onChange={(v) => update("ownerHistory", v)} />
              </>
            )}
            {step === 2 && (
              <>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Fuel size={16} strokeWidth={1.5} />
                    Fuel Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {fuelTypes.map((f) => (
                      <button key={f} onClick={() => update("fuelType", f)}
                        className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                          data.fuelType === f ? "bg-primary/20 text-primary border border-primary/30" : "bg-secondary/50 text-muted-foreground border border-transparent hover:border-border"
                        }`}>{f}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Cog size={16} strokeWidth={1.5} />
                    Transmission Logic
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {transmissions.map((t) => (
                      <button key={t} onClick={() => update("transmission", t)}
                        className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                          data.transmission === t ? "bg-primary/20 text-primary border border-primary/30" : "bg-secondary/50 text-muted-foreground border border-transparent hover:border-border"
                        }`}>{t}</button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 mt-6 pt-4 border-t border-border">
        {step > 0 && (
          <Button variant="outline" onClick={prev} className="flex-1 gap-2">
            <ChevronLeft size={16} /> Back
          </Button>
        )}
        {step < 2 ? (
          <Button variant="compute" onClick={next} className="flex-1 gap-2">
            Continue <ChevronRight size={16} />
          </Button>
        ) : (
          <Button variant="compute" size="lg" onClick={() => onEstimate(data)} className="flex-1">
            Compute Valuation
          </Button>
        )}
      </div>
    </div>
  );
}
