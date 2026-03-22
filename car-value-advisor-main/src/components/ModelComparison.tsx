import { motion } from "framer-motion";
import { Brain, TreePine, GitBranch, Layers } from "lucide-react";

const models = [
  {
    name: "Linear Regression",
    icon: GitBranch,
    accuracy: "87.3%",
    description: "Baseline statistical model mapping linear feature relationships to price.",
  },
  {
    name: "Random Forest",
    icon: TreePine,
    accuracy: "93.1%",
    description: "Ensemble of decision trees with bootstrap aggregation for robust predictions.",
  },
  {
    name: "Gradient Boosting",
    icon: Layers,
    accuracy: "94.8%",
    description: "Sequential ensemble minimizing residual errors via gradient descent optimization.",
  },
  {
    name: "Decision Tree",
    icon: Brain,
    accuracy: "89.6%",
    description: "Hierarchical split-based model with interpretable feature importance ranking.",
  },
];

export default function ModelComparison() {
  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-display font-semibold text-foreground mb-4">ML Ensemble Architecture</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {models.map((model, i) => (
          <motion.div
            key={model.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            className="p-4 rounded-lg bg-secondary/30 border border-border/50 hover:border-primary/30 transition-colors duration-200"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <model.icon size={16} strokeWidth={1.5} className="text-primary" />
                <span className="text-sm font-medium text-foreground">{model.name}</span>
              </div>
              <span className="text-xs font-semibold text-primary tabular-nums">{model.accuracy}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{model.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
