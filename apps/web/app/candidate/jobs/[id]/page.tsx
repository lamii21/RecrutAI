import Link from 'next/link';
import { ChevronLeft, Briefcase, MapPin, Building2, Calendar, DollarSign, CheckCircle2 } from 'lucide-react';

export default function JobDetailsPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <Link href="/candidate/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ChevronLeft size={16} /> Retour au tableau de bord
      </Link>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Ingénieur Logiciel Fullstack</h1>
                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <span className="flex items-center gap-1"><Building2 size={16} /> TechNova Inc.</span>
                  <span className="flex items-center gap-1"><MapPin size={16} /> Paris, France (Hybride)</span>
                  <span className="flex items-center gap-1"><Calendar size={16} /> CDI</span>
                </div>
              </div>
              <div className="px-4 py-2 bg-emerald-500/10 text-emerald-600 rounded-2xl border border-emerald-500/20 text-center">
                <div className="text-2xl font-bold">92%</div>
                <div className="text-[10px] font-bold uppercase tracking-wider">AI Match</div>
              </div>
            </div>

            <div className="prose dark:prose-invert max-w-none">
              <h3 className="text-xl font-bold mb-3">Description du poste</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nous recherchons un développeur Fullstack passionné pour rejoindre notre équipe d'ingénierie et travailler sur des solutions innovantes utilisant React, Next.js et Node.js.
              </p>
              
              <h3 className="text-xl font-bold mb-3">Missions</h3>
              <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-6">
                <li>Développement de nouvelles fonctionnalités sur l'interface utilisateur.</li>
                <li>Optimisation des performances côté serveur avec Next.js.</li>
                <li>Conception et implémentation d'APIs robustes.</li>
              </ul>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm sticky top-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2"><DollarSign size={16} /> Salaire</span>
                <span className="font-bold">55k - 75k € / an</span>
              </div>
              <div className="pt-4 space-y-3">
                <button className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-2xl shadow-lg hover:scale-[1.02] transition-all">
                  Postuler maintenant
                </button>
                <div className="flex items-center gap-2 justify-center text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                   Propulsé par le matching RecrutAI
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <h4 className="font-bold mb-4 flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500" /> Vos atouts clés</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1.5 bg-blue-500/10 text-blue-600 rounded-full font-bold">React Expert</span>
                <span className="px-3 py-1.5 bg-blue-500/10 text-blue-600 rounded-full font-bold">Next.js</span>
                <span className="px-3 py-1.5 bg-blue-500/10 text-blue-600 rounded-full font-bold">TypeScript</span>
                <span className="px-3 py-1.5 bg-muted text-muted-foreground rounded-full font-bold">Node.js</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
