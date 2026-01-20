'use client';

import { useScrollReveal } from '@/hooks';
import Contact from '@/components/home/Contact';

export default function ContactPage() {
  useScrollReveal();

  return (
    <div className="pt-20 min-h-screen flex flex-col justify-center bg-[#FDFBF7] dark:bg-[#0F1419]">
      <Contact />
    </div>
  );
}
