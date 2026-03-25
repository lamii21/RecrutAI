import { Trophy, Star, Target, Zap, Bot } from 'lucide-react';

export default function CandidateProgress() {
  const badges = [
    { title: "Débutant IA", desc: "Premier entretien IA réalisé.", unlocked: true, icon: Bot },
    { title: "Parfait Communicateur", desc: "Score de communication > 90/100.", unlocked: true, icon: Zap },
    { title: "Expert Technique", desc: "Passé 5 scénarios techniques avec succès.", unlocked: false, icon: Target },
    { title: "All-Star", desc: "Top 5% des candidats sur la plateforme.", unlocked: false, icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Ma Progression</h1>
        <p className="text-muted-foreground mt-1">Gagnez des badges en réussissant vos entretiens et atteignez le sommet.</p>
      </header>

      <div className="bg-gradient-to-br from-primary/20 via-background to-secondary/20 border border-border p-8 rounded-3xl shadow-sm flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-primary flex items-center gap-2"><Trophy /> Niveau 4 : Candidat Remarquable</h2>
          <p className="text-muted-foreground max-w-lg mt-2">Vous êtes dans le top 20% des candidats les mieux notés cette semaine. Continuez à vous entraîner !</p>
          <div className="mt-4 flex items-center gap-4">
             <div className="w-64 h-3 bg-muted rounded-full overflow-hidden">
               <div className="h-full bg-primary rounded-full w-[75%]" />
             </div>
             <span className="text-sm font-bold">750 / 1000 XP</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {badges.map((b, i) => (
           <div key={i} className={`p-6 rounded-3xl border text-center transition-all ${b.unlocked ? 'bg-card border-primary/50 shadow-md' : 'bg-background border-border opacity-50 grayscale'}`}>
             <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${b.unlocked ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
               <Trophy size={28} />
             </div>
             <h3 className="font-bold mb-1">{b.title}</h3>
             <p className="text-xs text-muted-foreground">{b.desc}</p>
           </div>
         ))}
      </div>
    </div>
  );
}
