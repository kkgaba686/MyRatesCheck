import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, ArrowRight, CheckCircle2, Shield, FileUp } from "lucide-react";

const AssessmentForm = () => {
  const [files, setFiles] = useState<{ rates: File | null; photos: File[] }>({
    rates: null,
    photos: []
  });

  const handleRatesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFiles(prev => ({ ...prev, rates: e.target.files![0] }));
    }
  };

  const handlePhotosUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => ({ ...prev, photos: Array.from(e.target.files!) }));
    }
  };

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
                Start Your $10 Assessment Today
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Fill out the form with your details and upload your rates notice. 
                We'll review your valuation and get back to you within a few days 
                with clear advice on your options.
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

                {/* File uploads */}
                <div className="space-y-2">
                  <Label>Upload Rates / Valuation Notice (PDF/JPG) *</Label>
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      {files.rates ? (
                        <>
                          <FileUp className="w-8 h-8 mb-2 text-accent" />
                          <p className="text-sm text-foreground font-medium">{files.rates.name}</p>
                        </>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">
                            Click to upload or drag and drop
                          </p>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleRatesUpload}
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <Label>Upload Property Photos (Optional)</Label>
                  <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-border rounded-xl cursor-pointer bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="flex flex-col items-center justify-center">
                      {files.photos.length > 0 ? (
                        <p className="text-sm text-foreground font-medium">
                          {files.photos.length} file(s) selected
                        </p>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 mb-1 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">Add photos showing condition</p>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      multiple
                      onChange={handlePhotosUpload}
                    />
                  </label>
                </div>

                <Button type="submit" variant="accent" size="xl" className="w-full group">
                  Submit & Pay $10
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
