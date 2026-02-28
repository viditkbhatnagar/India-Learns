import { Header } from '@/app/components/Header';
import { AdaptedHeroSection } from '@/app/components/AdaptedHeroSection';
import { PremiumCardsSection } from '@/app/components/PremiumCardsSection';
import { CareerEngine } from '@/app/components/CareerEngine';
import { PremiumLogoSection } from '@/app/components/PremiumLogoSection';
import { MathematicsOfAmbition } from '@/app/components/MathematicsOfAmbition';
import { RoadmapTimeline } from '@/app/components/RoadmapTimeline';
import { ThreePanelMomentum } from '@/app/components/ThreePanelMomentum';
import { ProofInOutcomes } from '@/app/components/ProofInOutcomes';
import { PremiumFAQ } from '@/app/components/PremiumFAQ';
import { CTASection } from '@/app/components/CTASection';
import { Footer } from '@/app/components/Footer';
import { useEffect } from 'react';

export default function App() {
  // Enable smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen relative">
      <main className="relative">
        <AdaptedHeroSection />
        <CareerEngine />
        <PremiumLogoSection />
        <PremiumCardsSection />
        <RoadmapTimeline />
        <ThreePanelMomentum />
        <MathematicsOfAmbition />
        <ProofInOutcomes />
        <PremiumFAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}