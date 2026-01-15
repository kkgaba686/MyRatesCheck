import { motion } from "framer-motion";
import { Check, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const pricingTiers = [
  {
    service: "Initial Valuation Assessment",
    price: "$25",
    description: "Expert review of your council valuation with savings estimate"
  },
  {
    service: "Objection Preparation",
    price: "$25",
    description: "Full structured objection case with comparable sales evidence"
  },
  {
    service: "Counter Submission",
    price: "$15",
    description: "Valuation renegotiation support and counter-offer submission (after valuer responds)"
  }
];

const PricingSection = () => {
  return (
    <section className="py-24 bg-background">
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
              Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pay only for what you need. Maximum total cost is just $65, 
              with a full refund if no valuation reduction is achieved.
            </p>
          </motion.div>

          {/* Pricing Card */}
          <motion.div
            className="bg-card rounded-3xl border border-border shadow-xl overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Pricing rows */}
            <div className="divide-y divide-border">
              {pricingTiers.map((tier, index) => (
                <motion.div
                  key={tier.service}
                  className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Check className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">
                        {tier.service}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        {tier.description}
                      </p>
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-3xl font-bold text-foreground">
                      {tier.price}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Maximum total */}
            <div className="bg-primary p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary-foreground/10">
                    <Shield className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-foreground text-xl">
                      Maximum Total Cost
                    </h3>
                    <p className="text-primary-foreground/70 text-sm mt-1">
                      Full refund if no reduction is achieved
                    </p>
                  </div>
                </div>
                <span className="text-4xl font-bold text-accent">$65</span>
              </div>
            </div>
          </motion.div>

          {/* Guarantee banner */}
          <motion.div
            className="mt-12 p-8 rounded-2xl bg-accent/5 border border-accent/20 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Shield className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-2">
              No Win, No Fee Guarantee
            </h3>
            <p className="text-muted-foreground max-w-xl mx-auto mb-6">
              If your objection is unsuccessful and no valuation reduction is achieved, 
              we refund all fees paid. You have nothing to lose.
            </p>
            <Button variant="accent" size="lg" className="group">
              Start Your Assessment
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
