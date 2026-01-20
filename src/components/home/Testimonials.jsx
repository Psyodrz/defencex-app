'use client';

import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    text: "The discipline and operational clarity that DefenceX candidates bring to our logistics chain is unmatched. They don't just manage; they command ownership.",
    author: "Rajesh Malhotra",
    role: "VP Operations, Reliance Defence",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    id: 2,
    text: "Transitioning after 20 years in the Navy was daunting. DefenceX didn't just find me a job; they translated my service record into a corporate leadership manifesto.",
    author: "Cdr. (Retd) Amitav Roy",
    role: "Head of Security, Tata Motors",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    id: 3,
    text: "We needed leaders who could thrive in high-pressure environments. The veterans we hired through DefenceX have become the backbone of our crisis management team.",
    author: "Sarah Jenkins",
    role: "HR Director, L&T Heavy Engg",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    rating: 5
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));
  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));

  return (
    <section className="py-20 md:py-32 bg-[#FDFBF7] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-500/5 skew-x-[-20deg]"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-200/50 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Content */}
          <div className="lg:w-1/3 reveal">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-xs mb-3 flex items-center gap-2">
              <span className="w-8 h-px bg-amber-600"></span> Voices of Transition
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 font-serif mb-6">Commanding <br/>Respect.</h2>
            <p className="text-slate-500 leading-relaxed mb-8">
              Real stories of successful reintegration and corporate excellence. The bridge between service and society is built on these successes.
            </p>
            
            <div className="flex gap-4">
              <button onClick={prev} className="p-4 rounded-full border border-slate-200 hover:border-amber-600 hover:text-amber-600 transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={next} className="p-4 rounded-full border border-slate-200 hover:border-amber-600 hover:text-amber-600 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Carousel */}
          <div className="lg:w-2/3 w-full reveal delay-200">
            <div className="relative min-h-[400px]">
              {TESTIMONIALS.map((item, idx) => (
                <div 
                  key={item.id}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${
                    idx === current ? 'opacity-100 translate-x-0 z-10' : 
                    idx < current ? 'opacity-0 -translate-x-12' : 'opacity-0 translate-x-12'
                  }`}
                >
                  <div className="bg-white p-8 md:p-12 rounded-sm shadow-2xl shadow-slate-200 border-l-4 border-amber-500 relative">
                    <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-100 fill-slate-100" />
                    
                    <div className="flex gap-1 mb-6">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                      ))}
                    </div>

                    <blockquote className="text-xl md:text-2xl text-slate-700 font-serif italic mb-8 leading-relaxed">
                      "{item.text}"
                    </blockquote>

                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-slate-100">
                        <img src={item.image} alt={item.author} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">{item.author}</h4>
                        <p className="text-xs text-amber-600 font-bold">{item.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
