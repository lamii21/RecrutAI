'use client';

import { useState } from 'react';
import { Sparkles, Video, GripHorizontal, MoreVertical } from 'lucide-react';

const initialColumns = [
  { id: 'RECEIVED', title: 'Nouvelles (2)', items: [{ id: 1, name: 'Alice F.', score: 88 }] },
  { id: 'SCREENING', title: 'En cours (1)', items: [{ id: 2, name: 'Bob T.', score: 75 }] },
  { id: 'INTERVIEW', title: 'Entretien (1)', items: [{ id: 3, name: 'Charlie R.', score: 92 }] },
  { id: 'OFFER', title: 'Retenus (0)', items: [] },
  { id: 'REJECTED', title: 'Rejetés (0)', items: [] },
];

export default function KanbanPipeline() {
  // Simple mock layout for dnd-kit representation without full dnd-kit setup
  const [columns] = useState(initialColumns);

  return (
    <div className="min-h-[100dvh] bg-background flex flex-col">
      <header className="p-6 border-b border-border mb-4 bg-card/50 backdrop-blur">
        <h1 className="text-2xl font-bold flex items-center gap-3">
          Pipeline : Ingénieur Logiciel Frontend
          <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-blue-500/10 text-blue-600 border border-blue-500/20">Active</span>
        </h1>
        <p className="text-muted-foreground mt-1">Glissez-déposez les candidats pour mettre à jour leur statut.</p>
      </header>

      <div className="flex-1 overflow-x-auto p-6 pt-2">
        <div className="flex gap-6 h-full items-start min-w-max">
          {columns.map((col) => (
            <div key={col.id} className="w-80 bg-card border border-border rounded-3xl p-4 shadow-sm flex flex-col h-[75vh]">
              <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="font-bold text-sm tracking-wide">{col.title}</h3>
                <button className="text-muted-foreground hover:text-foreground"><MoreVertical size={16}/></button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 p-1">
                {col.items.map(item => (
                  <div key={item.id} className="bg-background border border-border p-4 rounded-2xl shadow-sm hover:shadow transition-shadow group relative handle cursor-grab">
                    <GripHorizontal className="absolute right-3 top-3 text-muted opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
                    
                    <div className="flex gap-3 mb-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center font-bold">{item.name.charAt(0)}</div>
                      <div>
                        <h4 className="font-semibold text-sm">{item.name}</h4>
                        <div className="text-xs mt-0.5 flex gap-1">
                          <span className={`px-1.5 rounded items-center gap-0.5 inline-flex font-bold ${item.score > 80 ? 'bg-emerald-500/10 text-emerald-600' : 'bg-orange-500/10 text-orange-600'}`}>
                            <Sparkles size={10} /> {item.score}% AI Match
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 py-1.5 text-xs bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors border border-border">
                        Voir Profil
                      </button>
                      {col.id === 'SCREENING' && (
                         <button className="py-1.5 px-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-sm">
                           <Video size={14} />
                         </button>
                      )}
                    </div>
                  </div>
                ))}
                
                {col.items.length === 0 && (
                  <div className="h-24 border-2 border-dashed border-border rounded-2xl flex items-center justify-center text-muted-foreground text-sm font-medium">
                    Déposer ici
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Importing MoreVertical at the top...
import { MoreVertical as MV } from 'lucide-react';
// Overriding top to avoid conflict if already imported
