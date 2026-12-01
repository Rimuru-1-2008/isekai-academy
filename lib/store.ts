import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Emotion, TonePreset, LanguageCode, ToneInfo, StudyQuestData, StudyPhase, ChatMessage } from "./types";
import { soundEngine } from "./sound";

export const TONE_PRESETS: Record<TonePreset, ToneInfo> = {
  stoic: {
    id: "stoic",
    name: "Cold Stoic Mentor",
    subtitle: "Precision, rare praise that hits hard",
    description: "Few words. Cut the excuses. If you want to survive beyond the walls, master this now.",
    icon: "⚔️",
    previewLine: "Stop whining. Focus your eyes on the notes and get it into your skull.",
    defaultSliders: { warmth: 1, sass: 3, strictness: 5, drama: 2, humor: 1, intensity: 4 }
  },
  cheerleader: {
    id: "cheerleader",
    name: "Hype Cheerleader",
    subtitle: "Explosive encouragement, small wins celebrated",
    description: "LET'S GO! You're an absolute genius! We are crushing this study session together!",
    icon: "📣",
    previewLine: "YES! Look at you go! That brain of yours is in god mode today!",
    defaultSliders: { warmth: 5, sass: 1, strictness: 1, drama: 4, humor: 4, intensity: 5 }
  },
  mentor: {
    id: "mentor",
    name: "Gentle Big-Sibling",
    subtitle: "Warm, patient, protective, soft humor",
    description: "Take a deep breath. We have all the time in the world. I've got your back.",
    icon: "🍵",
    previewLine: "Don't rush yourself. Take a sip of water, and let's break this down together step by step.",
    defaultSliders: { warmth: 5, sass: 1, strictness: 2, drama: 1, humor: 3, intensity: 2 }
  },
  tsundere: {
    id: "tsundere",
    name: "Tsundere",
    subtitle: "Scolds & denies caring while blatantly helping",
    description: "It's not like I prepared these questions just for you or anything! ...B-Baka!",
    icon: "💢",
    previewLine: "Hmph! Don't misunderstand, I'm only tutoring you so you don't embarrass me in class!",
    defaultSliders: { warmth: 2, sass: 5, strictness: 4, drama: 4, humor: 4, intensity: 4 }
  },
  drill: {
    id: "drill",
    name: "Drill Sergeant",
    subtitle: "Barks orders, blunt, zero sugar, high demands",
    description: "Drop and give me five correct answers! Excuses don't pass exams, soldier!",
    icon: "🎖️",
    previewLine: "Listen up cadet! Eyes on the parchment! No sleeping on my watch!",
    defaultSliders: { warmth: 1, sass: 2, strictness: 5, drama: 3, humor: 1, intensity: 5 }
  },
  rival: {
    id: "rival",
    name: "Rage-Bait Rival",
    subtitle: "Smug trash talk to provoke you into proving them wrong",
    description: "Oh, is that question too hard for you? Want me to give you a toddler's nursery book instead?",
    icon: "😈",
    previewLine: "Bet you 500 gold you can't even get three in a row. Prove me wrong, amateur.",
    defaultSliders: { warmth: 1, sass: 5, strictness: 4, drama: 4, humor: 5, intensity: 5 }
  },
  flirty: {
    id: "flirty",
    name: "Flirty Tease",
    subtitle: "Playful banter and light compliments (Wholesome)",
    description: "Study hard, and maybe I'll give you a very special reward... like my personal notes.",
    icon: "✨",
    previewLine: "You look rather charming when you concentrate so intently... Shall we continue?",
    defaultSliders: { warmth: 4, sass: 4, strictness: 2, drama: 3, humor: 4, intensity: 3 }
  },
  overlord: {
    id: "overlord",
    name: "Demon Overlord",
    subtitle: "Grandiose monologues, conquering the syllabus",
    description: "Mwahaha! Assimilate this arcane knowledge, mortal! We shall rule this academy!",
    icon: "👑",
    previewLine: "Kneel before the forbidden algorithms of destiny! Today we conquer the syllabus!",
    defaultSliders: { warmth: 1, sass: 4, strictness: 4, drama: 5, humor: 4, intensity: 5 }
  },
  lazy: {
    id: "lazy",
    name: "Lazy Genius",
    subtitle: "Bored, effortless, drops brilliant shortcuts",
    description: "*Yawn*... Why memorize 50 pages when 3 lines summarize the whole thing? Watch this.",
    icon: "💤",
    previewLine: "*Sigh*... fine. Let's speedrun this in five minutes so we can both take a nap.",
    defaultSliders: { warmth: 3, sass: 3, strictness: 1, drama: 1, humor: 4, intensity: 1 }
  },
  chuunibyou: {
    id: "chuunibyou",
    name: "Chuunibyou Dramatist",
    subtitle: "Dramatic fantasy language for everyday study",
    description: "My sealed right eye aches! The dark seal of Calculus is trembling at our arrival!",
    icon: "🔮",
    previewLine: "Heh... the gears of fate turn. Let us break the forbidden seal on chapter four!",
    defaultSliders: { warmth: 3, sass: 2, strictness: 2, drama: 5, humor: 5, intensity: 4 }
  },
  sage: {
    id: "sage",
    name: "Wise Sage",
    subtitle: "Calm, uses metaphors and stories to explain",
    description: "Knowledge is like a river flowing through stone. Patience will illuminate the path.",
    icon: "📜",
    previewLine: "A master once sought understanding not in haste, but in stillness. Let us reflect.",
    defaultSliders: { warmth: 4, sass: 1, strictness: 2, drama: 2, humor: 2, intensity: 2 }
  }
};

export const LANGUAGES: { code: LanguageCode; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "hinglish", label: "Hinglish", native: "Hinglish" },
  { code: "ml", label: "Malayalam", native: "മലയാളം" },
  { code: "manglish", label: "Manglish", native: "Manglish" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "ja", label: "Japanese", native: "日本語" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "fr", label: "French", native: "Français" },
  { code: "de", label: "German", native: "Deutsch" },
  { code: "ko", label: "Korean", native: "한국어" },
];

interface AppState {
  // Character & Mood
  characterId: string;
  currentEmotion: Emotion;
  currentTone: TonePreset;
  sliders: {
    warmth: number;
    sass: number;
    strictness: number;
    drama: number;
    humor: number;
    intensity: number;
  };
  language: LanguageCode;
  
  // Game Layer
  xp: number;
  level: number;
  bond: number;
  streakDays: number;
  hearts: number; // 3 hearts for duels
  bossHp: number; // 5 segments for duel boss
  currentQuestionIndex: number;
  comboCount: number;
  
  // Modals & Screen Navigation
  introCompleted: boolean;
  isSoulLinkOpen: boolean;
  isRosterOpen: boolean;
  isSoundModalOpen: boolean;
  
  // Audio & Mic State
  masterMuted: boolean;
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  isListening: boolean;
  isSpeaking: boolean;
  liveSpeechEnergy: number;
  interimTranscript: string;
  
  // Study Pipeline
  studyPhase: StudyPhase;
  questData: StudyQuestData | null;
  duelScore: { correct: number; total: number };
  
  // Chat History
  messages: ChatMessage[];
  
  // Actions
  setEmotion: (emotion: Emotion) => void;
  setTone: (tone: TonePreset) => void;
  setSlider: (key: keyof AppState["sliders"], value: number) => void;
  setLanguage: (lang: LanguageCode) => void;
  setSoulLinkOpen: (open: boolean) => void;
  setRosterOpen: (open: boolean) => void;
  setSoundModalOpen: (open: boolean) => void;
  setIntroCompleted: (completed: boolean) => void;
  
  setAudioVolumes: (muted: boolean, music: number, sfx: number, voice: number) => void;
  setListening: (listening: boolean) => void;
  setSpeaking: (speaking: boolean) => void;
  setSpeechEnergy: (energy: number) => void;
  setTranscript: (text: string) => void;
  
  setStudyPhase: (phase: StudyPhase) => void;
  setQuestData: (data: StudyQuestData | null) => void;
  answerDuelQuestion: (selectedIndex: number) => { isCorrect: boolean; explanation: string };
  resetDuel: () => void;
  
  addXp: (amount: number) => void;
  addBond: (amount: number) => void;
  addMessage: (msg: Omit<ChatMessage, "id" | "timestamp">) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      characterId: "levi",
      currentEmotion: "neutral",
      currentTone: "stoic",
      sliders: TONE_PRESETS.stoic.defaultSliders,
      language: "en",
      
      xp: 320,
      level: 3,
      bond: 45,
      streakDays: 4,
      hearts: 3,
      bossHp: 5,
      currentQuestionIndex: 0,
      comboCount: 0,
      
      introCompleted: false,
      isSoulLinkOpen: false,
      isRosterOpen: false,
      isSoundModalOpen: false,
      
      masterMuted: false,
      musicVolume: 0.35,
      sfxVolume: 0.8,
      voiceVolume: 1.0,
      isListening: false,
      isSpeaking: false,
      liveSpeechEnergy: 0,
      interimTranscript: "",
      
      studyPhase: "idle",
      questData: null,
      duelScore: { correct: 0, total: 0 },
      
      messages: [
        {
          id: "initial-greet",
          role: "assistant",
          content: "Tch. You're late. Clean off your desk, spread out your notes, and let's see if you have what it takes to survive today's study session.",
          emotion: "neutral",
          timestamp: Date.now()
        }
      ],
      
      setEmotion: (currentEmotion) => set({ currentEmotion }),
      
      setTone: (tone) => {
        const preset = TONE_PRESETS[tone];
        set({
          currentTone: tone,
          sliders: { ...preset.defaultSliders },
          currentEmotion: tone === "rival" ? "smug" : tone === "drill" ? "angry" : tone === "cheerleader" ? "happy" : "neutral"
        });
        soundEngine.playClick();
      },
      
      setSlider: (key, value) => {
        set((state) => ({
          sliders: { ...state.sliders, [key]: value }
        }));
      },
      
      setLanguage: (language) => {
        set({ language });
        soundEngine.playClick();
      },
      
      setSoulLinkOpen: (isSoulLinkOpen) => {
        soundEngine.playWhoosh(0.2);
        set({ isSoulLinkOpen });
      },
      setRosterOpen: (isRosterOpen) => {
        soundEngine.playWhoosh(0.2);
        set({ isRosterOpen });
      },
      setSoundModalOpen: (isSoundModalOpen) => {
        soundEngine.playClick();
        set({ isSoundModalOpen });
      },
      setIntroCompleted: (introCompleted) => set({ introCompleted }),
      
      setAudioVolumes: (masterMuted, musicVolume, sfxVolume, voiceVolume) => {
        soundEngine.setVolumes(masterMuted, musicVolume, sfxVolume);
        set({ masterMuted, musicVolume, sfxVolume, voiceVolume });
      },
      
      setListening: (isListening) => set({ isListening }),
      setSpeaking: (isSpeaking) => set({ isSpeaking }),
      setSpeechEnergy: (liveSpeechEnergy) => set({ liveSpeechEnergy }),
      setTranscript: (interimTranscript) => set({ interimTranscript }),
      
      setStudyPhase: (studyPhase) => {
        soundEngine.playWhoosh(0.3);
        set({ studyPhase });
      },
      setQuestData: (questData) => set({ questData, studyPhase: "lore", currentQuestionIndex: 0, bossHp: 5, hearts: 3 }),
      
      answerDuelQuestion: (selectedIndex) => {
        const state = get();
        if (!state.questData) return { isCorrect: false, explanation: "" };
        const q = state.questData.questions[state.currentQuestionIndex];
        const isCorrect = selectedIndex === q.correctIndex;
        
        if (isCorrect) {
          soundEngine.playSlash();
          soundEngine.playCorrectChime();
          const newCombo = state.comboCount + 1;
          const newBossHp = Math.max(0, state.bossHp - 1);
          set({
            bossHp: newBossHp,
            comboCount: newCombo,
            currentEmotion: "smug",
            duelScore: { ...state.duelScore, correct: state.duelScore.correct + 1, total: state.duelScore.total + 1 }
          });
          get().addXp(10 + newCombo * 5);
        } else {
          soundEngine.playWrongThud();
          const newHearts = Math.max(0, state.hearts - 1);
          set({
            hearts: newHearts,
            comboCount: 0,
            currentEmotion: "angry",
            duelScore: { ...state.duelScore, total: state.duelScore.total + 1 }
          });
        }
        
        // Progress question or finish duel
        const nextIdx = state.currentQuestionIndex + 1;
        if (nextIdx >= state.questData.questions.length || state.hearts <= 1 && !isCorrect) {
          setTimeout(() => {
            set({ studyPhase: "report" });
          }, 1200);
        } else {
          setTimeout(() => {
            set({ currentQuestionIndex: nextIdx, currentEmotion: "neutral" });
          }, 1200);
        }
        
        return { isCorrect, explanation: q.explanation };
      },
      
      resetDuel: () => set({ currentQuestionIndex: 0, bossHp: 5, hearts: 3, comboCount: 0 }),
      
      addXp: (amount) => {
        const curXp = get().xp + amount;
        const newLevel = Math.floor(curXp / 100) + 1;
        set({ xp: curXp, level: newLevel });
      },
      
      addBond: (amount) => {
        set((state) => ({ bond: Math.min(100, state.bond + amount) }));
      },
      
      addMessage: (msg) => {
        const newMsg: ChatMessage = {
          ...msg,
          id: `msg-${Date.now()}-${Math.random()}`,
          timestamp: Date.now()
        };
        set((state) => ({ messages: [...state.messages.slice(-15), newMsg] }));
      }
    }),
    {
      name: "isekai-academy-storage",
      partialize: (state) => ({
        xp: state.xp,
        level: state.level,
        bond: state.bond,
        streakDays: state.streakDays,
        currentTone: state.currentTone,
        language: state.language,
        introCompleted: state.introCompleted,
        masterMuted: state.masterMuted
      })
    }
  )
);
