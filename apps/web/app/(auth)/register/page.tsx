'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [role, setRole] = useState<'CANDIDAT' | 'RECRUTEUR'>('CANDIDAT');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3001/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          firstName,
          lastName,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Une erreur est survenue lors de l'inscription");
      }

      // Store tokens
      localStorage.setItem('recrutai_token', data.tokens.accessToken);
      localStorage.setItem('recrutai_refresh_token', data.tokens.refreshToken);
      localStorage.setItem('recrutai_user', JSON.stringify(data.user));

      // Redirect based on role
      if (data.user.role === 'CANDIDAT') {
        router.push('/candidate/dashboard');
      } else {
        router.push('/recruiter/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center p-4 py-12">
      <div className="absolute inset-0 bg-background overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-lg bg-card/50 backdrop-blur-xl border border-border/50 p-8 rounded-3xl shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block text-2xl font-bold text-primary mb-2">RecrutAI ✨</Link>
          <h1 className="text-3xl font-bold">Créer un compte</h1>
          <p className="text-muted-foreground mt-2">Rejoignez l'avenir du recrutement</p>
        </div>

        <div className="flex bg-background p-1 rounded-xl mb-8 border border-border">
          <button 
            type="button"
            className={`flex-1 py-2 font-medium rounded-lg transition-all ${role === 'CANDIDAT' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setRole('CANDIDAT')}
          >
            Je suis Candidat
          </button>
          <button 
            type="button"
            className={`flex-1 py-2 font-medium rounded-lg transition-all ${role === 'RECRUTEUR' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setRole('RECRUTEUR')}
          >
            Je suis Recruteur
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Prénom</label>
              <input 
                type="text" 
                value={firstName} onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Nom</label>
              <input 
                type="text" 
                value={lastName} onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <input 
              type="email" 
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              required 
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Mot de passe</label>
            <input 
              type="password" 
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              required 
            />
            {/* Password strength indicator mock */}
            <div className="flex gap-1 mt-2">
              <div className={`h-1 flex-1 rounded-full ${password.length > 0 ? 'bg-red-500' : 'bg-muted'}`} />
              <div className={`h-1 flex-1 rounded-full ${password.length > 4 ? 'bg-orange-500' : 'bg-muted'}`} />
              <div className={`h-1 flex-1 rounded-full ${password.length > 8 ? 'bg-emerald-500' : 'bg-muted'}`} />
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-medium animate-in fade-in slide-in-from-top-2">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all mt-4 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Création en cours...
              </>
            ) : (
              'Créer mon compte'
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-muted-foreground">Déjà un compte ?</span>{' '}
          <Link href="/login" className="text-primary font-semibold hover:underline">Connectez-vous</Link>
        </div>
      </div>
    </div>
  );
}
