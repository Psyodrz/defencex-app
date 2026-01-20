'use client';

import { ArrowRight, Shield, Lock, Activity } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-[#FDFBF7]">
      <div className="max-w-3xl mx-auto px-6 reveal">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-bold tracking-widest uppercase text-xs mb-3 block">Get Involved</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-serif">Institutional Engagement</h2>
          <p className="text-slate-500 text-lg leading-relaxed max-w-xl mx-auto">
             Collaborate with DefenceEx to build sustainable veteran ecosystems. Connect for partnerships, mentorship, or program inquiries.
          </p>
        </div>

        <form className="space-y-6 bg-white p-6 md:p-8 lg:p-12 rounded-sm border border-stone-100 shadow-2xl shadow-stone-200/50 relative overflow-hidden" onSubmit={(e) => e.preventDefault()}>
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-slate-900 via-amber-600 to-slate-900"></div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Full Name</label>
              <input type="text" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm focus:bg-white" placeholder="Official Name" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Organization / Department</label>
              <input type="text" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm focus:bg-white" placeholder="Affiliation" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Official Email</label>
            <input type="email" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm focus:bg-white" placeholder="name@domain.com" />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Inquiry Type</label>
            <select className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none transition-colors rounded-sm text-slate-700 text-sm focus:bg-white">
              <option>Select Intent...</option>
              <option>Candidate Registration</option>
              <option>Corporate Partnership</option>
              <option>Government Liaison</option>
            </select>
          </div>

          <button className="group w-full py-4 bg-slate-900 text-white font-bold hover:bg-blue-900 transition-all rounded-sm mt-4 shadow-lg uppercase tracking-wider text-sm flex justify-center items-center gap-2 active:scale-95">
            Submit Inquiry
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-12 flex justify-center gap-8 opacity-40">
           <div className="flex flex-col items-center gap-2">
             <Shield className="w-6 h-6 text-slate-400" />
             <span className="text-[10px] uppercase font-bold tracking-widest">Secure</span>
           </div>
           <div className="flex flex-col items-center gap-2">
             <Lock className="w-6 h-6 text-slate-400" />
             <span className="text-[10px] uppercase font-bold tracking-widest">Encrypted</span>
           </div>
           <div className="flex flex-col items-center gap-2">
             <Activity className="w-6 h-6 text-slate-400" />
             <span className="text-[10px] uppercase font-bold tracking-widest">Monitored</span>
           </div>
        </div>
      </div>
    </section>
  );
}
