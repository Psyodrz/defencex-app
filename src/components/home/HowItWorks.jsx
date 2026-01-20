'use client';

const ProcessStep = ({ number, title, desc, last }) => (
  <div className="relative flex-1 group reveal hover-lift p-6 rounded-sm bg-stone-50/50 hover:bg-white transition-colors border border-transparent hover:border-stone-100">
    <div className="flex flex-col lg:block items-start gap-6">
      <div className="relative">
        <div className="w-16 h-16 flex items-center justify-center bg-white border border-stone-200 text-2xl font-serif font-bold text-slate-300 shadow-sm z-10 relative group-hover:border-amber-600 group-hover:text-blue-900 group-hover:scale-110 transition-all duration-500 rounded-sm">
          {number}
        </div>
        {!last && (
          <div className="hidden lg:block absolute top-8 left-16 w-[calc(100%+4rem)] h-px bg-stone-200 z-0 group-hover:bg-amber-600/30 transition-colors duration-700" />
        )}
      </div>
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-900 transition-colors font-serif">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed max-w-xs group-hover:text-slate-700">{desc}</p>
      </div>
    </div>
  </div>
);

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 lg:py-32 bg-[#FDFBF7] relative">
      <div className="bg-jali absolute top-0 left-0 w-full h-40"></div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-24 gap-6 reveal">
          <div>
            <span className="text-amber-600 font-bold tracking-widest uppercase text-xs mb-3 flex items-center gap-2">
              <span className="w-8 h-px bg-amber-600"></span> The Process
            </span>
            <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 font-serif">Operational <br/>Framework</h2>
          </div>
          <p className="text-slate-500 max-w-xl text-left text-lg leading-relaxed">
            A structured, corporate-ready approach to talent integration designed to eliminate friction and ensure role alignment in the Indian sector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          <ProcessStep 
            number="01" 
            title="Verification" 
            desc="Professional credentials and service records are validated to ensure absolute integrity."
          />
          <ProcessStep 
            number="02" 
            title="Translation" 
            desc="Prior operational experience is mapped to relevant corporate competency frameworks."
          />
          <ProcessStep 
            number="03" 
            title="Alignment" 
            desc="Strategic matching based on leadership style, location preference, and sector expertise."
          />
          <ProcessStep 
            number="04" 
            title="Placement" 
            desc="Structured onboarding and transition support for immediate business impact."
            last={true}
          />
        </div>
      </div>
    </section>
  );
}
