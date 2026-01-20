'use client';

import { Shield, Lock, FileCheck, Building2, Users, Layers } from 'lucide-react';
import Link from 'next/link';

export default function SplitSection() {
  return (
    <section className="grid lg:grid-cols-2 min-h-[700px]">
      {/* Veterans Side - Styled with 'Chakra Blue' tone */}
      <div id="veterans" className="relative p-12 lg:p-24 flex flex-col justify-center overflow-hidden group">
        <div className="absolute inset-0 bg-slate-900 z-10" />
        <div className="absolute inset-0 bg-linear-to-br from-blue-900/40 to-slate-900/90 z-15" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1626125345510-4703419676d5?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-20 mix-blend-overlay group-hover:scale-105 transition-transform duration-[2s] z-0" />
        
        <div className="relative z-20 reveal">
          <div className="flex items-center gap-2 mb-6 text-amber-500">
            <Shield className="w-5 h-5" />
            <span className="text-xs font-bold tracking-widest uppercase">For Ex-Defence Personnel</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-serif">Transition with <br/><span className="text-amber-500">Dignity.</span></h2>
          <p className="text-slate-300 mb-10 leading-relaxed text-base md:text-lg max-w-md">
            We offer structured guidance for retired personnel seeking civilian employment. This is not a charity program, but a professional platform for skill monetisation and economic self-reliance.
          </p>
          
          <div className="space-y-6 mb-12">
            <div className="flex items-center gap-4 text-slate-200 group/item">
              <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center border border-slate-700 backdrop-blur-sm">
                <FileCheck className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Eligibility</h4>
                <p className="text-xs text-slate-400">Retired & early-separation personnel.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-200 group/item">
              <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center border border-slate-700 backdrop-blur-sm">
                <Layers className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Structure</h4>
                <p className="text-xs text-slate-400">Process-driven career pathways.</p>
              </div>
            </div>
          </div>

          <Link href="/register" className="inline-block px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold uppercase tracking-wide rounded-sm transition-colors w-fit shadow-lg shadow-amber-900/20 hover:shadow-amber-900/40 transform hover:-translate-y-1 active:scale-95">
            Register Interest
          </Link>
        </div>
      </div>

      {/* Partners Side - Styled with clean corporate aesthetic */}
      <div id="partners" className="relative p-12 lg:p-24 bg-white flex flex-col justify-center overflow-hidden group">
        <div className="absolute inset-0 bg-jali opacity-20"></div>
        
        <div className="relative z-20 reveal">
          <div className="flex items-center gap-2 mb-6 text-slate-600">
            <Building2 className="w-5 h-5" />
            <span className="text-xs font-bold tracking-widest uppercase">For Industry Partners</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 font-serif">Operational <br/>Excellence.</h2>
          <p className="text-slate-600 mb-10 leading-relaxed text-base md:text-lg max-w-md">
            Align with DefenceEx to access a pool of disciplined, compliance-ready manpower. Our partnership focuses on reducing attrition and delivering business value, not philanthropic dependency.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mb-12">
             {[
               { label: 'Reduced Attrition', icon: Users },
               { label: 'High Compliance', icon: Shield },
               { label: 'Verified Integrity', icon: Lock },
               { label: 'CSR Alignment', icon: Layers }
             ].map((item, i) => (
               <div key={i} className="flex items-center gap-3">
                 <item.icon className="w-5 h-5 text-amber-700" />
                 <span className="text-sm font-bold text-slate-800">{item.label}</span>
               </div>
             ))}
          </div>

          <button 
             onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
             className="px-8 py-4 bg-transparent border-2 border-slate-900 hover:bg-slate-900 hover:text-white text-slate-900 font-bold uppercase tracking-wide rounded-sm transition-colors w-fit shadow-sm active:scale-95 cursor-pointer"
          >
            Partnership Enquiry
          </button>
        </div>
      </div>
    </section>
  );
}
