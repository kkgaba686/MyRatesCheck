import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Does objecting affect my selling price?",
    answer: "No. Council valuations are used solely for calculating rates and are not market selling prices. They have no direct impact on what you can sell your property for."
  },
  {
    question: "Is this legal?",
    answer: "Absolutely. All councils and valuation authorities provide a formal objection process. Property owners have a legal right to challenge their valuations with proper evidence."
  },
  {
    question: "How long does the process take?",
    answer: "Typically 4–12 weeks depending on the council and their current workload. We'll keep you informed throughout the process."
  },
  {
    question: "Do I need to attend any meetings?",
    answer: "No. We prepare all submissions on your behalf. You simply provide the initial documentation and approve proceeding at each step."
  },
  {
    question: "What documents are required?",
    answer: "Just your rates notice or council valuation document and basic property details. Photos showing property condition are helpful but optional."
  },
  {
    question: "What if my objection is unsuccessful?",
    answer: "If no valuation reduction is achieved after all submissions, we refund all fees paid. That's our No Win, No Fee guarantee."
  }
];

const FAQSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Got questions? We've got answers.
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-2xl px-6 data-[state=open]:shadow-lg transition-shadow"
                >
                  <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
