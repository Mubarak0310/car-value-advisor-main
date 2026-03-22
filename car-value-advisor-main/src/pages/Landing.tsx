import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Gauge, Calculator, TrendingUp, Cpu, ShieldCheck, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: <Calculator className="w-6 h-6 text-primary" />,
    title: "Precision Appraisal",
    description: "Advanced algorithms calculate value based on brand, model, mileage, and condition."
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-primary" />,
    title: "Market Insights",
    description: "Understand price fluctuations and depreciation trends with real-time data."
  },
  {
    icon: <Cpu className="w-6 h-6 text-primary" />,
    title: "AI Analysis",
    description: "Ensemble machine learning models ensure the highest accuracy for your car's value."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    title: "Trusted Valuation",
    description: "Data-driven results you can rely on for buying, selling, or insurance purposes."
  }
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-50 border-b border-border/40 backdrop-blur-md bg-background/70 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center border border-primary/20">
              <Gauge size={20} className="text-primary" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">AutoValuate</span>
          </div>
          <Link to="/advisor">
            <Button variant="ghost" className="hidden sm:flex items-center gap-2 hover:bg-primary/10 hover:text-primary transition-colors">
              Try the Advisor
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary mb-8">
              <Zap size={14} className="animate-pulse" />
              <span>The Next Generation of Car Valuation</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-foreground tracking-tight mb-8 leading-[1.1]">
              Know the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-400">True Value</span> <br /> of Any Vehicle.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
              Experience precision appraisal powered by multi-model ensemble analysis. 
              Data-driven insights for the modern automotive market.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/advisor">
                <Button size="lg" className="h-14 px-10 text-lg rounded-2xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
                  Start Your Appraisal
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-10 text-lg rounded-2xl border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all">
                How it Works
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Why AutoValuate?</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Our platform leverages the latest in machine learning and market dynamics to provide unmatched accuracy.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 group hover:border-primary/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 ring-1 ring-primary/20 group-hover:ring-primary/40 transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Visualization Teaser */}
      <section className="py-24 px-6 bg-primary/[0.02] border-y border-white/[0.02]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl font-display font-bold mb-6 tracking-tight">
              Driven by <span className="text-primary">Intelligence.</span>
            </h2>
            <div className="space-y-6">
              {[
                "Real-time market price monitoring across 50+ sources.",
                "Complex depreciation curves for over 1,000 car models.",
                "Ensemble learning (Random Forest + Gradient Boosting).",
                "Regional price adjustments based on local demand."
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <p className="text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
            <Link to="/advisor" className="inline-block mt-10">
              <Button variant="link" className="p-0 text-primary flex items-center gap-2 group">
                Check our modeling accuracy
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <div className="flex-1 w-full relative">
             <div className="aspect-[4/3] rounded-3xl overflow-hidden glass-card p-4 relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
                <div className="w-full h-full rounded-2xl bg-background/50 border border-white/5 flex items-center justify-center overflow-hidden">
                   <div className="flex flex-col items-center gap-4 text-center p-8">
                      <TrendingUp size={48} className="text-primary/40" />
                      <p className="text-sm font-medium text-muted-foreground">Interactive analytics coming to your appraisal dashboard.</p>
                   </div>
                </div>
             </div>
             {/* Floating cards */}
             <div className="absolute -top-6 -right-6 glass-card p-4 w-40 animate-float hidden md:block">
                <p className="text-[10px] text-muted-foreground mb-1 uppercase tracking-wider font-bold">Accuracy</p>
                <p className="text-xl font-display font-bold text-primary">94.8%</p>
             </div>
             <div className="absolute -bottom-6 -left-6 glass-card p-4 w-48 animate-float-delayed hidden md:block">
                <div className="flex items-center gap-2 mb-2">
                   <Zap size={14} className="text-violet-400" />
                   <p className="text-xs font-semibold">Live Feed</p>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                   <div className="w-2/3 h-full bg-primary" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-3">
            <Gauge size={18} className="text-primary/60" />
            <span className="font-display font-semibold text-muted-foreground uppercase tracking-widest text-xs">AutoValuate © 2024</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-muted-foreground">
             <a href="#" className="hover:text-primary transition-colors">Privacy</a>
             <a href="#" className="hover:text-primary transition-colors">Terms</a>
             <a href="#" className="hover:text-primary transition-colors">API Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
