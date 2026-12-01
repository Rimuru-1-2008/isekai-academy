"use client";

import React, { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Sparkles, Swords, Layers, RotateCcw } from "lucide-react";
import { soundEngine } from "@/lib/sound";

export const CodexCards: React.FC = () => {
  const studyPhase = useAppStore((s) => s.studyPhase);
  const setStudyPhase = useAppStore((s) => s.setStudyPhase);
  const questData = useAppStore((s) => s.questData);
  const addXp = useAppStore((s) => s.addXp);
  const setEmotion = useAppStore((s) => s.setEmotion);

  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  if (studyPhase !== "codex" || !questData) return null;

  const toggleFlip = (index: number) => {
    soundEngine.playWhoosh(0.18);
    setFlipped((prev) => ({ ...prev, [index]: !prev[index] }));
    addXp(5);
  };

  const handleStartDuel = () => {
    soundEngine.playIntroRiser();
    setEmotion("smug");
    setStudyPhase("duel");
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center p-6 md:p-12 bg-black/50 backdrop-blur-md select-none">
      {/* Top Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold-light text-xs font-mono mb-2">
          <Layers className="w-3.5 h-3.5" />
          <span>HOLOGRAPHIC CODEX ARCHIVES</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-display font-black text-white tracking-wider">
          MASTER 3 CORE AXIOMS
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Click any card to flip and inspect the classified intelligence.
        </p>
      </div>

      {/* 3 Holographic Flip Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {questData.keyTerms.slice(0, 3).map((term, idx) => {
          const isFlipped = flipped[idx];
          return (
            <div
              key={idx}
              onClick={() => toggleFlip(idx)}
              className="h-72 cursor-pointer perspective-1000 group"
              style={{ perspective: "1000px" }}
            >
              <div
                className="relative w-full h-full duration-500 rounded-3xl transition-transform"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                }}
              >
                {/* FRONT FACE */}
                <div
                  className="absolute inset-0 rounded-3xl p-6 bg-gradient-to-br from-zinc-900/90 via-zinc-950 to-black border border-gold/30 shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden group-hover:border-gold/60 transition-colors"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  {/* Holographic foil shine sweep overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-gold/20 text-gold-light border border-gold/30">
                      CODEX /// 0{idx + 1}
                    </span>
                    <Sparkles className="w-4 h-4 text-gold-light opacity-60" />
                  </div>

                  <div className="my-auto text-center">
                    <h3 className="text-xl font-bold font-display text-white tracking-wide">
                      {term.term}
                    </h3>
                    <div className="w-12 h-0.5 bg-gold/40 mx-auto my-3" />
                    <span className="text-xs font-mono text-zinc-400">
                      Click to decrypt axiom
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-gold-light/80">
                    <RotateCcw className="w-3 h-3" />
                    <span>Flip card</span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  className="absolute inset-0 rounded-3xl p-6 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black border border-gold/50 shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)"
                  }}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <span className="text-[10px] font-mono text-gold uppercase">
                      DECRYPTED INTELLIGENCE
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="my-auto">
                    <h4 className="text-sm font-bold text-gold-light mb-2">
                      {term.term}
                    </h4>
                    <p className="text-xs text-zinc-200 leading-relaxed font-sans">
                      {term.meaning}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/10 text-center">
                    <span className="text-[10px] font-mono text-zinc-400">
                      Click again to flip back
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Duel CTA Button */}
      <div className="mt-10">
        <button
          onClick={handleStartDuel}
          className="flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-gold hover:from-red-500 hover:to-gold-light text-zinc-950 font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_0_35px_rgba(230,57,70,0.5)] hover:scale-105"
        >
          <Swords className="w-4 h-4" />
          <span>Enter Cinematic MCQ Duel</span>
        </button>
      </div>
    </div>
  );
};
