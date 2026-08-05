'use client';

import HeroSection from '@/components/slymc/HeroSection';
import WhatIsSLYMC from '@/components/slymc/WhatIsSLYMC';
import WhoCanParticipate from '@/components/slymc/WhoCanParticipate';
import { WhyParticipate } from '@/components/slymc/WhyParticipate';
import { Timeline } from '@/components/slymc/Timeline';
import { ExamScope } from '@/components/slymc/ExamScope';
import { Sources } from '@/components/slymc/Sources';
import { Contact } from '@/components/slymc/Contact';
import { Footer } from '@/components/slymc/Footer';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <HeroSection />
      <WhatIsSLYMC />
      <WhoCanParticipate />
      <WhyParticipate />
      <Timeline />
      <ExamScope />
      <Sources />
      <Contact />
      <Footer />
    </main>
  );
}
