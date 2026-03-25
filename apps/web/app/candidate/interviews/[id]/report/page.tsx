import Link from 'next/link';
import { Download, CheckCircle, AlertTriangle, MessageSquare, BarChart } from 'lucide-react';

export default function InterviewReport() {
  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Rapport d'Entretien IA</h1>
          <p className="text-muted-foreground mt-1">Développeur Frontend - 18 Mars 2026</p>
        </div>
        <button className="px-5 py-2.5 bg-secondary text-secondary-foreground font-semibold rounded-xl border border-border hover:bg-secondary/80 flex items-center gap-2 transition-all shadow-sm">
          <Download size={18} /> Télécharger PDF
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card border border-border p-8 rounded-3xl shadow-sm text-center">
            <h3 className="text-lg font-bold mb-4">Score Global</h3>
            <div className="w-40 h-40 mx-auto rounded-full border-[12px] border-emerald-500/20 flex flex-col items-center justify-center relative">
              {/* Circular Progress Mock */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="80" cy="80" r="68" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-emerald-500" strokeDasharray="427" strokeDashoffset="50" />
              </svg>
              <h2 className="text-4xl font-extrabold text-foreground relative z-10">88<span className="text-xl text-muted-foreground">/100</span></h2>
            </div>
            <p className="mt-6 text-emerald-600 font-bold bg-emerald-500/10 py-2 rounded-xl">Excellent Profil</p>
          </div>

          <div className="bg-card border border-border p-6 rounded-3xl shadow-sm space-y-4">
            <h3 className="font-bold">Détail des compétences</h3>
            <div>
              <div className="flex justify-between text-sm mb-1"><span className="font-medium">React & Next.js</span><span className="font-bold">95%</span></div>
              <div className="h-2 bg-muted rounded-full"><div className="h-full bg-primary rounded-full w-[95%]" /></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1"><span className="font-medium">Architecture</span><span className="font-bold">80%</span></div>
              <div className="h-2 bg-muted rounded-full"><div className="h-full bg-primary rounded-full w-[80%]" /></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1"><span className="font-medium">Communication</span><span className="font-bold">90%</span></div>
              <div className="h-2 bg-muted rounded-full"><div className="h-full bg-primary rounded-full w-[90%]" /></div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <section className="bg-card border border-border p-6 rounded-3xl shadow-sm">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><MessageSquare size={20} className="text-primary" /> Synthèse de l'IA</h3>
            <p className="text-muted-foreground leading-relaxed">
              Le candidat a démontré une excellente maîtrise technique des environnements React et Next.js. Il a su articuler clairement ses choix architecturaux concernant le SSR et le SSG. La communication globale est fluide et rassurante. Un point d'amélioration possible concerne la gestion d'états très complexes où le candidat pourrait structurer un peu plus sa pensée avant de répondre.
            </p>
          </section>

          <div className="grid grid-cols-2 gap-6">
            <section className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-3xl shadow-sm">
              <h3 className="text-emerald-700 font-bold mb-4 flex items-center gap-2"><CheckCircle size={20} /> Points Forts</h3>
              <ul className="space-y-3">
                <li className="flex gap-2 text-sm"><CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5"/> Expertise approfondie des Hooks React</li>
                <li className="flex gap-2 text-sm"><CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5"/> Bonne compréhension des enjeux SEO (Next.js)</li>
                <li className="flex gap-2 text-sm"><CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5"/> Écoute active et réponses pertinentes</li>
              </ul>
            </section>
            
            <section className="bg-orange-500/5 border border-orange-500/20 p-6 rounded-3xl shadow-sm">
              <h3 className="text-orange-700 font-bold mb-4 flex items-center gap-2"><AlertTriangle size={20} /> Axes d'amélioration</h3>
              <ul className="space-y-3">
                <li className="flex gap-2 text-sm"><AlertTriangle size={16} className="text-orange-500 shrink-0 mt-0.5"/> Hésitation sur les concepts avancés de Zustand</li>
                <li className="flex gap-2 text-sm"><AlertTriangle size={16} className="text-orange-500 shrink-0 mt-0.5"/> Tendance à être légèrement verbeux</li>
              </ul>
            </section>
          </div>
          
          <section className="bg-card border border-border p-6 rounded-3xl shadow-sm">
             <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><BarChart size={20} className="text-primary" /> Analyse Émotionnelle</h3>
             <div className="flex gap-4">
               <div className="flex-1 p-4 bg-background border border-border rounded-xl text-center">
                 <div className="text-2xl mb-1">😌</div>
                 <h4 className="font-bold text-sm">Calme</h4>
                 <p className="text-xs text-muted-foreground">Prédominant (65%)</p>
               </div>
               <div className="flex-1 p-4 bg-background border border-border rounded-xl text-center">
                 <div className="text-2xl mb-1">🤔</div>
                 <h4 className="font-bold text-sm">Réflexion</h4>
                 <p className="text-xs text-muted-foreground">Fréquent (25%)</p>
               </div>
               <div className="flex-1 p-4 bg-background border border-border rounded-xl text-center">
                 <div className="text-2xl mb-1">😰</div>
                 <h4 className="font-bold text-sm">Stress</h4>
                 <p className="text-xs text-muted-foreground">Mineur (10%)</p>
               </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
