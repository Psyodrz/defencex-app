'use client';

import { useState } from 'react';
import { Shield, CheckCircle2, ChevronRight, Upload } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, you would send data to API here
  };

  if (submitted) {
    return (
        <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6">
            <div className="bg-white p-12 rounded-sm shadow-xl max-w-lg w-full text-center border-t-4 border-amber-600 animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 font-serif mb-4">Registration Complete</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                    Thank you for registering with DefenceEx. Your profile is now under review by our vetting team. You will receive an official confirmation via email within 48 hours.
                </p>
                <Link href="/" className="inline-flex items-center gap-2 text-amber-700 font-bold uppercase tracking-widest text-xs hover:text-amber-800">
                    Return to Home <ChevronRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FDFBF7]">
      {/* Header Strip */}
      <div className="bg-slate-900 text-white py-4 px-6 md:px-12 border-b border-amber-600/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
             <Link href="/" className="flex items-center gap-3 group">
                <div className="relative shrink-0">
                     <img src="/logo.png" alt="DefenceX" className="w-8 h-8 md:w-10 md:h-10 object-contain group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex flex-col min-w-0">
                    <span className="text-xl font-bold tracking-tight text-white uppercase leading-none font-serif">
                      DefenceX
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                       <div className="h-0.5 w-3 bg-amber-500 rounded-full shrink-0"></div>
                       <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase leading-none truncate">
                        India Initiative
                      </span>
                    </div>
                </div>
             </Link>
             <Link href="/" className="text-xs font-bold text-slate-400 hover:text-white uppercase tracking-widest transition-colors">
                Cancel
             </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 md:p-12 lg:py-20 animate-in slide-in-from-bottom-4 duration-500">
        
        <div className="mb-12 text-center max-w-2xl mx-auto">
             <span className="inline-block px-3 py-1 bg-amber-100/50 border border-amber-200 text-amber-800 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
                Candidate Intake Form
             </span>
             <h1 className="text-4xl md:text-5xl font-bold text-slate-900 font-serif mb-6">
                Begin Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-500">Transition.</span>
             </h1>
             <p className="text-slate-600 text-lg leading-relaxed">
                Create your verified profile to access exclusive corporate opportunities. All data is encrypted and handled in strict compliance with defence protocols.
             </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-sm shadow-xl border border-stone-200">
            
            {/* Section 1: Personal Details */}
            <div className="mb-12">
                <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900 border-b border-stone-100 pb-4 mb-6 uppercase tracking-wider">
                    <span className="w-6 h-6 bg-slate-900 text-white flex items-center justify-center rounded-full text-xs">1</span>
                    Personal Identity
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name (As per Service Record)</label>
                        <input required type="text" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-sm transition-all" placeholder="Enter Full Name" />
                    </div>
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Date of Birth</label>
                        <input required type="date" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-sm transition-all text-slate-600" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                        <input required type="email" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-sm transition-all" placeholder="name@email.com" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Mobile Number</label>
                        <div className="flex">
                            <span className="p-4 bg-stone-100 border border-stone-200 border-r-0 text-slate-500 font-bold text-sm">+91</span>
                            <input required type="tel" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-r-sm transition-all" placeholder="98765 43210" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 2: Service Details */}
            <div className="mb-12">
                <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900 border-b border-stone-100 pb-4 mb-6 uppercase tracking-wider">
                    <span className="w-6 h-6 bg-slate-900 text-white flex items-center justify-center rounded-full text-xs">2</span>
                    Service Record
                </h3>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Service</label>
                        <select className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-sm transition-all text-slate-700">
                            <option>Indian Army</option>
                            <option>Indian Navy</option>
                            <option>Indian Air Force</option>
                            <option>Coast Guard</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Rank at Discharge</label>
                        <input required type="text" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-sm transition-all" placeholder="Ex: Colonel / SUB MAJ" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Service Number</label>
                        <input required type="text" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-sm transition-all" placeholder="Ex: IC-123456" />
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8 mt-8">
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Arm / Corps / Branch</label>
                        <input required type="text" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-sm transition-all" placeholder="Ex: Infantry, Signals, Logistics" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Years of Service</label>
                        <input required type="number" className="w-full p-4 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none rounded-sm transition-all" placeholder="Years" />
                    </div>
                </div>
            </div>

            {/* Section 3: Professional intent */}
             <div className="mb-12">
                <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900 border-b border-stone-100 pb-4 mb-6 uppercase tracking-wider">
                    <span className="w-6 h-6 bg-slate-900 text-white flex items-center justify-center rounded-full text-xs">3</span>
                    Transition Goals
                </h3>
                <div className="space-y-6">
                    <div className="space-y-3">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Preferred Career Tracks (Select up to 3)</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {['Op Logistics', 'Corporate Security', 'Facility Mgmt', 'HR & Admin', 'Project Mgmt', 'Cyber Security', 'Aviation', 'Marine Ops'].map((skill) => (
                                <label key={skill} className="flex items-center gap-3 p-4 border border-stone-200 rounded-sm cursor-pointer hover:border-amber-500 hover:bg-amber-50/50 transition-all group">
                                    <input type="checkbox" className="w-4 h-4 text-amber-600 rounded-sm border-stone-300 focus:ring-amber-500" />
                                    <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">{skill}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2 pt-4">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Resume / Bio-Data (Optional)</label>
                        <div className="border-2 border-dashed border-stone-300 rounded-sm p-8 text-center hover:border-amber-500 hover:bg-amber-50/30 transition-all cursor-pointer group">
                             <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2 group-hover:text-amber-500" />
                             <p className="text-sm text-slate-600 font-medium">Click to upload or drag and drop</p>
                             <p className="text-xs text-slate-400 mt-1">PDF or DOCX (Max 5MB)</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-6 border-t border-stone-200">
                <button type="submit" className="w-full py-5 bg-slate-900 text-white font-bold uppercase tracking-widest text-sm hover:bg-amber-600 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transform">
                    Submit Registration
                </button>
                <p className="text-center text-xs text-slate-400 mt-4">
                    By submitting, you agree to our <a href="#" className="underline hover:text-amber-600">Privacy Policy</a> and confirm that all service details are accurate.
                </p>
            </div>

        </form>
      </div>
    </main>
  );
}
