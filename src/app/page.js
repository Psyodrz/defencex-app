'use client';

import { useScrollReveal } from '@/hooks';
import ImpactMetrics from '@/components/home/ImpactMetrics';
import Testimonials from '@/components/home/Testimonials';
import Hero from '@/components/home/Hero';
import LogoStrip from '@/components/home/LogoStrip';
import HowItWorks from '@/components/home/HowItWorks';
import Programs from '@/components/home/Programs';
import AdvisoryCouncil from '@/components/home/AdvisoryCouncil';
import SplitSection from '@/components/home/SplitSection';
import Vision from '@/components/home/Vision';
import Contact from '@/components/home/Contact';

export default function DefenceXApp() {
  useScrollReveal();

  return (
    <div className="font-sans antialiased selection:bg-amber-200 selection:text-amber-900">
      <Hero />
      <LogoStrip />
      <ImpactMetrics />
      <HowItWorks />
      <Programs />
      <SplitSection />
      <Testimonials />
      <AdvisoryCouncil />
      <Vision />
      <Contact />
    </div>
  );
}
