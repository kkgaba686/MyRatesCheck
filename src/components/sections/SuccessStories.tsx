import { motion } from "framer-motion";
import { MapPin, TrendingDown, Quote } from "lucide-react";

const stories = [
  {
    location: "Truganina, VIC",
    type: "Residential Property",
    original: "$920,000",
    revised: "$810,000",
    savings: "$110,000",
    description: "Council valuation was based on superior comparable sales that didn't reflect the property's actual condition."
  },
  {
    location: "Kellyville, NSW",
    type: "Investor Property",
    original: "$1,150,000",
    revised: "$980,000",
    savings: "$170,000",
    description: "Initial valuation overlooked significant access limitations and noise overlays affecting the property."
  }
];

const SuccessStories = () => {
  return (
    <section className="py-24 bg-secondary/30">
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
              Success Stories
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Real Results for Property Owners
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how we've helped property owners successfully challenge their valuations 
              and reduce their council rates.
            </p>
          </motion.div>

          {/* Stories grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {stories.map((story, index) => (
              <motion.div
                key={story.location}
                className="bg-card rounded-3xl border border-border shadow-lg overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Header */}
                <div className="p-6 border-b border-border">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{story.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{story.type}</h3>
                </div>

                {/* Values */}
                <div className="p-6 bg-secondary/50">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Original</p>
                      <p className="text-xl font-semibold text-foreground line-through decoration-destructive/50">
                        {story.original}
                      </p>
                    </div>
                    <TrendingDown className="w-8 h-8 text-accent" />
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Revised</p>
                      <p className="text-xl font-bold text-accent">{story.revised}</p>
                    </div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-accent/10 border border-accent/20">
                    <p className="text-sm text-accent font-medium">
                      Valuation Reduced by {story.savings}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="p-6">
                  <div className="flex gap-3">
                    <Quote className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
