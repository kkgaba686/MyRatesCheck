import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, CheckCircle2, Shield } from "lucide-react";

const AssessmentForm = () => {
  return (
    <section id="assessment-form" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Form info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
                Get Started
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                Request Your Free Assessment
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Fill out the form with your details and we'll get back to you 
                within a few days with clear advice on your options.
              </p>

              {/* What happens next */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">What happens next?</h3>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">You receive confirmation of your submission</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">We assess your valuation and market indicators</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">You receive clear advice within a few days</p>
                </div>
              </div>

              {/* Trust badge */}
              <div className="mt-8 p-4 rounded-xl bg-accent/5 border border-accent/20 inline-flex items-center gap-3">
                <Shield className="w-6 h-6 text-accent" />
                <span className="text-foreground font-medium">100% Refund if Unsuccessful</span>
              </div>
            </motion.div>

            {/* Right - Form */}
            <motion.div
              className="bg-card rounded-3xl border border-border shadow-xl p-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" placeholder="John Smith" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input id="phone" type="tel" placeholder="0400 000 000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State & Council *</Label>
                    <Input id="state" placeholder="VIC - Melbourne City" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Property Address *</Label>
                  <Input id="address" placeholder="123 Example Street, Suburb VIC 3000" required />
                </div>

                <Button type="submit" variant="accent" size="xl" className="w-full group">
                  Submit Request
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting, you agree to our terms of service and privacy policy.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AssessmentForm;
