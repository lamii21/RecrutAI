import Link from 'next/link';
import { CalendarDays, MapPin, Building, ChevronRight, FileCheck, Brain, Play } from 'lucide-react';

export default function ApplicationsPage() {
  const applications = [
    { title: 'Ingénieur Logiciel Full Stack', company: 'Acme Corp', date: 'Hier', status: 'En cours', color: 'blue' },
    { title: 'Product Manager Senior', company: 'TechNova', date: 'Il y a 3 jours', status: 'Entretien', color: 'orange' },
    { title: 'Développeur Frontend React', company: 'StartupX', date: 'Il y a 1 semaine', status: 'Retenue', color: 'emerald' },
    { title: 'Data Scientist', company: 'DataCo', date: 'Il y a 2 semaines', status: 'Rejetée', color: 'red' },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Mes Candidatures</h1>
        <p className="text-muted-foreground mt-1">Suivez l'évolution de vos candidatures et de vos entretiens IA.</p>
      </header>

      <div className="flex bg-card p-1 rounded-2xl mb-8 border border-border max-w-2xl shadow-sm">
        {['Toutes (12)', 'Reçues (3)', 'En cours (4)', 'Entretiens (2)'].map((tab, i) => (
          <button key={i} className={`flex-1 py-2 font-medium rounded-xl text-sm transition-all ${i === 0 ? 'bg-primary text-primary-foreground shadow' : 'text-muted-foreground hover:text-foreground'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {applications.map((app, i) => (
          <div key={i} className="bg-card w-full border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center font-bold text-muted-foreground shrink-0 border border-border">
              LOGO
            </div>
            
            <div className="flex-1 w-full">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold group-hover:text-primary transition-colors">{app.title}</h2>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground font-medium">
                    <span className="flex items-center gap-1.5 text-foreground"><Building size={16} /> {app.company}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={16} /> Paris, France</span>
                    <span className="flex items-center gap-1.5"><CalendarDays size={16} /> {app.date}</span>
                  </div>
                </div>
                <div className={`px-4 py-1.5 font-bold rounded-full text-xs shadow-sm bg-${app.color}-500/15 text-${app.color}-600 border border-${app.color}-500/20`}>
                  {app.status}
                </div>
              </div>

              {/* Status Timeline */}
              <div className="mt-6 relative">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted -translate-y-1/2 rounded-full" />
                <div className={`absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 rounded-full w-${app.status === 'En cours' ? '1/3' : app.status === 'Entretien' ? '2/3' : 'full'}`} />
                <div className="relative flex justify-between">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
                    <span className="text-[10px] uppercase font-bold text-primary">Envoyée</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ring-4 ring-background ${['En cours', 'Entretien', 'Retenue', 'Rejetée'].includes(app.status) ? 'bg-primary' : 'bg-muted'}`} />
                    <span className={`text-[10px] uppercase font-bold ${['En cours', 'Entretien', 'Retenue', 'Rejetée'].includes(app.status) ? 'text-primary' : 'text-muted-foreground'}`}>En cours</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ring-4 ring-background ${['Entretien', 'Retenue', 'Rejetée'].includes(app.status) ? 'bg-primary' : 'bg-muted'}`} />
                    <span className={`text-[10px] uppercase font-bold ${['Entretien', 'Retenue', 'Rejetée'].includes(app.status) ? 'text-primary' : 'text-muted-foreground'}`}>Entretien</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-4 h-4 rounded-full ring-4 ring-background ${['Retenue', 'Rejetée'].includes(app.status) ? 'bg-primary' : 'bg-muted'}`} />
                    <span className={`text-[10px] uppercase font-bold ${['Retenue', 'Rejetée'].includes(app.status) ? 'text-primary' : 'text-muted-foreground'}`}>Décision</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-auto flex flex-col gap-3 mt-4 md:mt-0 pl-0 md:pl-6 md:border-l border-border min-w-[200px]">
              {app.status === 'Entretien' && (
                <Link href={`/candidate/interviews/${i}`} className="w-full py-2.5 px-4 bg-primary text-primary-foreground font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-all text-sm">
                  <Play size={16} /> Lancer l'Entretien IA
                </Link>
              )}
              {app.status === 'Retenue' && (
                <Link href={`/candidate/interviews/${i}/report`} className="w-full py-2.5 px-4 bg-secondary text-secondary-foreground font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-secondary/80 transition-all text-sm border border-border">
                  <FileCheck size={16} /> Voir le Rapport
                </Link>
              )}
              {app.status !== 'Entretien' && app.status !== 'Retenue' && (
                <Link href={`/candidate/jobs/${i}`} className="w-full py-2.5 px-4 bg-secondary text-secondary-foreground font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-secondary/80 transition-all text-sm border border-border group-hover:border-primary/50">
                  <ChevronRight size={16} /> Détails de l'offre
                </Link>
              )}
              <div className="p-3 bg-muted/50 rounded-xl border border-border/50 text-xs text-muted-foreground flex items-start gap-2">
                <Brain size={14} className="shrink-0 mt-0.5 text-primary opacity-70" />
                <p>AI Score: <strong className="text-foreground">88%</strong> de matching avec vos compétences.</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
