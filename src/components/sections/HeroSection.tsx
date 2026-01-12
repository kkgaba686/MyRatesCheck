import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Shield, ArrowRight } from "lucide-react";
import heroBackground from "@/assets/hero-houses.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-primary/80" />
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary-foreground)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 right-[15%] w-64 h-64 rounded-full blur-3xl"
        style={{ backgroundColor: 'hsl(var(--accent) / 0.15)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-[10%] w-96 h-96 rounded-full blur-3xl"
        style={{ backgroundColor: 'hsl(var(--accent) / 0.1)' }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm border" style={{ backgroundColor: 'hsl(var(--primary-foreground) / 0.1)', borderColor: 'hsl(var(--primary-foreground) / 0.2)' }}>
              <Shield className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium" style={{ color: 'hsl(var(--primary-foreground) / 0.9)' }}>
                No Win, No Fee — 100% Refund Guarantee
              </span>
            </div>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance"
            style={{ color: 'hsl(var(--primary-foreground))' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Are You Paying{" "}
            <span className="text-accent">Too Much</span>{" "}
            Council Rates?
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'hsl(var(--primary-foreground) / 0.8)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Council property valuations are often higher than market value. A simple objection could save you hundreds or thousands — starting with just a{" "}
            <span className="text-accent font-semibold">$10 assessment</span>.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button variant="hero" size="xl" className="group">
              Get a $10 Valuation Check
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="heroOutline" size="xl">
              Learn How It Works
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="flex items-center gap-2" style={{ color: 'hsl(var(--primary-foreground) / 0.7)' }}>
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span className="text-sm">No Win, No Fee</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: 'hsl(var(--primary-foreground) / 0.7)' }}>
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span className="text-sm">100% Refund if Unsuccessful</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: 'hsl(var(--primary-foreground) / 0.7)' }}>
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span className="text-sm">Maximum $40 Total</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, hsl(var(--background)), transparent)' }} />
    </section>
  );
};

export default HeroSection;
