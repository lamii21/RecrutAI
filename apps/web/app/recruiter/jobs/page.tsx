import Link from 'next/link';
import { Users, MoreVertical } from 'lucide-react';

export default function RecruiterJobs() {
  const jobs = [
    { title: 'Ingénieur Logiciel Frontend', level: 'Senior', applicants: 45, avgScore: 82, status: 'Active', id: 1 },
    { title: 'Product Manager', level: 'Confirmé', applicants: 120, avgScore: 76, status: 'Active', id: 2 },
    { title: 'Data Scientist', level: 'Junior', applicants: 15, avgScore: 60, status: 'Clôturée', id: 3 },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Mes Offres d'Emploi</h1>
          <p className="text-muted-foreground mt-1">Gérez vos publications et les pipelines de candidats.</p>
        </div>
        <Link href="/recruiter/jobs/new" className="px-5 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl shadow hover:bg-primary/90 transition-all">
          + Nouvelle Offre
        </Link>
      </header>

      <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-muted/50 text-muted-foreground font-medium border-b border-border text-sm">
              <th className="p-4">Poste</th>
              <th className="p-4">Niveau</th>
              <th className="p-4">Candidatures</th>
              <th className="p-4">Score Moyen IA</th>
              <th className="p-4">Statut</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                <td className="p-4">
                  <h3 className="font-bold">{job.title}</h3>
                </td>
                <td className="p-4 text-muted-foreground">{job.level}</td>
                <td className="p-4 font-semibold flex items-center gap-1.5"><Users size={16} className="text-primary"/> {job.applicants}</td>
                <td className="p-4">
                  {job.status === 'Active' ? (
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-600 rounded font-bold text-sm">{job.avgScore}%</span>
                  ) : (
                    <span className="text-muted-foreground text-sm">-</span>
                  )}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${job.status === 'Active' ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20' : 'bg-muted text-muted-foreground'}`}>{job.status}</span>
                </td>
                <td className="p-4 flex gap-2 items-center">
                  <Link href={`/recruiter/jobs/${job.id}/pipeline`} className="text-sm px-3 py-1.5 bg-secondary text-secondary-foreground font-semibold rounded hover:bg-secondary/80 outline outline-1 outline-border">
                    Voir Pipeline
                  </Link>
                  <button className="p-1.5 text-muted-foreground hover:bg-muted rounded transition-colors"><MoreVertical size={16}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
