'use client';

import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero-section';
import WhatItDoesSection from '@/components/sections/what-it-does-section';
import AiNudgesSection from '@/components/sections/ai-nudges-section';
import FeaturesSection from '@/components/sections/features-section';
import SecuritySection from '@/components/sections/security-section';
import HowItWorksSection from '@/components/sections/how-it-works-section';
import Footer from '@/components/layout/footer';
import AppOnboardingSection from '@/components/sections/app-onboarding-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-background">
      <Header scrollY={0} />
      <main className="flex-1">
        <HeroSection />
        <AiNudgesSection />
        <AppOnboardingSection />
        <WhatItDoesSection />
        <FeaturesSection />
        <SecuritySection />
        <HowItWorksSection />
      </main>
      <Footer />
    </div>
  );
}
