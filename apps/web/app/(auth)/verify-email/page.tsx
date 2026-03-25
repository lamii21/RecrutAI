import Link from 'next/link';
import { MailCheck } from 'lucide-react';

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-md bg-card/60 backdrop-blur-xl border border-border/50 p-10 rounded-[2rem] shadow-2xl relative z-10 flex flex-col items-center text-center">
        <div className="h-20 w-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_-5px_var(--primary)] text-3xl">
          <MailCheck size={40} />
        </div>
        
        <h1 className="text-3xl font-bold mb-4">Vérifiez votre email</h1>
        <p className="text-muted-foreground mb-8">
          Nous vous avons envoyé un lien de confirmation. Veuillez cliquer sur ce lien pour activer votre compte.
        </p>

        <Link href="/login" className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all text-lg flex items-center justify-center">
          Retour à la connexion
        </Link>
        
        <button className="mt-6 text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline">
          Renvoyer l'email
        </button>
      </div>
    </div>
  );
}
