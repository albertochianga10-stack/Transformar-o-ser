export interface BibleVerse {
  id: string;
  reference: string;
  text: string;
  book: string;
  chapter: number;
  verse: number;
  themeIds: string[];
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  iconName: string; // The Lucide icon string
  color: {
    bg: string;
    text: string;
    border: string;
    accent: string;
    lightBg: string;
  };
  foundation: string; // Breve fundamento bíblico do tema
}

export interface VerseExplanation {
  verseId: string;
  explanation: string; // Explicação simples (2-4 parágrafos)
  practicalApplication: string; // Aplicação prática para a vida hoje (1 parágrafo)
  historicalContext: string; // Contexto histórico resumido (1 parágrafo)
}
