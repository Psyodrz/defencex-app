'use client';

import { useState, useEffect } from 'react';
import { Shield, ChevronRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide main navigation on register page or other standalone pages
  if (pathname === '/register') return null;

  const navLinks = [
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Services', href: '/services' },
    { name: 'Advisory Board', href: '/advisory-board' },
    { name: 'Partners', href: '/partners' },
  ];

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-stone-200/50 py-3 shadow-sm' : 'bg-transparent border-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 xl:px-12 flex justify-between items-center">
        {/* Logo Area */}
        <Link 
          href="/" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 group cursor-pointer relative z-10"
        >
          <div className="relative shrink-0">
             <img src="/logo.png" alt="DefenceX" className="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className={`text-xl font-bold tracking-tight uppercase leading-none font-serif ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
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
        
        {/* Desktop Nav - Optimized Spacing */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="relative text-xs font-bold text-slate-600 hover:text-blue-900 transition-colors uppercase tracking-widest group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          
          <div className="flex items-center gap-4 pl-2">
            <Link href="/portal" className="px-5 py-2.5 bg-slate-900 text-stone-50 text-xs font-bold uppercase tracking-wide hover:bg-blue-900 transition-all rounded-sm shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center gap-2 group whitespace-nowrap">
              Portal Access
              <ChevronRight className="w-3 h-3 text-amber-500 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4 z-50">
            <button className="text-slate-900 p-2 hover:bg-slate-100 rounded-full transition-colors" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-[#FDFBF7] z-40 flex flex-col pt-24 px-8 animate-in slide-in-from-top-5 duration-300">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-serif text-slate-900 border-b border-stone-200 pb-4"
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 pt-4">
                <Link href="/portal" onClick={() => setIsOpen(false)} className="w-full py-4 bg-slate-900 text-stone-50 text-sm font-bold uppercase tracking-wide hover:bg-blue-900 transition-all rounded-sm shadow-xl flex items-center justify-center gap-2 group active:scale-95">
                  Portal Access
                  <ChevronRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
