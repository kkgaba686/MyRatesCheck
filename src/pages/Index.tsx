import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import SavingsExample from "@/components/sections/SavingsExample";
import PricingSection from "@/components/sections/PricingSection";
import SuccessStories from "@/components/sections/SuccessStories";
import FAQSection from "@/components/sections/FAQSection";
import AssessmentForm from "@/components/sections/AssessmentForm";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <section id="problem">
          <ProblemSection />
        </section>
        <section id="how-it-works">
          <HowItWorksSection />
        </section>
        <SavingsExample />
        <section id="pricing">
          <PricingSection />
        </section>
        <section id="success-stories">
          <SuccessStories />
        </section>
        <section id="faq">
          <FAQSection />
        </section>
        <AssessmentForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
