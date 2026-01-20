'use client';

import { useScrollReveal } from '@/hooks';
import HowItWorks from '@/components/home/HowItWorks';
import Contact from '@/components/home/Contact';

export default function HowItWorksPage() {
  useScrollReveal();

  return (
    <div className="pt-20">
      <HowItWorks />
      <Contact />
    </div>
  );
}
