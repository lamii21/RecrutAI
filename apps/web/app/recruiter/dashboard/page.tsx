import Link from 'next/link';
import { Users, Briefcase, Activity, CalendarDays, TrendingUp } from 'lucide-react';

export default function RecruiterDashboard() {
  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Espace Recruteur</h1>
          <p className="text-muted-foreground mt-1">Supervisez vos recrutements assistés par l'IA.</p>
        </div>
        <Link href="/recruiter/jobs/new" className="px-5 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl shadow-[0_4px_20px_-5px_rgba(37,99,235,0.4)] hover:scale-105 transition-all">
          + Nouvelle Offre
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Offres Actives</p>
              <h2 className="text-3xl font-bold mt-2">8</h2>
            </div>
            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl"><Briefcase size={20} /></div>
          </div>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Candidatures / Semaine</p>
              <h2 className="text-3xl font-bold mt-2">142</h2>
            </div>
            <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl"><Users size={20} /></div>
          </div>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Entretiens IA Planifiés</p>
              <h2 className="text-3xl font-bold mt-2">24</h2>
            </div>
            <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl"><CalendarDays size={20} /></div>
          </div>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10"><TrendingUp size={120} /></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Taux de Conversion</p>
              <h2 className="text-3xl font-bold mt-2">12%</h2>
            </div>
            <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl"><Activity size={20} /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-4">Entonnoir de Recrutement Global</h3>
            <p className="text-muted-foreground text-sm mb-6">Aperçu des performances de vos offres actives.</p>
            
            <div className="space-y-4">
               {/* Custom Funnel via Tailwind */}
               <div className="w-full flex">
                 <div className="w-[100%] h-12 bg-primary/20 rounded-xl flex items-center px-4 font-bold text-primary">Candidatures (100%)</div>
               </div>
               <div className="w-full flex justify-center">
                 <div className="w-[60%] h-12 bg-primary/40 rounded-xl flex items-center px-4 font-bold text-primary">Présélection IA (60%)</div>
               </div>
               <div className="w-full flex justify-center">
                 <div className="w-[30%] h-12 bg-primary/60 rounded-xl flex items-center px-4 font-bold text-primary-foreground">Entretiens Vidéo (30%)</div>
               </div>
               <div className="w-full flex justify-center">
                 <div className="w-[12%] h-12 bg-primary rounded-xl flex items-center justify-center font-bold text-primary-foreground">Retenus (12%)</div>
               </div>
            </div>
          </div>
        </section>

        <section className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h3 className="text-xl font-bold mb-4">Dernières Candidatures</h3>
          <div className="space-y-3">
             {[
               {name: 'Amine B.', job: 'Développeur Backend', score: 92, time: 'Il y a 10 min'},
               {name: 'Sarah K.', job: 'Product Owner', score: 88, time: 'Il y a 1 heure'},
               {name: 'Youssef L.', job: 'Data Analyst', score: 75, time: 'Il y a 2 heures'},
               {name: 'Lea M.', job: 'Développeur Frontend', score: 95, time: 'Hier'},
               {name: 'Omar T.', job: 'Développeur Backend', score: 60, time: 'Hier'}
             ].map((c, i) => (
                <div key={i} className="flex items-center justify-between p-3 border border-border rounded-xl hover:border-primary/50 transition-colors bg-background cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground">{c.name.charAt(0)}</div>
                    <div>
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{c.name}</h4>
                      <p className="text-xs text-muted-foreground">{c.job}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{c.time}</span>
                    <span className={`px-2 py-1 rounded bg-${c.score >= 80 ? 'emerald' : c.score >= 70 ? 'orange' : 'red'}-500/10 text-${c.score >= 80 ? 'emerald' : c.score >= 70 ? 'orange' : 'red'}-600 text-xs font-bold`}>
                      ⭐ {c.score}% Match
                    </span>
                  </div>
                </div>
             ))}
          </div>
        </section>
      </div>
    </div>
  );
}
