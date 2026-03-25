import Link from 'next/link';
import { Search, MapPin, Briefcase, Filter } from 'lucide-react';

export default function JobOffers() {
  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Explorer les Offres</h1>
        <p className="text-muted-foreground mt-1">Trouvez le poste idéal grâce à notre algorithme de matching.</p>
      </header>

      <div className="flex gap-8">
        <aside className="w-64 shrink-0 space-y-6 hidden md:block">
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 mb-4"><Filter size={18} /> Filtres</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold mb-2 block">Secteur</label>
                <select className="w-full p-2 rounded-lg bg-background border border-border focus:ring-2 focus:ring-primary/50 text-sm">
                  <option>Tous les secteurs</option>
                  <option>Technologie</option>
                  <option>Finance</option>
                  <option>Santé</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block">Type de contrat</label>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded bg-background border-border text-primary" /> CDI</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded bg-background border-border text-primary" /> CDD</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded bg-background border-border text-primary" /> Freelance</label>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block">Modalité</label>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded bg-background border-border text-primary" /> Sur site</label>
                  <label className="flex items-center gap-2"><input type="checkbox" className="rounded bg-background border-border text-primary" /> Télétravail</label>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-2 bg-secondary text-secondary-foreground font-semibold rounded-lg text-sm transition-colors hover:bg-secondary/80">
              Appliquer les filtres
            </button>
          </div>
        </aside>

        <main className="flex-1 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <input 
              type="text" 
              placeholder="Rechercher par titre, compétence ou entreprise..." 
              className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm text-lg transition-all"
            />
          </div>

          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Affichage de 128 offres disponibles</span>
            <select className="bg-transparent text-foreground font-medium outline-none">
              <option>Tri par défaut</option>
              <option>Meilleur Match IA</option>
              <option>Plus récent</option>
            </select>
          </div>

          <div className="space-y-4">
            {[94, 88, 76, 60, 45].map((match, i) => (
              <div key={i} className="bg-card w-full border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group flex items-start gap-4 cursor-pointer">
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center font-bold text-muted-foreground shrink-0 border border-border">
                  LOGO
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-bold group-hover:text-primary transition-colors">Développeur Frontend Senior</h2>
                      <p className="text-muted-foreground mt-1 text-sm font-medium">Acme Corporation</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                       <span className={`px-3 py-1 font-bold rounded-full text-sm shadow-sm ${match > 80 ? 'bg-emerald-500/15 text-emerald-600 border border-emerald-500/20' : match > 60 ? 'bg-orange-500/15 text-orange-600 border border-orange-500/20' : 'bg-red-500/15 text-red-600 border border-red-500/20'}`}>
                         ⭐ {match}% Match IA
                       </span>
                       <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={12} /> il y a 2h</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 mt-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><MapPin size={16} /> Paris (Hybride)</span>
                    <span className="flex items-center gap-1.5"><Briefcase size={16} /> CDI</span>
                  </div>

                  <div className="flex justify-between items-end mt-4">
                    <div className="flex gap-2">
                      <span className="px-2.5 py-1 bg-secondary text-secondary-foreground rounded-lg text-xs font-semibold">React</span>
                      <span className="px-2.5 py-1 bg-secondary text-secondary-foreground rounded-lg text-xs font-semibold">TypeScript</span>
                      <span className="px-2.5 py-1 bg-secondary text-secondary-foreground rounded-lg text-xs font-semibold">Tailwind CSS</span>
                    </div>
                    <Link href={`/candidate/jobs/${i}`} className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg shadow hover:bg-primary/90 transition-colors text-sm">
                      Voir l'offre
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
