import { motion } from "framer-motion";
import { TrendingDown, DollarSign, Percent } from "lucide-react";

const SavingsExample = () => {
  return (
    <section className="py-24 bg-hero-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              Real Savings
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              See How Much You Could Save
            </h2>
            <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
              A typical successful objection can result in significant annual savings.
            </p>
          </motion.div>

          {/* Savings calculation */}
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Original */}
            <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10 text-center">
              <div className="p-3 rounded-full bg-destructive/20 inline-flex mb-4">
                <DollarSign className="w-6 h-6 text-destructive" />
              </div>
              <p className="text-primary-foreground/60 text-sm mb-2 uppercase tracking-wide">
                Council Valuation
              </p>
              <p className="text-3xl sm:text-4xl font-bold text-primary-foreground">
                $1,000,000
              </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center">
              <motion.div
                className="p-4 rounded-full bg-accent/20"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <TrendingDown className="w-8 h-8 text-accent" />
              </motion.div>
            </div>

            {/* Corrected */}
            <div className="bg-accent/10 backdrop-blur-sm rounded-2xl p-8 border border-accent/30 text-center">
              <div className="p-3 rounded-full bg-accent/20 inline-flex mb-4">
                <Percent className="w-6 h-6 text-accent" />
              </div>
              <p className="text-primary-foreground/60 text-sm mb-2 uppercase tracking-wide">
                Corrected Valuation
              </p>
              <p className="text-3xl sm:text-4xl font-bold text-accent">
                $850,000
              </p>
            </div>
          </motion.div>

          {/* Annual savings highlight */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="inline-block bg-accent rounded-2xl px-10 py-8 shadow-accent">
              <p className="text-accent-foreground/80 text-sm mb-2 uppercase tracking-wide font-medium">
                Potential Annual Rates Saving
              </p>
              <p className="text-5xl sm:text-6xl font-bold text-accent-foreground">
                $600+
              </p>
              <p className="text-accent-foreground/70 text-sm mt-3">
                Our maximum fee: only $40
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SavingsExample;
