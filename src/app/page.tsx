import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import BenefitPreview from "@/components/landing/BenefitPreview";
import OnboardingPreview from "@/components/landing/OnboardingPreview";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <BenefitPreview />
      <OnboardingPreview />
      <Footer />
    </main>
  );
}
