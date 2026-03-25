import Link from 'next/link';
import { Settings, Plus, PlayCircle, Edit } from 'lucide-react';

export default function ScenariosPage() {
  const scenarios = [
    { name: 'Évaluation React Senior', duration: '20 min', questions: 8, difficulty: 'Avançé' },
    { name: 'Screening Produit Junior', duration: '10 min', questions: 5, difficulty: 'Débutant' },
    { name: 'Entretien Soft Skills', duration: '15 min', questions: 6, difficulty: 'Intermédiaire' },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Scénarios d'Entretien IA</h1>
          <p className="text-muted-foreground mt-1">Configurez le comportement et les questions de votre Recruteur IA.</p>
        </div>
        <button className="px-5 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl shadow-[0_4px_20px_-5px_rgba(37,99,235,0.4)] hover:scale-105 transition-all flex items-center gap-2">
          <Plus size={18} /> Créer un Scénario
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {scenarios.map((s, i) => (
          <div key={i} className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:border-primary/50 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <Settings size={24} />
              </div>
              <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-muted text-muted-foreground">{s.difficulty}</span>
            </div>
            <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{s.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">
               {s.questions} questions générées dynamiquement • {s.duration}
            </p>
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-secondary text-secondary-foreground font-semibold text-sm rounded-lg flex items-center justify-center gap-2 hover:bg-secondary/80 border border-border">
                <Edit size={16} /> Éditer
              </button>
              <button className="px-4 py-2 bg-emerald-500/10 text-emerald-600 font-semibold text-sm rounded-lg flex items-center justify-center gap-2 hover:bg-emerald-500/20">
                <PlayCircle size={16} /> Tester
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
