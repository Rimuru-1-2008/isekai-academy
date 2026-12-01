export type Emotion = 
  | "neutral" 
  | "happy" 
  | "smug" 
  | "angry" 
  | "flustered" 
  | "thinking" 
  | "shocked" 
  | "sad";

export type TonePreset = 
  | "cheerleader"
  | "mentor"
  | "stoic"
  | "tsundere"
  | "drill"
  | "rival"
  | "flirty"
  | "overlord"
  | "lazy"
  | "chuunibyou"
  | "sage";

export type LanguageCode = 
  | "en" 
  | "hi" 
  | "hinglish" 
  | "ml" 
  | "manglish" 
  | "ta" 
  | "te" 
  | "ja" 
  | "es" 
  | "fr" 
  | "de" 
  | "ko";

export interface ToneInfo {
  id: TonePreset;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  previewLine: string;
  defaultSliders: {
    warmth: number;
    sass: number;
    strictness: number;
    drama: number;
    humor: number;
    intensity: number;
  };
}

export interface MCQQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KeyTerm {
  term: string;
  meaning: string;
}

export interface StudyQuestData {
  title: string;
  summary: string[];
  questions: MCQQuestion[];
  keyTerms: KeyTerm[];
}

export type StudyPhase = 
  | "idle" 
  | "forge" 
  | "lore" 
  | "codex" 
  | "duel" 
  | "report";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  emotion?: Emotion;
  action?: string;
  timestamp: number;
}
