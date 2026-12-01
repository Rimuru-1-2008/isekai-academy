"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store";
import { Mic, MicOff, Send, MessageSquare, History, Sparkles } from "lucide-react";
import { soundEngine } from "@/lib/sound";

export const DialoguePlate: React.FC = () => {
  const currentEmotion = useAppStore((s) => s.currentEmotion);
  const currentTone = useAppStore((s) => s.currentTone);
  const messages = useAppStore((s) => s.messages);
  const addMessage = useAppStore((s) => s.addMessage);
  const setEmotion = useAppStore((s) => s.setEmotion);
  const isListening = useAppStore((s) => s.isListening);
  const setListening = useAppStore((s) => s.setListening);
  const setSpeechEnergy = useAppStore((s) => s.setSpeechEnergy);
  const setSpeaking = useAppStore((s) => s.setSpeaking);
  const setStudyPhase = useAppStore((s) => s.setStudyPhase);
  const language = useAppStore((s) => s.language);
  const sliders = useAppStore((s) => s.sliders);

  const studyPhase = useAppStore((s) => s.studyPhase);

  const [inputVal, setInputVal] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Latest assistant message
  const latestAssistantMsg = [...messages].reverse().find((m) => m.role === "assistant");
  const fullText = latestAssistantMsg?.content || "...";

  // Typewriter effect synced to voice
  useEffect(() => {
    let index = 0;
    setDisplayedText("");
    const speed = 25; // 25ms per char
    setSpeaking(true);
    const timer = setInterval(() => {
      index++;
      setDisplayedText(fullText.slice(0, index));
      // Simulate live audio waveform energy while typing
      setSpeechEnergy(Math.random() * 0.45 + 0.1);
      if (index >= fullText.length) {
        clearInterval(timer);
        setSpeaking(false);
        setSpeechEnergy(0);
      }
    }, speed);

    return () => {
      clearInterval(timer);
      setSpeaking(false);
      setSpeechEnergy(0);
    };
  }, [fullText, setSpeaking, setSpeechEnergy]);

  // Speech Recognition (Web Speech API) setup
  const recognitionRef = useRef<unknown>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = language === "ja" ? "ja-JP" : language === "hi" ? "hi-IN" : "en-US";

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInputVal(transcript);
        setSpeechEnergy(0.5);
      };

      recognition.onerror = () => {
        setListening(false);
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, [language, setListening, setSpeechEnergy]);

  // Push to talk with Space key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && e.target === document.body && !isListening) {
        e.preventDefault();
        startListening();
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space" && e.target === document.body && isListening) {
        e.preventDefault();
        stopListening();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  });

  const startListening = () => {
    soundEngine.playTick();
    setListening(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (recognitionRef.current) (recognitionRef.current as any).start();
  };

  const stopListening = () => {
    soundEngine.playTick();
    setListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (recognitionRef.current) (recognitionRef.current as any).stop();
    if (inputVal.trim()) {
      handleSend(inputVal);
    }
  };

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;
    soundEngine.playClick();
    addMessage({ role: "user", content: text.trim() });
    setInputVal("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text.trim(),
          tone: currentTone,
          emotion: currentEmotion,
          language,
          sliders,
          history: messages.slice(-8)
        })
      });

      if (res.ok) {
        const data = await res.json();
        addMessage({
          role: "assistant",
          content: data.reply,
          emotion: data.emotion,
          action: data.action
        });
        if (data.emotion) {
          setEmotion(data.emotion);
        }
        if (data.action === "start_quiz") {
          setStudyPhase("duel");
        } else if (data.action === "show_summary") {
          setStudyPhase("lore");
        }
      } else {
        // Fallback in-character reply
        addMessage({
          role: "assistant",
          content: "Tch. The communication line glitched. Don't slack off while I re-evaluate your notes.",
          emotion: "neutral"
        });
      }
    } catch {
      addMessage({
        role: "assistant",
        content: "Stop wasting time. Focus on the core objective and let's get back to work.",
        emotion: "smug"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const chips = [
    { label: "Explain this", prompt: "Explain the core concept in clear, concise terms." },
    { label: "Quiz me", prompt: "Test my knowledge right now with a tough question." },
    { label: "Roast my answer", prompt: "Roast how poorly I understand this topic." },
    { label: "Hype me up", prompt: "Give me intense motivation to conquer this topic." },
    { label: "Explain like I'm 5", prompt: "Explain this like I am a 5 year old recruit." },
    { label: "Focus 25 min", prompt: "Let's lock in for a 25-minute uninterrupted study sprint." },
  ];

  if (studyPhase === "duel" || studyPhase === "codex") return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-4xl px-6 pointer-events-none select-none">
      {/* 1. History Drawer */}
      {showHistory && (
        <div className="mb-3 max-h-60 overflow-y-auto p-4 rounded-2xl bg-zinc-950/90 backdrop-blur-2xl border border-white/10 shadow-2xl pointer-events-auto flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 border-b border-white/10 pb-2">
            <span>TRANSCRIPT HISTORY</span>
            <button onClick={() => setShowHistory(false)} className="hover:text-white">Close</button>
          </div>
          {messages.map((m, i) => (
            <div key={i} className={`text-xs ${m.role === "user" ? "text-amber-300 font-mono" : "text-zinc-200"}`}>
              <span className="font-bold opacity-75">{m.role === "user" ? "You: " : "Levi: "}</span>
              <span>{m.content}</span>
            </div>
          ))}
        </div>
      )}

      {/* 2. Quick Action Chips (Reference Pin 1088111959986134023) */}
      <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-1 scrollbar-none pointer-events-auto">
        {chips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(chip.prompt)}
            className="whitespace-nowrap px-3 py-1.5 rounded-full bg-zinc-950/60 hover:bg-gold/20 backdrop-blur-md border border-white/10 hover:border-gold/40 text-[11px] font-mono text-zinc-300 hover:text-white transition-all duration-200 flex items-center gap-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
          >
            <Sparkles className="w-2.5 h-2.5 text-gold-light opacity-80" />
            <span>{chip.label}</span>
          </button>
        ))}
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="p-1.5 rounded-full bg-zinc-950/60 hover:bg-zinc-800 border border-white/10 text-zinc-400 hover:text-white"
          title="History"
        >
          <History className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3. Floating Glass Dialogue Box */}
      <div className="relative p-6 rounded-3xl bg-zinc-950/75 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] pointer-events-auto">
        {/* Nameplate with Glowing Underline (Pin 1146306911429517328) */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="font-display font-black text-sm tracking-wider text-white">
              LEVI ACKERMAN
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-gold/15 text-gold border border-gold/30">
              CAPTAIN
            </span>
            <span className="text-xs text-zinc-500 font-serif">リヴァイ・兵士長</span>
          </div>
          {/* Emotion Badge */}
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400">
            {currentEmotion}
          </span>
        </div>
        <div className="w-24 h-[1.5px] bg-gradient-to-r from-gold via-amber-500 to-transparent mb-3.5" />

        {/* Spoken Text (Typewriter synchronized) */}
        <p className="text-zinc-100 text-base md:text-lg leading-relaxed min-h-[52px] font-medium font-sans">
          {displayedText}
          <span className="inline-block w-1.5 h-4 ml-1 bg-gold animate-pulse" />
        </p>

        {/* User Input & Push-To-Talk Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputVal);
          }}
          className="mt-4 flex items-center gap-2 pt-3 border-t border-white/10"
        >
          {/* Mic Button */}
          <button
            type="button"
            onMouseDown={startListening}
            onMouseUp={stopListening}
            className={`p-3 rounded-full border transition-all duration-300 ${
              isListening
                ? "bg-rose-500 text-white border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.6)] animate-pulse"
                : "bg-white/5 hover:bg-white/10 border-white/10 text-zinc-300 hover:text-white"
            }`}
            title="Hold to speak (or hold Spacebar)"
          >
            {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={isListening ? "Listening... speak now..." : "Speak or type to Levi... (Hold Space to talk)"}
            className="flex-1 bg-black/40 border border-white/10 rounded-full px-5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold/50 font-sans"
          />

          <button
            type="submit"
            disabled={isLoading || !inputVal.trim()}
            className="p-2.5 rounded-full bg-gradient-to-r from-amber-500 to-gold text-zinc-950 hover:text-black font-bold disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-[0_0_15px_rgba(255,160,40,0.3)]"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
