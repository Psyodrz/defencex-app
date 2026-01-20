'use client';

const ProfileCard = ({ name, role, img }) => (
  <div className="bg-stone-50 p-8 border border-stone-100 text-center group hover-lift reveal relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-amber-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-amber-600 transition-colors">
      <img src={img} alt={name} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 font-serif">{name}</h3>
    <p className="text-[10px] text-blue-900 font-bold uppercase tracking-widest mt-2 mb-4">{role}</p>
    <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
      <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
      <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
      <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
    </div>
  </div>
);

export default function AdvisoryCouncil() {
  return (
    <section id="council" className="py-16 md:py-24 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-4 gap-12 items-center">
          <div className="lg:col-span-1 reveal">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-xs mb-3 block">Governance</span>
            <h2 className="text-3xl font-bold text-slate-900 mb-6 font-serif">Advisory <br/>Council</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              Overseen by a council of distinguished industry captains and sector experts to ensure neutrality and excellence.
            </p>
            <a href="#" className="text-slate-900 font-bold underline decoration-2 decoration-amber-500 underline-offset-4 hover:text-blue-900 transition-colors">View Full Board</a>
          </div>
          
          <div className="lg:col-span-3 grid md:grid-cols-3 gap-6">
            <ProfileCard 
              name="Mr. Arun Prakash" 
              role="Chairman" 
              img="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" 
            />
            <ProfileCard 
              name="Dr. Vani Rao" 
              role="Policy Director" 
              img="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" 
            />
            <ProfileCard 
              name="Mr. K.S. Brar" 
              role="Candidate Relations" 
              img="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
