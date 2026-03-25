'use client';

import { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, Square, Activity } from 'lucide-react';

export default function InterviewSimulation() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: "Bonjour Jean ! J'ai bien reçu votre candidature pour le poste d'Ingénieur Frontend. Votre expérience de 5 ans sur React est très intéressante. Pour commencer, pouvez-vous me parler du projet le plus complexe que vous ayez géré ?" }
  ]);

  const [userInput, setUserInput] = useState('');
  const [metrics, setMetrics] = useState({ technicalScore: 0, confidence: 80, sentiment: 'neutre' });
  const [phase, setPhase] = useState<'intro' | 'tech' | 'soft' | 'closing'>('intro');
  const [exchangeCount, setExchangeCount] = useState(0);
  const [isAiTyping, setIsAiTyping] = useState(false);

  const PHASE_LOGIC = {
    intro: [
      "Parlez-moi d'un projet dont vous êtes particulièrement fier.",
      "Qu'est-ce qui vous a attiré dans cette offre d'Ingénieur Logiciel ?"
    ],
    tech: [
      "Comment gérez-vous la dette technique dans vos projets ?",
      "Quelle est votre approche pour tester la robustesse de votre code ?",
      "Expliquez-moi un concept complexe que vous avez dû expliquer à un non-technique."
    ],
    soft: [
      "Racontez-moi une fois où vous avez dû gérer un conflit dans votre équipe.",
      "Comment organisez-vous votre veille technologique au quotidien ?",
      "Quelle est la décision technique la plus difficile que vous ayez prise ?"
    ],
    closing: [
      "Merci pour ces précisions. Avez-vous des questions pour nous ?",
      "C'était un plaisir. Quelles sont vos attentes pour ce poste ?"
    ]
  };
  const handleSendText = () => {
    if (!userInput.trim()) return;
    
    setTranscript(prev => [...prev, { role: 'user', text: userInput }]);
    const currentInput = userInput;
    setUserInput('');

    // Simulate AI Processing & Real-time Evaluation
    setIsAiTyping(true);
    setTimeout(() => {
      const text = currentInput.toLowerCase();
      let response = "";
      let newMetrics = { ...metrics };
      let newPhase = phase;
      let newCount = exchangeCount + 1;

      // Logic: Transition phases based on count
      if (newCount === 2) newPhase = 'tech';
      if (newCount === 5) newPhase = 'soft';
      if (newCount === 8) newPhase = 'closing';

      // Reactive Keyword Logic (Overrides Phase if keyword found)
      if (text.includes("react")) {
        response = "D'accord, et comment gérez-vous les performances (Rerenders) dans vos applications React ?";
        newMetrics.technicalScore += 10;
      } else if (text.includes("node")) {
        response = "Node.js est idéal pour le backend. Avez-vous de l'expérience avec TypeScript côté serveur ?";
        newMetrics.technicalScore += 10;
      } else if (text.includes("micro")) {
        response = "Les microservices demandent une orchestration complexe. Utilisez-vous Docker ou Kubernetes ?";
        newMetrics.technicalScore += 15;
      } else {
        // Pick from current phase
        const questions = PHASE_LOGIC[newPhase];
        response = questions[Math.floor(Math.random() * questions.length)];
      }

      setTranscript(prev => [...prev, { role: 'ai', text: response }]);
      setMetrics({
        ...newMetrics,
        confidence: Math.min(100, Math.max(50, newMetrics.confidence + (Math.random() * 10 - 5)))
      });
      setPhase(newPhase);
      setExchangeCount(newCount);
      setIsAiTyping(false);
    }, 1500);
  };

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  const simulateAiResponse = (userText?: string) => {
    const text = (userText || "").toLowerCase();
    let response = "C'est très intéressant. Pouvez-vous me donner plus de détails sur cet aspect de votre parcours ?";
    
    if (text.includes("react")) response = "C'est un excellent framework. Comment gérez-vous les performances dans vos applications React volumineuses ?";
    if (text.includes("node")) response = "Node.js est puissant. Quel framework de backend préférez-vous : Express, Fastify ou NestJS ?";
    if (text.includes("micro")) response = "Les microservices sont complexes. Comment gérez-vous l'authentification partagée entre vos différents services ?";
    if (text.includes("equipe")) response = "La culture d'équipe est vitale. Pouvez-vous me raconter une fois où vous avez dû résoudre un désaccord technique ?";

    setTranscript(prev => [...prev, { role: 'ai', text: response }]);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <div className="flex-1 p-6 md:p-10 flex flex-col">
        <header className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            Entretien en cours...
          </h1>
          <button className="px-4 py-2 bg-destructive text-destructive-foreground font-bold rounded-lg shadow flex items-center gap-2 hover:bg-destructive/90">
            <Square fill="currentColor" size={14}/> Terminer l'entretien
          </button>
        </header>

        <div className="flex-1 bg-card border border-border rounded-3xl p-6 shadow-sm overflow-y-auto space-y-4 mb-6 relative">
          <div className="absolute inset-0 bg-grid-black/5 dark:bg-grid-white/5 bg-[size:20px_20px] pointer-events-none" />
          
          {transcript.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'} relative z-10`}>
              <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'ai' ? 'bg-secondary text-secondary-foreground rounded-tl-sm' : 'bg-primary text-primary-foreground rounded-tr-sm shadow-md'}`}>
                <div className="flex items-center gap-2 mb-1 opacity-70">
                  {msg.role === 'ai' ? <Volume2 size={14}/> : <Mic size={14} />}
                  <span className="text-xs font-bold uppercase">{msg.role === 'ai' ? 'Sarah (IA)' : 'Vous'}</span>
                </div>
                <p className="leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}
          {isAiTyping && (
            <div className="flex justify-start relative z-10">
              <div className="bg-secondary text-secondary-foreground p-4 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-foreground/30 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-foreground/30 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-foreground/30 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center">
          {/* Audio Visualizer Mock */}
          <div className="flex items-center gap-1 h-12 mb-4">
            {[...Array(20)].map((_, i) => (
              <div key={i} className={`w-1.5 rounded-full ${isRecording ? 'bg-primary animate-pulse' : 'bg-muted'}`} style={{ height: isRecording ? `${Math.random() * 40 + 10}px` : '4px', animationDelay: `${i * 50}ms` }} />
            ))}
          </div>

          <div className="w-full max-w-2xl mt-8 flex gap-3">
            <input 
              type="text" 
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendText()}
              placeholder="Écrivez votre réponse ici..."
              className="flex-1 bg-card border border-border p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button 
              onClick={handleSendText}
              className="px-6 py-4 bg-primary text-primary-foreground font-bold rounded-2xl hover:bg-primary/90 transition-all"
            >
              Envoyer
            </button>
          </div>
          <p className="mt-4 text-sm font-semibold text-muted-foreground">Appuyez pour parler ou utilisez le chat</p>
        </div>
      </div>

      <div className="w-full md:w-80 bg-card border-l border-border p-6 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-lg mb-4">Informations</h3>
          <ul className="space-y-4 text-sm">
            <li>
              <span className="text-muted-foreground block mb-1">Poste</span>
              <strong className="text-foreground">Développeur Frontend</strong>
            </li>
            <li>
              <span className="text-muted-foreground block mb-1">Durée estimée</span>
              <strong className="text-foreground">15 minutes</strong>
            </li>
            <li>
              <span className="text-muted-foreground block mb-1">Thèmes de l'entretien</span>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-2 py-1 bg-muted rounded font-medium">React</span>
                <span className="px-2 py-1 bg-muted rounded font-medium">Next.js</span>
                <span className="px-2 py-1 bg-muted rounded font-medium">Architecture Intégration</span>
              </div>
            </li>
          </ul>
        </div>
        
        <div className="mt-8 p-6 bg-primary/5 border border-primary/10 rounded-3xl">
          <h4 className="font-bold flex items-center gap-2 mb-4"><Activity size={18} className="text-primary"/> Analyse IA en Temps Réel</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>SCORE TECHNIQUE</span>
                <span>{Math.round(metrics.technicalScore)} XP</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all duration-500" style={{ width: `${Math.min(100, metrics.technicalScore)}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>CONFIANCE IA</span>
                <span>{Math.round(metrics.confidence)}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${metrics.confidence}%` }} />
              </div>
            </div>
            <div className="flex justify-between items-center bg-background p-3 rounded-xl border border-border">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Sentiment Détecté</span>
              <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${metrics.sentiment === 'positif' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                {metrics.sentiment}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
