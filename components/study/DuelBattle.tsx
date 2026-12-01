"use client";

import React, { useState, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { Heart, Swords, ShieldAlert, Zap } from "lucide-react";
import { soundEngine } from "@/lib/sound";

export const DuelBattle: React.FC = () => {
  const studyPhase = useAppStore((s) => s.studyPhase);
  const questData = useAppStore((s) => s.questData);
  const hearts = useAppStore((s) => s.hearts);
  const bossHp = useAppStore((s) => s.bossHp);
  const currentQuestionIndex = useAppStore((s) => s.currentQuestionIndex);
  const comboCount = useAppStore((s) => s.comboCount);
  const answerDuelQuestion = useAppStore((s) => s.answerDuelQuestion);
  const addMessage = useAppStore((s) => s.addMessage);

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);
  const [damageNumber, setDamageNumber] = useState<string | null>(null);
  const [isScreenShaking, setIsScreenShaking] = useState(false);

  const currentQ = questData?.questions[currentQuestionIndex];
  const isEnragePhase = currentQuestionIndex === 4; // Final question enrage

  // Keyboard 1-4 answering
  useEffect(() => {
    if (studyPhase !== "duel" || selectedIdx !== null || !currentQ) return;
    const handleKey = (e: KeyboardEvent) => {
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 4) {
        handleAnswer(num - 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [studyPhase, selectedIdx, currentQ]);

  if (studyPhase !== "duel" || !questData || !currentQ) return null;

  const handleAnswer = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);

    const result = answerDuelQuestion(idx);

    if (result.isCorrect) {
      setDamageNumber("CRITICAL! -200 HP");
      setFeedback({ isCorrect: true, text: "TARGET DESTROYED! Flawless execution." });
      addMessage({
        role: "assistant",
        content: `Good. You sliced right through that question. Keep that momentum going!`,
        emotion: "smug"
      });
    } else {
      setIsScreenShaking(true);
      setTimeout(() => setIsScreenShaking(false), 500);
      setFeedback({ isCorrect: false, text: result.explanation });
      addMessage({
        role: "assistant",
        content: `Tch! What did I tell you? Watch your footing!`,
        emotion: "angry"
      });
    }

    setTimeout(() => {
      setSelectedIdx(null);
      setFeedback(null);
      setDamageNumber(null);
    }, 1200);
  };

  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col items-center justify-between p-6 md:p-10 pointer-events-none select-none ${
        isScreenShaking ? "animate-bounce" : ""
      }`}
    >
      {/* 1. TOP BATTLE HUD: Boss HP vs User Hearts */}
      <div className="w-full max-w-4xl flex items-center justify-between gap-6 pointer-events-auto">
        {/* User Hearts & Combo */}
        <div className="p-4 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-white/10 flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((heartIdx) => (
              <Heart
                key={heartIdx}
                className={`w-6 h-6 transition-all duration-300 ${
                  heartIdx < hearts
                    ? "text-rose-500 fill-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]"
                    : "text-zinc-700 fill-transparent"
                }`}
              />
            ))}
          </div>

          {comboCount > 1 && (
            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold animate-pulse">
              <Zap className="w-3.5 h-3.5" />
              <span>{comboCount}x COMBO</span>
            </div>
          )}
        </div>

        {/* Boss HP Bar */}
        <div className="flex-1 p-4 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-white/10">
          <div className="flex justify-between items-center text-xs font-mono mb-2">
            <span className="flex items-center gap-1.5 text-zinc-300 font-bold uppercase">
              <Swords className="w-3.5 h-3.5 text-red-500" />
              <span>{isEnragePhase ? "COLOSSAL TITAN (ENRAGED)" : "ABERRANT TITAN BOSS"}</span>
            </span>
            <span className="text-red-400 font-bold">{bossHp * 20}% HP</span>
          </div>
          {/* Segmented HP Blocks */}
          <div className="grid grid-cols-5 gap-1.5 h-3 w-full">
            {[0, 1, 2, 3, 4].map((seg) => (
              <div
                key={seg}
                className={`rounded-sm transition-all duration-500 ${
                  seg < bossHp
                    ? isEnragePhase
                      ? "bg-gradient-to-r from-red-600 to-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]"
                      : "bg-gradient-to-r from-red-700 to-amber-600"
                    : "bg-zinc-800/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Damage Number */}
      {damageNumber && (
        <div className="absolute top-1/3 text-4xl md:text-5xl font-black font-display text-amber-400 drop-shadow-[0_0_25px_rgba(255,170,0,0.9)] animate-ping">
          {damageNumber}
        </div>
      )}

      {/* 2. QUESTION & ANSWERS HUD (Death Note & AoT Beveled Cut Geometry) */}
      <div className="w-full max-w-3xl pointer-events-auto flex flex-col gap-4">
        {/* Question Plate */}
        <div className="relative p-6 rounded-3xl bg-zinc-950/85 backdrop-blur-2xl border border-gold/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pb-2 mb-3 border-b border-white/10">
            <span className="text-gold-light font-bold">
              TRIAL OBJECTIVE {currentQuestionIndex + 1} OF {questData.questions.length}
            </span>
            <span className="text-zinc-500 font-mono">KEYS [1 - 4]</span>
          </div>

          <h3 className="text-lg md:text-xl font-bold font-sans text-white leading-relaxed">
            {currentQ.question}
          </h3>

          {feedback && (
            <div
              className={`mt-4 p-3 rounded-xl text-xs font-mono ${
                feedback.isCorrect
                  ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-300"
                  : "bg-red-500/20 border border-red-500/40 text-red-300"
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>

        {/* 4 MCQ Answer Options (Parallelogram Beveled CTAs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {currentQ.options.map((opt, optIdx) => {
            const isChosen = selectedIdx === optIdx;
            const isCorrect = optIdx === currentQ.correctIndex;
            let btnStyle = "bg-zinc-950/70 hover:bg-gold/20 border-white/10 hover:border-gold/50 text-zinc-200";

            if (selectedIdx !== null) {
              if (isCorrect) {
                btnStyle = "bg-emerald-600/80 border-emerald-400 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)]";
              } else if (isChosen && !isCorrect) {
                btnStyle = "bg-red-600/80 border-red-400 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)]";
              } else {
                btnStyle = "bg-zinc-950/30 border-white/5 text-zinc-600";
              }
            }

            return (
              <button
                key={optIdx}
                disabled={selectedIdx !== null}
                onClick={() => handleAnswer(optIdx)}
                className={`relative p-4 rounded-2xl border text-left text-sm font-sans transition-all duration-200 flex items-start gap-3 backdrop-blur-xl ${btnStyle}`}
              >
                <span className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center font-mono font-bold text-xs text-gold-light shrink-0">
                  {optIdx + 1}
                </span>
                <span className="leading-snug pt-0.5">{opt}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
