'use client';

import { ChevronRight, Landmark, Lock, Award } from 'lucide-react';
import { useParallax } from '@/hooks';

export default function Hero() {
  const scrollOffset = useParallax();
  
  return (
    <section className="relative pt-24 pb-12 md:pt-32 md:pb-20 lg:pb-32 min-h-screen flex items-center overflow-hidden bg-[#FDFBF7]">
      {/* Dynamic Background with Parallax */}
      <div 
        className="absolute right-0 top-0 w-full lg:w-3/5 h-[120%] reveal delay-200"
        style={{ transform: `translateY(${scrollOffset * 0.2}px)` }}
      >
        <div className="absolute inset-0 bg-slate-900/30 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-linear-to-r from-[#FDFBF7] via-[#FDFBF7]/60 to-transparent z-20 lg:via-[#FDFBF7]/80" />
        <img 
          // Using a specific ID for New Delhi/Indian Government feel
          src="https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&q=80&w=2000" 
          alt="Raisina Hill Architecture" 
          className="w-full h-full object-cover grayscale opacity-100"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-30">
        <div className="max-w-3xl reveal">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/50 backdrop-blur-md border border-stone-200 rounded-full mb-10 shadow-sm hover:shadow-md transition-shadow cursor-default">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-600"></span>
            </span>
            <span className="text-[10px] font-bold tracking-widest text-slate-600 uppercase">Mission: National Talent Integration</span>
          </div>
          
          <h1 className="text-[clamp(28px,7vw,36px)] md:text-[clamp(40px,5vw,56px)] xl:text-[clamp(56px,4vw,72px)] font-bold text-slate-900 tracking-tight leading-none mb-8 font-serif">
            Proven leadership for <br/>
            <span className="text-gradient-gold">New India.</span>
          </h1>
          
          <p className="text-xl text-slate-600 leading-relaxed max-w-xl mb-12 border-l-4 border-amber-600 pl-6 relative">
             <span className="absolute -left-1 top-0 w-1 h-1/2 bg-slate-900"></span>
             The definitive national platform connecting senior professionals and technical experts with high-impact roles in Bharat&apos;s industrial base.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="#veterans" className="group flex items-center justify-center gap-3 px-10 py-5 bg-slate-900 text-white font-bold tracking-wide text-xs uppercase rounded-sm hover:bg-blue-900 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95 overflow-hidden relative w-full sm:w-auto max-w-[320px] sm:max-w-none mx-auto sm:mx-0">
              <div className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              For Candidates
              <ChevronRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#partners" className="flex items-center justify-center gap-3 py-3 px-0 bg-transparent text-slate-900 underline underline-offset-4 md:px-10 md:py-5 md:bg-white md:no-underline md:border md:border-slate-200 md:font-bold md:tracking-wide md:text-xs md:uppercase md:rounded-sm md:hover:border-amber-600/50 md:hover:bg-amber-50 md:transition-all md:shadow-sm md:hover:shadow-lg md:hover:-translate-y-1 md:active:scale-95 text-sm">
              For Companies
            </a>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-stone-200/60 pt-8 max-w-lg">
            {[
              { label: 'Govt Aligned', sub: 'Industry Standards', icon: Landmark },
              { label: 'Secure Grid', sub: 'AES-256 Encryption', icon: Lock },
              { label: 'ISO 27001', sub: 'Data Sovereignty', icon: Award }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-1 group cursor-default">
                <div className="flex items-center gap-2 mb-1">
                  <stat.icon className="w-4 h-4 text-amber-600 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">{stat.label}</span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium">{stat.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
