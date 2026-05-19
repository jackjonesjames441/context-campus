import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogosBar from "@/components/LogosBar";
import KPISection from "@/components/KPISection";
import AnalyticsSection from "@/components/AnalyticsSection";
import ModulesSection from "@/components/ModulesSection";
import WhoSection from "@/components/WhoSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <LogosBar />
      <KPISection />
      <AnalyticsSection />
      <ModulesSection />
      <WhoSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
