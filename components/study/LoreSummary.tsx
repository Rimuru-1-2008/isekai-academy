"use client";

import React, { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Sparkles, ArrowRight, BookOpen, Layers } from "lucide-react";
import { soundEngine } from "@/lib/sound";

export const LoreSummary: React.FC = () => {
  const studyPhase = useAppStore((s) => s.studyPhase);
  const setStudyPhase = useAppStore((s) => s.setStudyPhase);
  const questData = useAppStore((s) => s.questData);
  const setEmotion = useAppStore((s) => s.setEmotion);
  const addXp = useAppStore((s) => s.addXp);

  const [activeBullet, setActiveBullet] = useState(0);

  if (studyPhase !== "lore" || !questData) return null;

  const handleNextBullet = () => {
    soundEngine.playTick();
    if (activeBullet < questData.summary.length - 1) {
      setActiveBullet(activeBullet + 1);
      setEmotion(activeBullet % 2 === 0 ? "thinking" : "neutral");
    } else {
      soundEngine.playWhoosh(0.3);
      addXp(15);
      setStudyPhase("codex");
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-between p-8 pointer-events-none select-none">
      {/* Left Flank Floating Summary Card */}
      <div className="w-full max-w-md pointer-events-auto p-6 rounded-3xl bg-zinc-950/80 backdrop-blur-2xl border border-gold/30 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-gold-light" />
            <span className="font-mono text-xs uppercase tracking-wider text-gold-light">
              LORE INTEL ({activeBullet + 1} / {questData.summary.length})
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-300">
            SUMMARY
          </span>
        </div>

        <h3 className="text-xl font-bold font-display text-white mb-4">
          {questData.title}
        </h3>

        {/* Current Bullet Text with kinetic typography highlight */}
        <div className="min-h-[110px] p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center">
          <p className="text-zinc-100 text-base leading-relaxed font-sans font-medium">
            {questData.summary[activeBullet]}
          </p>
        </div>

        {/* Navigation Dots & CTA */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex gap-1.5">
            {questData.summary.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeBullet ? "w-6 bg-gold" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNextBullet}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-500 to-gold hover:from-amber-400 hover:to-gold-light text-zinc-950 font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-[0_0_20px_rgba(255,160,40,0.35)]"
          >
            <span>
              {activeBullet < questData.summary.length - 1 ? "Next Intel" : "Unlock Codex Cards"}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Right Flank Hint / Action Card */}
      <div className="hidden lg:flex flex-col gap-3 w-64 pointer-events-auto">
        <div className="p-4 rounded-2xl bg-zinc-950/60 backdrop-blur-xl border border-white/10 text-xs text-zinc-300 space-y-2">
          <div className="flex items-center gap-2 text-gold-light font-mono font-bold text-[11px]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LEVI&apos;S DIRECTIVE</span>
          </div>
          <p className="text-zinc-400 italic">
            &ldquo;Memorize these foundational axioms. In the Duel phase, hesitant cadets don&apos;t survive.&rdquo;
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playWhoosh(0.3);
            setStudyPhase("codex");
          }}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Skip to Codex Cards</span>
        </button>
      </div>
    </div>
  );
};
