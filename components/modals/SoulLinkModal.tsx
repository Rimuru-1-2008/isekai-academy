"use client";

import React from "react";
import { useAppStore, TONE_PRESETS, LANGUAGES } from "@/lib/store";
import { TonePreset, LanguageCode } from "@/lib/types";
import { X, Sparkles, Volume2, ShieldAlert, Sliders } from "lucide-react";
import { soundEngine } from "@/lib/sound";

export const SoulLinkModal: React.FC = () => {
  const isSoulLinkOpen = useAppStore((s) => s.isSoulLinkOpen);
  const setSoulLinkOpen = useAppStore((s) => s.setSoulLinkOpen);
  const currentTone = useAppStore((s) => s.currentTone);
  const setTone = useAppStore((s) => s.setTone);
  const sliders = useAppStore((s) => s.sliders);
  const setSlider = useAppStore((s) => s.setSlider);
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const addMessage = useAppStore((s) => s.addMessage);

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSoulLinkOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [setSoulLinkOpen]);

  if (!isSoulLinkOpen) return null;

  const handleSelectTone = (toneKey: TonePreset) => {
    setTone(toneKey);
    const preset = TONE_PRESETS[toneKey];
    addMessage({
      role: "assistant",
      content: preset.previewLine,
      emotion: toneKey === "rival" ? "smug" : toneKey === "drill" ? "angry" : toneKey === "cheerleader" ? "happy" : "neutral"
    });
  };

  const handleBeNicePanic = () => {
    soundEngine.playCorrectChime();
    setTone("mentor");
    addMessage({
      role: "assistant",
      content: "Deep breath. I'm dropping the sharp tone. We're in this together, take your time.",
      emotion: "happy"
    });
  };

  const toneKeys = Object.keys(TONE_PRESETS) as TonePreset[];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-xl select-none">
      {/* Outer Card with 1px gold border glow */}
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-3xl bg-zinc-950/90 border border-gold/30 shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-zinc-900/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gold/15 border border-gold/30 text-gold">
              <Sparkles className="w-5 h-5 text-gold-light" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-white tracking-wider flex items-center gap-2">
                SOUL LINK CALIBRATOR
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-gold/20 text-gold-light border border-gold/30">
                  REAL-TIME SYNAPSE
                </span>
              </h2>
              <p className="text-xs text-zinc-400">
                Alter Levi&apos;s speech tone, language syntax, and behavioral parameters instantly.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Panic "Be Nice" Button */}
            <button
              onClick={handleBeNicePanic}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300 text-xs font-semibold transition-all duration-200"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>&ldquo;Be Nice&rdquo; Panic Button</span>
            </button>

            {/* Close */}
            <button
              onClick={() => setSoulLinkOpen(false)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 scrollbar-thin">
          {/* 1. Language Segmented Control */}
          <div>
            <div className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-3">
              SELECT LANGUAGE SYNTAX
            </div>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 border ${
                    language === lang.code
                      ? "bg-gold text-zinc-950 font-bold border-gold shadow-[0_0_15px_rgba(200,155,101,0.4)]"
                      : "bg-white/5 text-zinc-400 hover:text-white border-white/10 hover:border-white/20"
                  }`}
                >
                  {lang.label} ({lang.native})
                </button>
              ))}
            </div>
          </div>

          {/* 2. 11 Preset Tone Cards */}
          <div>
            <div className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-4">
              CHOOSE BEHAVIORAL PERSONA (11 PRESETS)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {toneKeys.map((key) => {
                const info = TONE_PRESETS[key];
                const isActive = currentTone === key;
                return (
                  <div
                    key={key}
                    onClick={() => handleSelectTone(key)}
                    className={`cursor-pointer group relative p-4 rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-br from-gold/25 via-zinc-900 to-black border-gold shadow-[0_0_25px_rgba(200,155,101,0.35)]"
                        : "bg-zinc-900/50 hover:bg-zinc-800/60 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{info.icon}</span>
                        <div>
                          <h4 className="font-bold text-sm text-white group-hover:text-gold-light transition-colors">
                            {info.name}
                          </h4>
                          <span className="text-[11px] text-zinc-400 font-mono">
                            {info.subtitle}
                          </span>
                        </div>
                      </div>
                      {isActive && (
                        <span className="w-2.5 h-2.5 rounded-full bg-gold animate-ping" />
                      )}
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2 mt-2">
                      {info.description}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-gold-light italic">
                        &ldquo;{info.previewLine.slice(0, 38)}...&rdquo;
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectTone(key);
                        }}
                        className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 hover:bg-gold hover:text-black text-zinc-300 transition-colors"
                      >
                        <Volume2 className="w-3 h-3" />
                        Hear it
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Fine Tuning Sliders (1-5) */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-zinc-300 tracking-wider">
              <Sliders className="w-4 h-4 text-gold" />
              <span>FINE-TUNING SYNAPTIC WEIGHTS (1 - 5)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(
                [
                  { key: "warmth", label: "Warmth & Compassion" },
                  { key: "sass", label: "Sass & Sarcasm" },
                  { key: "strictness", label: "Discipline & Strictness" },
                  { key: "drama", label: "Theatrical Drama" },
                  { key: "humor", label: "Humor & Wit" },
                  { key: "intensity", label: "Combat Intensity" },
                ] as const
              ).map(({ key, label }) => (
                <div key={key} className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-400">{label}</span>
                    <span className="text-gold-light font-bold">{sliders[key]} / 5</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={sliders[key]}
                    onChange={(e) => {
                      soundEngine.playTick();
                      setSlider(key, parseInt(e.target.value, 10));
                    }}
                    className="w-full accent-gold cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
