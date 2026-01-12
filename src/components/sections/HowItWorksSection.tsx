import { motion } from "framer-motion";
import { Upload, FileSearch, FileCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Rates Notice",
    description: "Pay just $10 and upload your council valuation or rates notice with basic property details.",
    color: "bg-accent/10 text-accent"
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Receive Expert Assessment",
    description: "We review your valuation, market indicators, and property condition to estimate potential savings.",
    color: "bg-accent/20 text-accent"
  },
  {
    number: "03",
    icon: FileCheck,
    title: "We Prepare Your Objection",
    description: "If the case is strong, we prepare a complete, evidence-based objection pack ready for submission.",
    color: "bg-accent/30 text-accent"
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Three Simple Steps to{" "}
              <span className="text-accent">Save Money</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process makes it easy to challenge your council valuation 
              and potentially save hundreds on your rates.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full border border-border">
                  {/* Step number */}
                  <span className="text-6xl font-bold text-secondary block mb-6">
                    {step.number}
                  </span>
                  
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-2xl ${step.color} mb-6`}>
                    <step.icon className="w-8 h-8" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector arrow (hidden on last item and mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-accent/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Button variant="accent" size="xl" className="group">
              Start Your $10 Assessment
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <p className="text-muted-foreground mt-4 text-sm">
              No obligation — only proceed if there's a strong case
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
