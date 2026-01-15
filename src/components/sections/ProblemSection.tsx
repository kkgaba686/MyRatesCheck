import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp, Home, Calculator } from "lucide-react";

const problems = [
  {
    icon: Home,
    title: "Ignores Property Condition",
    description: "Mass valuations don't account for wear, tear, or needed repairs."
  },
  {
    icon: TrendingUp,
    title: "Poor Comparable Sales",
    description: "Using superior properties inflates your valuation unfairly."
  },
  {
    icon: Calculator,
    title: "Overestimated Values",
    description: "Land and improvement values are often set too high."
  }
];

const ProblemSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive dark:text-red-400 mb-6">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm font-medium">The Problem</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                Most Property Owners Never Question Their{" "}
                <span className="text-destructive dark:text-red-400">Council Valuation</span>
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Councils assess thousands of properties at once using automated models. These mass-valuation methods often fail to consider important factors, resulting in many owners paying more rates than they should — year after year.
              </p>

              <div className="p-6 rounded-2xl bg-card border border-border shadow-lg">
                <p className="text-foreground font-medium mb-2">Did you know?</p>
                <p className="text-muted-foreground">
                  When supported with proper evidence, councils frequently revise valuations downward. Many property owners save hundreds of dollars annually.
                </p>
              </div>
            </motion.div>

            {/* Right - Problem cards */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {problems.map((problem, index) => (
                <motion.div
                  key={problem.title}
                  className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-lg transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-secondary">
                      <problem.icon className="w-6 h-6 text-primary dark:text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        {problem.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {problem.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
