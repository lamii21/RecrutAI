interface InterviewState {
  history: string[];
  currentScore: number;
  confidence: number;
}

const KEYWORD_DATABASE: any = {
  "react": {
    questions: ["Comment gérez-vous le cycle de vie des composants avec les Hooks (useEffect, useMemo) ?", "Expliquez-moi le fonctionnement du Virtual DOM."],
    score: 15
  },
  "node": {
    questions: ["Avez-vous déjà utilisé des Streams ou le Clustering pour la performance ?", "Comment gérez-vous l'asynchronisme massif avec Node.js ?"],
    score: 12
  },
  "typescript": {
    questions: ["Préférez-vous utiliser des Interfaces ou des Types pour vos modèles de données ?", "Comment gérez-vous les types génériques complexes ?"],
    score: 10
  },
  "sql": {
    questions: ["Comment optimisez-vous vos requêtes pour éviter les problèmes de performance (N+1) ?", "Quelle est votre expérience avec les index et les jointures complexes ?"],
    score: 10
  }
};

const FALLBACK_QUESTIONS = [
  "Pouvez-vous me donner un exemple concret d'une situation similaire ?",
  "Quels ont été les principaux défis techniques sur ce sujet ?",
  "Si vous deviez recommencer ce projet, que feriez-vous différemment ?",
  "Comment avez-vous mesuré le succès de votre intervention ?"
];

export const processAudioInput = async (data: { text: string }) => {
  const input = data.text.toLowerCase();
  let response = "";
  let addedScore = 5;

  for (const [key, config] of Object.entries(KEYWORD_DATABASE)) {
    if (input.includes(key)) {
      const qIndex = Math.floor(Math.random() * (config as any).questions.length);
      response = (config as any).questions[qIndex];
      addedScore = (config as any).score;
      break;
    }
  }

  if (!response) {
    response = FALLBACK_QUESTIONS[Math.floor(Math.random() * FALLBACK_QUESTIONS.length)];
  }

  return {
    transcription: data.text,
    aiText: response,
    metrics: {
      technicalScore: addedScore,
      confidence: 80,
      sentiment: "positif"
    }
  };
};
