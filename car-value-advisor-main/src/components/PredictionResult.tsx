import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Activity, Zap } from "lucide-react";

interface PredictionResultProps {
  price: number | null;
  isComputing: boolean;
  vehicleInfo?: { brand: string; model: string; year: number };
}

export default function PredictionResult({ price, isComputing, vehicleInfo }: PredictionResultProps) {
  const [displayPrice, setDisplayPrice] = useState(0);

  useEffect(() => {
    if (price === null) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(price * eased);
      setDisplayPrice(start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [price]);

  return (
    <div className="glass-card p-8 relative overflow-hidden violet-glow">
      {/* Scanning animation */}
      <AnimatePresence>
        {isComputing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none z-10"
          >
            <div className="absolute inset-x-0 h-24 scan-line animate-scan" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={18} strokeWidth={1.5} className="text-primary" />
          <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
            Estimated Market Value
          </span>
        </div>

        {price !== null ? (
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="price-text text-foreground leading-none">
              ₹{displayPrice.toLocaleString("en-IN")}
            </div>
            {vehicleInfo && (
              <p className="text-muted-foreground mt-3 text-sm">
                {vehicleInfo.year} {vehicleInfo.brand} {vehicleInfo.model}
              </p>
            )}
          </motion.div>
        ) : (
          <div className="py-8">
            <p className="text-muted-foreground text-lg font-display">
              {isComputing ? "Processing vehicle data..." : "Configure vehicle parameters to begin"}
            </p>
            {!isComputing && (
              <div className="flex items-center gap-4 mt-6">
                {[
                  { icon: TrendingUp, label: "Market Analysis" },
                  { icon: Zap, label: "ML Ensemble" },
                  { icon: Activity, label: "Real-time Data" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon size={14} strokeWidth={1.5} className="text-primary/60" />
                    {label}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {price !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border"
          >
            {[
              { label: "Confidence", value: "94.2%", color: "text-green-400" },
              { label: "Market Δ", value: "+3.1%", color: "text-primary" },
              { label: "Data Points", value: "12,847", color: "text-accent" },
            ].map(({ label, value, color }) => (
              <div key={label}>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className={`text-lg font-display font-semibold tabular-nums ${color}`}>{value}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
