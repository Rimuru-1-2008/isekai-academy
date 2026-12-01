"use client";

import React, { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { Trophy, Download, Copy, RotateCcw, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { soundEngine } from "@/lib/sound";

export const QuestReport: React.FC = () => {
  const studyPhase = useAppStore((s) => s.studyPhase);
  const setStudyPhase = useAppStore((s) => s.setStudyPhase);
  const questData = useAppStore((s) => s.questData);
  const duelScore = useAppStore((s) => s.duelScore);
  const addBond = useAppStore((s) => s.addBond);
  const setEmotion = useAppStore((s) => s.setEmotion);
  const currentTone = useAppStore((s) => s.currentTone);

  // Calculate Rank: S (100%), A (80%+), B (60%+), C (<60%)
  const percentage = duelScore.total > 0 ? (duelScore.correct / duelScore.total) * 100 : 80;
  let rank = "S";
  let rankColor = "text-amber-400 border-amber-400 bg-amber-400/10";
  if (percentage < 60) {
    rank = "C";
    rankColor = "text-zinc-400 border-zinc-400 bg-zinc-400/10";
  } else if (percentage < 80) {
    rank = "B";
    rankColor = "text-blue-400 border-blue-400 bg-blue-400/10";
  } else if (percentage < 100) {
    rank = "A";
    rankColor = "text-emerald-400 border-emerald-400 bg-emerald-400/10";
  }

  useEffect(() => {
    if (studyPhase === "report") {
      soundEngine.playCorrectChime();
      addBond(15);
      setEmotion(rank === "S" || rank === "A" ? "smug" : "neutral");

      // Celebrate with gold confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ffc857", "#c89b65", "#ff7a1a", "#ffffff"]
      });
    }
  }, [studyPhase, addBond, setEmotion, rank]);

  if (studyPhase !== "report" || !questData) return null;

  const handleDownloadTxt = () => {
    soundEngine.playTick();
    const content = `=== ISEKAI ACADEMY STUDY REPORT ===
Subject: ${questData.title}
Rank Earned: ${rank} (${duelScore.correct}/${duelScore.total} Correct)

--- EXECUTIVE SUMMARY ---
${questData.summary.map((s, i) => `${i + 1}. ${s}`).join("\n")}

--- DECRYPTED CODEX AXIOMS ---
${questData.keyTerms.map((k) => `• ${k.term}: ${k.meaning}`).join("\n")}

--- COMBAT TRIAL QUESTIONS ---
${questData.questions.map((q, i) => `Q${i + 1}: ${q.question}\nCorrect Answer: ${q.options[q.correctIndex]}\nExplanation: ${q.explanation}\n`).join("\n")}
`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Study_Report_${questData.title.replace(/\s+/g, "_")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    soundEngine.playTick();
    const text = `Isekai Academy Study Report: ${questData.title} - Rank ${rank}!`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-2xl select-none">
      <div className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-zinc-950/95 border border-gold/40 shadow-[0_30px_80px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-zinc-900/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gold/15 border border-gold/30 text-gold">
              <Trophy className="w-5 h-5 text-gold-light" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-white tracking-wider flex items-center gap-2">
                TACTICAL AFTER-ACTION REPORT
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-gold/20 text-gold-light border border-gold/30">
                  VERIFIED MISSION
                </span>
              </h2>
              <p className="text-xs text-zinc-400">
                Performance evaluation and revision pack for {questData.title}.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white"
              title="Copy Summary"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownloadTxt}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gold/20 hover:bg-gold/30 border border-gold/40 text-gold-light text-xs font-mono font-bold transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download (.txt)</span>
            </button>
          </div>
        </div>

        {/* Report Content Body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-thin">
          {/* Hero Score & Rank Stamp */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-zinc-900/90 to-zinc-950 border border-white/10 flex items-center justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1">
                COMBAT TRIAL RATING
              </div>
              <h3 className="text-2xl font-bold font-sans text-white">
                {duelScore.correct} of {duelScore.total} Objectives Mastered
              </h3>
              <p className="text-xs text-gold mt-1 italic font-mono">
                &ldquo;{rank === "S" ? "Not bad at all. You might actually survive outside the walls." : "Keep sharpening your blade. You have more to give."}&rdquo; — Levi
              </p>
            </div>

            {/* Giant Rank Stamp Slam (Reference Pin 1123718544527286465 rating badge) */}
            <div
              className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center font-display font-black text-4xl shadow-2xl ${rankColor}`}
            >
              {rank}
            </div>
          </div>

          {/* Key Summary Intel */}
          <div className="p-5 rounded-2xl bg-zinc-900/40 border border-white/5 space-y-3">
            <div className="text-xs font-mono text-gold-light uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CORE SYNOPSIS POINTS</span>
            </div>
            <ul className="space-y-2 text-xs text-zinc-300">
              {questData.summary.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-gold font-mono font-bold">{idx + 1}.</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* All MCQs Review */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              TRIAL QUESTION DEBRIEF
            </div>
            <div className="space-y-2.5">
              {questData.questions.map((q, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-zinc-900/50 border border-white/5 text-xs space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-white">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Q{idx + 1}: {q.question}</span>
                  </div>
                  <div className="text-zinc-400 pl-5">
                    <span className="text-emerald-300 font-semibold">Answer:</span> {q.options[q.correctIndex]}
                  </div>
                  <div className="text-zinc-500 pl-5 text-[11px] italic">
                    {q.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="px-8 py-4 border-t border-white/10 bg-zinc-900/40 flex items-center justify-between">
          <span className="text-xs font-mono text-zinc-500">
            XP +50 VICTORY BONUS EARNED
          </span>
          <button
            onClick={() => setStudyPhase("idle")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-gold hover:from-amber-400 hover:to-gold-light text-zinc-950 font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,160,40,0.3)]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Return to Quarters</span>
          </button>
        </div>
      </div>
    </div>
  );
};
