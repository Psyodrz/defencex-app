'use client';

import { Star, CheckCircle2, ArrowRight, X, GraduationCap, ClipboardCheck, BookOpen } from 'lucide-react';
import { useState } from 'react';

const PROGRAMS_DATA = [
  {
    id: 'employment',
    title: "Employment Enablement",
    target: "Skill-to-Market Bridge",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800",
    features: [
      "Security & Facility Ops",
      "Logistics & Warehousing",
      "Infrastructure Supervision",
      "Compliance & Audit Roles"
    ],
    fullDescription: "A comprehensive bridge program designed to translate military operational experience into high-demand civilian corporate roles. We focus on sectors where discipline, vigilance, and logistical precision are premium assets.",
    requirements: [
      "Minimum 10 Years of Service",
      "Clean Service Record",
      "Basic English Proficiency",
      "Medical Fitness Category: SHAPE-1/2"
    ],
    curriculum: [
      { title: "Corporate Security Management", desc: "Access control, risk assessment, and crisis response protocols." },
      { title: "Supply Chain Logistics", desc: "Warehouse management systems (WMS), inventory control, and fleet scheduling." },
      { title: "Facility Operations", desc: "BMS monitoring, vendor management, and safety compliance (HSE)." }
    ],
    outcomes: [
      "Certified Security Manager (CSM)",
      "Logistics Supervisor Placement",
      "Corporate Real Estate Operations Role"
    ]
  },
  {
    id: 'entrepreneurship',
    title: "Veteran Entrepreneurship",
    target: "Business Model Support",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800",
    features: [
      "Security Agency Structuring",
      "Facility Mgmt Contracts",
      "Fleet & Transport Ops",
      "Technical Maint. Units"
    ],
    fullDescription: "An incubator program for veterans with leadership experience looking to build their own service-oriented businesses. We provide the legal, financial, and operational frameworks to launch successful ventures.",
    requirements: [
      "JCO / Officer Rank (Preferred)",
      "Capital Adequacy Proof",
      "Entrepreneurial Aptitude Test",
      "Proposed Business Plan Draft"
    ],
    curriculum: [
      { title: "Business Compliance", desc: "PSARA license, GST registration, and labor law compliance." },
      { title: "Financial Planning", desc: "P&L management, working capital cycles, and tax filing." },
      { title: "Client Acquisition", desc: "Tendering processes, B2B sales strategies, and contract negotiation." }
    ],
    outcomes: [
      "Registered Pvt. Ltd. / LLP Entity",
      "PSARA License Assistance",
      "First Client contract Facilitation"
    ]
  },
  {
    id: 'upskilling',
    title: "Upskilling & Transition",
    target: "Civilian Adaptation",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    features: [
      "Civilian Workplace Culture",
      "Digital Operations Tools",
      "Business & Accounting Basics",
      "Client Management Protocols"
    ],
    fullDescription: "A soft-landing program ensuring veterans can navigate the cultural and technological shifts of the civilian workplace. This module is mandatory for all successful placements.",
    requirements: [
      "Open to All Ranks",
      "Commitment to 4-Week Intensive",
      "Basic Computer Literacy",
      "Willingness to Relocate"
    ],
    curriculum: [
      { title: "Digital Literacy", desc: "MS Office Suite, Email Etiquette, and CRM basics." },
      { title: "Corporate Communication", desc: "Soft skills, hierarchy adaptation, and conflict resolution." },
      { title: "Personal Branding", desc: "LinkedIn optimization, resume building, and interview preparation." }
    ],
    outcomes: [
      "Corporate Readiness Certification",
      "Digital Proficiency Badge",
      "Professional Network Access"
    ]
  },
  {
    id: 'executive',
    title: "Executive Leadership Protocol",
    target: "C-Suite Transition",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=800",
    features: [
      "Board Governance & Strategy",
      "Corporate Finance for Leaders",
      "Investor Relations",
      "Digital Transformation Leadership"
    ],
    fullDescription: "A premier transition pathway for Senior Officers (Col / equivalent and above) moving into Board Service, C-Suite roles, or Advisory positions. Focuses on bridging the gap between command authority and corporate governance.",
    requirements: [
      "Rank: Colonel / Capt(IN) / Gp Capt & Above",
      "Strategic Command Experience",
      "Post-Graduate Qualification",
      "Board Service Intent"
    ],
    curriculum: [
      { title: "Corporate Governance", desc: "Board roles, fiduciary duties, and shareholder value maximization." },
      { title: "Strategic Finance", desc: "M&A basics, balance sheet strategy, and valuation metrics." },
      { title: "Executive Presence", desc: "Thought leadership, media handling, and stakeholder management." }
    ],
    outcomes: [
      "Independent Director Certification",
      "C-Suite Role Placement",
      "Advisory Board Membership"
    ]
  },
  {
    id: 'technical',
    title: "Technical Specialist Certification",
    target: "Engineering Corps Alignment",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    features: [
      "Telecom & 5G Infrastructure",
      "Heavy Industry Maintenance",
      "Data Center Operations",
      "Renewable Energy Systems"
    ],
    fullDescription: "Designed for Technical Officers and Personnel (EME, Signals, Engineers) to validate their deep technical expertise with industry-recognized certifications in high-growth sectors.",
    requirements: [
      "Technical Corps Background",
      "Engineering Degree / Diploma",
      "Project Management Experience",
      "Willingness for Site Roles"
    ],
    curriculum: [
      { title: "Industry 4.0", desc: "IIoT, automation systems, and predictive maintenance protocols." },
      { title: "Critical Infrastructure", desc: "Power systems, cooling grids, and physical security integration." },
      { title: "Project Compliance", desc: "safety standards (OSHA/NEBOSH), contract laws, and vendor ops." }
    ],
    outcomes: [
      "Chartered Engineer Status",
      "Project Head Placement",
      "Technical Consultant Role"
    ]
  },
  {
    id: 'advisory',
    title: "Diplomatic & Government Advisory",
    target: "Public Policy & Liaison",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=800",
    features: [
      "Defence Industrial Corridors",
      "Government Relations (GR)",
      "Think Tank Research",
      "Policy Advocacy"
    ],
    fullDescription: "Leveraging the strategic insight of veterans to shape public policy, defense procurement, and government relations. Ideal for those with diverse staff or intelligence backgrounds.",
    requirements: [
      "Staff College Qualified",
      "Policy Analysis Aptitude",
      "Excellent Drafting Skills",
      "Network in Govt/Industry"
    ],
    curriculum: [
      { title: "Public Policy Frameworks", desc: "Legislative processes, white paper drafting, and advocacy." },
      { title: "Defence Procurement", desc: "DPP analysis, offset clauses, and strategic partnerships." },
      { title: "Geopolitical Strategy", desc: "Risk assessment for MNCs operating in conflict zones." }
    ],
    outcomes: [
      "Policy Analyst Role",
      "Government Relations Officer",
      "Strategic Advisor Position"
    ]
  }
];

const ProgramCard = ({ program, onOpen }) => (
  <div className="bg-white hover-lift border border-stone-200 group rounded-sm overflow-hidden flex flex-col h-full reveal transition-all duration-500 hover:shadow-2xl">
    <div className="h-64 overflow-hidden relative image-zoom-container">
      <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-blue-900/0 transition-all z-10" />
      <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
      <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-slate-900/90 to-transparent z-20">
        <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-1">{program.target}</p>
        <h3 className="text-2xl font-bold text-white font-serif">{program.title}</h3>
      </div>
    </div>
    <div className="p-8 flex flex-col grow relative">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
        <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
      </div>
      <ul className="space-y-4 mb-8 grow mt-2">
        {program.features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 text-slate-600 text-sm group-hover:text-slate-800 transition-colors">
            <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      <button 
        onClick={() => onOpen(program)}
        className="text-xs font-bold text-slate-900 group-hover:text-amber-600 flex items-center gap-2 mt-auto uppercase tracking-widest transition-colors cursor-pointer"
      >
        View Requirements <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </div>
);

const ProgramApplicationForm = ({ program, onBack, onSubmit }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onSubmit();
    }, 2000);
  };

  if (submitted) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center h-full animate-in zoom-in-95">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-serif mb-2">Application Received</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                We have received your application for <span className="font-bold text-slate-800 dark:text-slate-200">{program.title}</span>. Our team will review your profile and contact you shortly.
            </p>
        </div>
    );
  }

  return (
    <div className="p-6 md:p-10 animate-in slide-in-from-right duration-300">
        <div className="flex items-center gap-4 mb-8 border-b border-stone-100 dark:border-slate-800 pb-6">
            <button onClick={onBack} className="p-2 hover:bg-stone-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                <ArrowRight className="w-5 h-5 rotate-180 text-slate-500" />
            </button>
            <div>
                <h3 className="text-xl font-bold text-slate-900 font-serif">Application Form</h3>
                <p className="text-xs text-amber-600 font-bold uppercase tracking-widest">{program.title}</p>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Common Fields */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Full Name</label>
                    <input required type="text" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="Official Name" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Service Number / ID</label>
                    <input required type="text" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="Service No." />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Phone Number</label>
                    <input required type="tel" className="w-full p-3 bg-stone-50 border border-stone-200 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm" placeholder="+91..." />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Email Address</label>
                    <input required type="email" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="name@email.com" />
                </div>
            </div>

            {/* Role Specific Fields */}
            {program.id === 'employment' && (
                <>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Rank at Discharge</label>
                            <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                                <option>Select Rank...</option>
                                <option>JCO</option>
                                <option>NCO</option>
                                <option>Officer</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Total Years of Service</label>
                            <input type="number" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="Ex: 15" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Preferred Corporate Role</label>
                        <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                            <option>Select Role...</option>
                            <option>Security Management</option>
                            <option>Logistics & Supply Chain</option>
                            <option>Facilities & Admin</option>
                            <option>HR & Compliance</option>
                        </select>
                    </div>
                </>
            )}

            {program.id === 'entrepreneurship' && (
                <>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Proposed Business Type</label>
                        <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                            <option>Select Business...</option>
                            <option>Security Agency</option>
                            <option>Facilities Management</option>
                            <option>Logistics / Transport Fleet</option>
                            <option>Manpower Consultancy</option>
                        </select>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Investment Capacity</label>
                            <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                                <option>Select Range...</option>
                                <option>Under ₹5 Lakhs</option>
                                <option>₹5 - ₹15 Lakhs</option>
                                <option>₹15 Lakhs+</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Do you have a core team?</label>
                            <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                                <option>No</option>
                                <option>Yes</option>
                            </select>
                        </div>
                    </div>
                </>
            )}

            {program.id === 'upskilling' && (
                <>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Highest Education Qualification</label>
                        <input type="text" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="Ex: Graduate / Diploma" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Current Location</label>
                            <input type="text" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="City, State" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Preferred Course</label>
                            <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                                <option>Select Course...</option>
                                <option>Digital Literacy</option>
                                <option>Corporate Communication</option>
                                <option>Management Basics</option>
                            </select>
                        </div>
                    </div>
                </>
            )}

            {program.id === 'executive' && (
                <>
                    <div className="grid md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Last Rank Held</label>
                            <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                                <option>Select Rank...</option>
                                <option>Colonel / Capt(IN) / Gp Capt</option>
                                <option>Brigadier / Cmde / Air Cmde</option>
                                <option>Major General & Above</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Board Experience</label>
                            <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                                <option>None</option>
                                <option>Internal Boards</option>
                                <option>Corporate Boards</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Target Role</label>
                        <input type="text" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="Ex: COO, Director, Advisory" />
                    </div>
                </>
            )}

            {program.id === 'technical' && (
                <>
                    <div className="grid md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Technical Stream</label>
                            <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                                <option>Select Stream...</option>
                                <option>Mechanical / Automobile</option>
                                <option>Electronics / Telecom</option>
                                <option>Civil / Infrastructure</option>
                                <option>IT / Cyber</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Certifications Held</label>
                            <input type="text" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="Ex: PMP, CCNA, Six Sigma" />
                        </div>
                    </div>
                </>
            )}

            {program.id === 'advisory' && (
                <>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Policy Areas of Interest</label>
                        <select className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white">
                            <option>Select Area...</option>
                            <option>Defence Procurement</option>
                            <option>Foreign Policy</option>
                            <option>Internal Security</option>
                            <option>Technology Policy</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                         <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Languages Known (Check all that apply)</label>
                         <input type="text" className="w-full p-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 focus:border-amber-600 outline-none transition-colors rounded-sm text-sm dark:text-white" placeholder="Ex: English, Hindi, French, Mandarin" />
                    </div>
                </>
            )}

            <button type="submit" className="w-full py-4 bg-slate-900 text-white font-bold uppercase tracking-wider text-xs hover:bg-slate-800 transition-colors shadow-lg mt-4">
                Submit Application
            </button>
        </form>
    </div>
  );
};

const ProgramModal = ({ program, onClose }) => {
  const [view, setView] = useState('details'); // 'details' | 'form'

  if (!program) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl animate-in zoom-in-95 duration-200 relative border border-stone-200" onClick={e => e.stopPropagation()}>
        
        {/* Header Image (Only in details view) */}
        {view === 'details' && (
            <div className="relative h-48 md:h-64">
                <div className="absolute inset-0 bg-slate-900/50 z-10" />
                <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
                <button 
                onClick={onClose}
                className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-amber-600 text-white p-2 rounded-full transition-colors"
                >
                <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-6 left-6 md:left-10 z-20">
                <div className="inline-block px-3 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest mb-2 rounded-sm">
                    {program.target}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white font-serif">{program.title}</h2>
                </div>
            </div>
        )}

        {view === 'form' ? (
            <ProgramApplicationForm 
                program={program} 
                onBack={() => setView('details')}
                onSubmit={onClose}
            />
        ) : (
            <div className="p-6 md:p-10 grid md:grid-cols-3 gap-8 md:gap-12">
                
                {/* Main Content */}
                <div className="md:col-span-2 space-y-8">
                    <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-amber-600" /> Program Overview
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                        {program.fullDescription}
                    </p>
                    </div>

                    <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                        <ClipboardCheck className="w-5 h-5 text-amber-600" /> Core Curriculum
                    </h3>
                    <div className="space-y-4">
                        {program.curriculum.map((item, idx) => (
                        <div key={idx} className="bg-stone-50 dark:bg-slate-800/50 p-4 rounded-sm border border-stone-100 dark:border-slate-700">
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">{item.title}</h4>
                            <p className="text-slate-500 dark:text-slate-400 text-xs">{item.desc}</p>
                        </div>
                        ))}
                    </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="md:col-span-1 space-y-8">
                <div className="bg-amber-50 dark:bg-amber-900/10 p-6 rounded-sm border border-amber-100 dark:border-amber-900/30">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider border-b border-amber-200 dark:border-amber-900/50 pb-2">
                        Prerequisites
                    </h3>
                    <ul className="space-y-3">
                        {program.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm">
                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 shrink-0" />
                            {req}
                        </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-green-600" /> Outcomes
                    </h3>
                    <ul className="space-y-2">
                        {program.outcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            {outcome}
                        </li>
                        ))}
                    </ul>
                </div>

                <button 
                    onClick={() => setView('form')}
                    className="w-full py-3 bg-slate-900 dark:bg-amber-600 text-white font-bold uppercase tracking-wider text-xs hover:bg-slate-800 dark:hover:bg-amber-700 transition-colors shadow-lg"
                >
                    Apply for Program
                </button>
                </div>

            </div>
        )}
      </div>
    </div>
  );
};

export default function Programs() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  // Prevent background scroll when modal is open
  if (typeof window !== 'undefined') {
    if (selectedProgram) {
      document.body.style.overflow = 'hidden';
    } else {
       document.body.style.overflow = 'unset';
    }
  }

  return (
    <section id="programs" className="py-16 md:py-24 lg:py-32 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-20 text-center max-w-3xl mx-auto reveal">
          <span className="text-amber-700 font-bold tracking-widest uppercase text-xs mb-3 block">Program Architecture</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6 font-serif">Transition Pillars</h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Structured interventions designed to align military discipline with civilian commercial requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PROGRAMS_DATA.map((program) => (
            <ProgramCard 
              key={program.id} 
              program={program} 
              onOpen={setSelectedProgram}
            />
          ))}
        </div>
      </div>

      {/* MODAL */}
      {selectedProgram && (
        <ProgramModal 
          program={selectedProgram} 
          onClose={() => setSelectedProgram(null)} 
        />
      )}
    </section>
  );
}
