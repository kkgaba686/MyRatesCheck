import { Shield } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Why Valuations Are Wrong", href: "#problem" },
  { label: "About Us", href: "#about" },
  { label: "FAQs", href: "#faq" },
  { label: "Start Assessment", href: "#assessment-form" },
];

const Footer = () => {
  return (
    <footer className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Top section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <Shield className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <span className="font-bold text-xl text-primary-foreground block">
                  Council Rate Review
                </span>
                <span className="text-primary-foreground/60 text-sm">
                  Fair valuations for every property owner
                </span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">$40</p>
                <p className="text-primary-foreground/60 text-xs">Max Cost</p>
              </div>
              <div className="w-px h-10 bg-primary-foreground/20" />
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">100%</p>
                <p className="text-primary-foreground/60 text-xs">Refund Guarantee</p>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="text-center mb-8 max-w-3xl mx-auto">
            <p className="text-primary-foreground/50 text-sm leading-relaxed">
              We are not registered valuers and do not act as agents for councils or valuation authorities. 
              We provide professional assistance in preparing valuation objection cases based on publicly 
              available data, experience, and documentation supplied by the property owner. All objections 
              must be submitted by the property owner through the official Valuer-General or valuation 
              authority process applicable in their state.
            </p>
          </div>

          {/* Bottom */}
          <div className="border-t border-primary-foreground/10 pt-8 text-center">
            <p className="text-primary-foreground/50 text-sm">
              © {new Date().getFullYear()} Council Valuation Support Service | All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
