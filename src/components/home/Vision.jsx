'use client';

import { Globe } from 'lucide-react';

export default function Vision() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-slate-950 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-amber-500/50 to-transparent"></div>
      
      <div className="max-w-5xl mx-auto px-6 relative z-10 reveal">
        <div className="inline-flex p-4 rounded-full bg-slate-900 border border-slate-800 mb-8">
          <Globe className="w-8 h-8 text-amber-600" />
        </div>
        <h2 className="text-2xl md:text-4xl font-bold text-slate-200 mb-6 leading-relaxed font-serif">
          DefenceEx functions as a <span className="text-white">transition infrastructure</span> for ex-defence personnel, bridging military experience with civilian market requirements.
        </h2>
        <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
          We facilitate dignified livelihoods through three core pillars: structured rehabilitation, employment enablement, and veteran-led entrepreneurship. Our focus is not charity, but capability translation and economic integration.
        </p>
        <div className="w-24 h-1 bg-amber-700 mx-auto mt-12 opacity-80" />
      </div>
    </section>
  );
}
