import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BrandsBanner from "@/components/BrandsBanner";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import VerticalConveyorAnimation from "@/components/VerticalConveyorAnimation";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        {/* Wrapper for vertical conveyor from Expertise to Footer */}
        <BrandsBanner />
        <div className="relative">
          <VerticalConveyorAnimation />
          <ExpertiseSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
