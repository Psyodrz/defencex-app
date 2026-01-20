'use client';

export default function LogoStrip() {
  return (
    <div className="py-16 bg-white border-y border-stone-100 reveal relative overflow-hidden">
      <div className="bg-jali absolute inset-0 opacity-10"></div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-8">Trusted by National Leaders</p>
        <div className="relative w-full overflow-hidden mask-gradient-x">
          <div className="flex w-max animate-marquee gap-12 lg:gap-20 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
            {/* First Set */}
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">TATA <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Advanced Systems</span></span>
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">RELIANCE <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Defence</span></span>
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">L&T <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Heavy Engineering</span></span>
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">MAHINDRA <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Aerospace</span></span>
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">BHARAT <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Forge</span></span>
            
            {/* Duplicate Set for Infinite Loop */}
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">TATA <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Advanced Systems</span></span>
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">RELIANCE <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Defence</span></span>
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">L&T <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Heavy Engineering</span></span>
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">MAHINDRA <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Aerospace</span></span>
            <span className="text-xl font-bold text-slate-800 tracking-wider font-serif shrink-0">BHARAT <span className="text-amber-600 font-sans text-xs font-normal tracking-normal uppercase block">Forge</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
