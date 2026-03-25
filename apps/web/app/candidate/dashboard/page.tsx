import Link from 'next/link';
import { Briefcase, FileText, CheckCircle, Clock, CalendarDays, Activity } from 'lucide-react';

export default function CandidateDashboard() {
  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Mon Tableau de Bord</h1>
          <p className="text-muted-foreground mt-1">Bienvenue dans votre espace candidat.</p>
        </div>
        <Link href="/candidate/interviews/1" className="px-5 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl shadow-[0_4px_20px_-5px_rgba(37,99,235,0.4)] hover:scale-105 transition-all">
          Lancer un entretien libre
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl"><Briefcase /></div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Candidatures</p>
              <h2 className="text-2xl font-bold">12</h2>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl"><Activity /></div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Entretiens passés</p>
              <h2 className="text-2xl font-bold">4</h2>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl"><CheckCircle /></div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Score Global IA</p>
              <h2 className="text-2xl font-bold">85/100</h2>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl"><Clock /></div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">En attente</p>
              <h2 className="text-2xl font-bold">3</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-card border border-border rounded-3xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><FileText size={20} className="text-primary" /> Dernière activité</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-background border border-border rounded-xl">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center font-bold text-muted-foreground">AC</div>
                  <div>
                    <h4 className="font-semibold">Candidature Envoyée</h4>
                    <p className="text-sm text-muted-foreground">Développeur Fullstack chez Acme Corp</p>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-1"><CalendarDays size={14} /> Il y a 2h</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-background border border-border rounded-xl">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-primary/20 text-primary rounded-lg flex items-center justify-center"><Activity size={24} /></div>
                  <div>
                    <h4 className="font-semibold">Entretien IA Terminé</h4>
                    <p className="text-sm text-muted-foreground">Score: 88/100 (Pertinence, Communication)</p>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-1"><CalendarDays size={14} /> Hier</div>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-4">Recommandées par l'IA</h3>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <Link href={`/candidate/jobs/${i}`} key={i} className="block group">
                  <div className="p-4 bg-background border border-border rounded-xl hover:border-primary/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold group-hover:text-primary transition-colors">Ingénieur Logiciel</h4>
                      <span className="px-2 py-1 bg-emerald-500/10 text-emerald-600 text-xs font-bold rounded-full">92% Match</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">TechNova Inc. • Paris, France</p>
                    <div className="text-xs text-muted-foreground flex gap-2">
                      <span className="bg-muted px-2 py-1 rounded-md">React</span>
                      <span className="bg-muted px-2 py-1 rounded-md">Node.js</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
