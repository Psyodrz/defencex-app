'use client';

import { useScrollReveal } from '@/hooks';
import SplitSection from '@/components/home/SplitSection';
import Programs from '@/components/home/Programs';
import Contact from '@/components/home/Contact';

export default function VeteransPage() {
  useScrollReveal();

  return (
    <div className="pt-20">
       <div className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">Honoring Your Service</h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                A structured path to your next command. We translate your operational discipline into corporate leadership.
            </p>
        </div>
      </div>
      <Programs />
      <SplitSection />
      <Contact />
    </div>
  );
}
