import { Users, Briefcase, Bot, ShieldAlert, BarChart3, Database } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Administration Plateforme</h1>
        <p className="text-muted-foreground mt-1">Supervision globale de l'IA, des coûts et de la conformité.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[{ title: 'Utilisateurs Actifs', val: '15,420', Icon: Users, color: 'blue' },
          { title: 'Total Offres', val: '1,245', Icon: Briefcase, color: 'emerald' },
          { title: 'Coûts API IA (Mois)', val: '$460.50', Icon: Bot, color: 'purple' },
          { title: 'Alertes Conformité', val: '0', Icon: ShieldAlert, color: 'emerald' }]
        .map((k, i) => (
          <div key={i} className="bg-card border border-border p-6 rounded-2xl shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{k.title}</p>
                <h2 className="text-3xl font-bold mt-2">{k.val}</h2>
              </div>
              <div className={`p-3 bg-${k.color}-500/10 text-${k.color}-500 rounded-xl`}>
                <k.Icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <section className="bg-card border border-border rounded-3xl p-6 shadow-sm">
           <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><BarChart3 className="text-primary"/> Performance du Matching IA</h3>
           <div className="h-64 flex items-end gap-4 mt-8 pb-4 border-b border-border/50">
             {/* Mock Chart */}
             {[40, 60, 45, 80, 70, 95, 85].map((h, i) => (
               <div key={i} className="flex-1 bg-primary/20 rounded-t-md hover:bg-primary transition-colors relative group">
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                   {h}% Match Moyen
                 </div>
                 <div className="w-full bg-primary rounded-t-md absolute bottom-0" style={{height: `${h}%`}}/>
               </div>
             ))}
           </div>
         </section>

         <section className="bg-card border border-border rounded-3xl p-6 shadow-sm">
           <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Database className="text-primary"/> Logs Audit & RGPD</h3>
           <div className="space-y-3">
             {[
               { acc: 'Export de données', user: 'jean@dupont.fr', time: '10:45' },
               { acc: 'Suppression Compte', user: 'marie@curie.fr', time: '09:20' },
               { acc: 'Génération Rapport IA', user: 'recruteur@tech.co', time: '08:15' },
             ].map((log, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-background border border-border rounded-xl">
                  <div>
                    <h4 className="font-semibold text-sm">{log.acc}</h4>
                    <p className="text-xs text-muted-foreground">{log.user}</p>
                  </div>
                  <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-1 rounded">{log.time}</span>
                </div>
             ))}
           </div>
         </section>
      </div>
    </div>
  );
}
