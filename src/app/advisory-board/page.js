'use client';

import { useScrollReveal } from '@/hooks';
import AdvisoryCouncil from '@/components/home/AdvisoryCouncil';
import Contact from '@/components/home/Contact';

export default function AdvisoryBoardPage() {
  useScrollReveal();

  return (
    <div className="pt-20">
      <AdvisoryCouncil />
      <Contact />
    </div>
  );
}
