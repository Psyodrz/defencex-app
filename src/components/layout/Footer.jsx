'use client';

import Link from 'next/link';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 dark:bg-[#0F1419] text-slate-400 py-12 md:py-16 xl:py-24 border-t border-slate-900 dark:border-slate-800 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-amber-600 rounded-b-lg"></div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <Link 
            href="/" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 mb-6 group"
          >
            <div className="relative shrink-0">
               <img src="/logo.png" alt="DefenceX" className="w-8 h-8 md:w-10 md:h-10 object-contain group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xl font-bold tracking-tight text-slate-200 group-hover:text-white transition-colors uppercase leading-none font-serif">
                DefenceX
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                 <div className="h-0.5 w-3 bg-amber-600 rounded-full shrink-0"></div>
                 <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase leading-none truncate">
                  India Initiative
                </span>
              </div>
            </div>
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            A private non-profit initiative facilitating strict, policy-compliant transition infrastructure for India's ex-defence personnel. Focusing on economic integration, not charity.
          </p>
          <p className="text-xs text-slate-600">© 2026 DefenceX. All Rights Reserved. Jai Hind.</p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-amber-600">Platform</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-amber-500 transition-colors">Mission Mandate</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Industry Compliance</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Security Architecture</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">API Documentation</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-amber-600">Connect</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-amber-500 transition-colors">New Delhi HQ</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Mumbai Operations</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Bangalore Tech Hub</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Press Inquiries</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
