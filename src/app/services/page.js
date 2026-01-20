'use client';

import { useScrollReveal } from '@/hooks';
import Programs from '@/components/home/Programs';
import Vision from '@/components/home/Vision';
import Contact from '@/components/home/Contact';

export default function ServicesPage() {
  useScrollReveal();

  return (
    <div className="pt-20">
      <Vision />
      <Programs />
      <Contact />
    </div>
  );
}
