'use client';

import { useState, useEffect, useRef } from 'react';
import { TrendingUp, Users, Building, Award } from 'lucide-react';

const AnimatedCounter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const endValue = parseInt(end.toString().replace(/,/g, ''), 10);
    const incrementTime = Math.abs(Math.floor(duration / endValue));
    
    // For large numbers, increment by larger chunks to fit duration
    const step = Math.max(1, Math.ceil(endValue / (duration / 16))); 
    
    const timer = setInterval(() => {
      start += step;
      if (start >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration, isVisible]);

  return (
    <span ref={countRef} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const MetricCard = ({ icon: Icon, value, label, subtext, delay }) => (
  <div className={`relative p-8 group reveal ${delay}`}>
    <div className="absolute inset-0 bg-slate-900/50 -skew-x-12 rounded-sm border border-slate-700/50 group-hover:border-amber-500/50 transition-colors duration-500"></div>
    <div className="absolute inset-0 bg-linear-to-br from-slate-800/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    
    <div className="relative z-10 text-center">
      <div className="w-16 h-16 mx-auto mb-6 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 text-amber-500 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-500 shadow-xl shadow-black/20">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif tracking-tight">
        <AnimatedCounter end={value} suffix="+" />
      </h3>
      <p className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-3">{label}</p>
      <p className="text-slate-400 text-xs leading-relaxed max-w-[150px] mx-auto">{subtext}</p>
    </div>
  </div>
);

export default function ImpactMetrics() {
  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden border-y border-slate-900">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-amber-900/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
           <MetricCard 
             icon={Users}
             value="5400"
             label="Veterans Placed"
             subtext="Across 12+ strategic sectors"
             delay="delay-0"
           />
           <MetricCard 
             icon={Building}
             value="85"
             label="Corporate Partners"
             subtext="Fortune 500 & Lead Industries"
             delay="delay-100"
           />
           <MetricCard 
             icon={TrendingUp}
             value="120"
             label="Crore Value Added"
             subtext="Annual economic impact generated"
             delay="delay-200"
           />
           <MetricCard 
             icon={Award}
             value="98"
             label="% Retention Rate"
             subtext="Exceeding industry standards"
             delay="delay-300"
           />
        </div>
      </div>
    </section>
  );
}
