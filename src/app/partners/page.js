'use client';

import { useScrollReveal } from '@/hooks';
import LogoStrip from '@/components/home/LogoStrip';
import SplitSection from '@/components/home/SplitSection';
import Contact from '@/components/home/Contact';

export default function PartnersPage() {
  useScrollReveal();

  return (
    <div className="pt-20">
      <div className="py-20 bg-slate-50 dark:bg-slate-900 border-b border-stone-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 font-serif">Strategic Partnerships</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
                Join the national network of organizations committed to integrating military excellence into the civilian workforce.
            </p>
        </div>
      </div>
      <LogoStrip />
      <SplitSection />
      <Contact />
    </div>
  );
}
