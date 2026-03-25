import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="px-6 py-4 flex justify-between items-center border-b border-border/40 backdrop-blur-md sticky top-0 z-50">
        <div className="font-bold text-2xl text-primary flex items-center gap-2">
          RecrutAI <span className="text-xl">✨</span>
        </div>
        <nav className="flex gap-4">
          <Link href="/login" className="px-4 py-2 font-medium hover:text-primary transition-colors">Connexion</Link>
          <Link href="/register" className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all">Commencer gratuitement</Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl leading-tight">
          Votre prochain <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Entretiens IA</span> commence ici
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12">
          Le premier système de recrutement intelligent. Simulez des entretiens vocaux, analysez vos performances et décrochez le job de vos rêves.
        </p>

        <div className="flex gap-4 z-10">
          <Link href="/register?role=CANDIDAT" className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] hover:scale-105 transition-all text-lg">Je suis Candidat</Link>
          <Link href="/register?role=RECRUTEUR" className="px-8 py-4 bg-secondary text-secondary-foreground font-bold rounded-xl hover:bg-secondary/80 transition-all text-lg border border-border">Je suis Recruteur</Link>
        </div>
      </main>
    </div>
  );
}
