"use client";

import React, { useState, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { soundEngine } from "@/lib/sound";

export const CinematicIntro: React.FC = () => {
  const introCompleted = useAppStore((s) => s.introCompleted);
  const setIntroCompleted = useAppStore((s) => s.setIntroCompleted);

  const [step, setStep] = useState(0); // 0: Black, 1: Rim light sweep, 2: Speed lines, 3: Title slam, 4: Ready to enter

  useEffect(() => {
    if (introCompleted) return;

    soundEngine.init();
    soundEngine.playIntroRiser();

    const t1 = setTimeout(() => setStep(1), 1200); // Rim light sweep
    const t2 = setTimeout(() => setStep(2), 3200); // Speed lines
    const t3 = setTimeout(() => {
      setStep(3);
      soundEngine.playSlash();
    }, 4500); // Title slam
    const t4 = setTimeout(() => setStep(4), 6200); // Ready

    const handleSkip = () => {
      finishIntro();
    };

    window.addEventListener("keydown", handleSkip);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      window.removeEventListener("keydown", handleSkip);
    };
  }, [introCompleted]);

  const finishIntro = () => {
    soundEngine.playWhoosh(0.4);
    soundEngine.playClick();
    setIntroCompleted(true);
  };

  if (introCompleted) return null;

  return (
    <div
      onClick={finishIntro}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black cursor-pointer overflow-hidden select-none"
    >
      {/* 1. Film Grain & Flicker */}
      <div className="absolute inset-0 opacity-25 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* 2. Rim Light Sweep Silhouette Reveal */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
          step >= 1 ? "opacity-80" : "opacity-0"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/characters/levi/neutral.png"
          alt="Levi Silhouette"
          className="h-[75vh] object-contain transition-all duration-1000"
          style={{
            filter: step < 3 ? "brightness(0.1) drop-shadow(0 0 40px rgba(255,200,87,0.8))" : "brightness(0.9) drop-shadow(0 0 30px rgba(200,155,101,0.5))",
            transform: step >= 2 ? "scale(1.03)" : "scale(1.0)"
          }}
        />
      </div>

      {/* 3. Speed Lines Streaks (Step >= 2) */}
      {step === 2 && (
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[repeating-linear-gradient(90deg,transparent,transparent_20px,rgba(255,255,255,0.1)_20px,rgba(255,255,255,0.1)_22px)]" />
      )}

      {/* 4. Giant Title Slam (Step >= 3) */}
      <div
        className={`relative z-10 text-center transition-all duration-500 transform ${
          step >= 3 ? "scale-100 opacity-100" : "scale-125 opacity-0"
        }`}
      >
        <div className="text-xs md:text-sm font-mono tracking-[0.35em] text-gold uppercase mb-2">
          SURVEY CORPS STUDY PROTOCOL
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-gold tracking-widest drop-shadow-[0_0_40px_rgba(255,200,87,0.7)]">
          ISEKAI ACADEMY
        </h1>

        <div className="text-xs md:text-sm text-zinc-400 font-sans tracking-widest mt-3">
          STAND FACE-TO-FACE WITH YOUR DESTINY
        </div>
      </div>

      {/* 5. Pulsing "Press Anywhere to Enter" Prompt */}
      <div
        className={`absolute bottom-12 z-10 transition-opacity duration-500 text-center ${
          step >= 3 ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="px-6 py-2.5 rounded-full bg-white/5 border border-white/20 text-xs font-mono text-zinc-300 animate-pulse">
          PRESS ANYWHERE OR ANY KEY TO ENTER
        </div>
      </div>
    </div>
  );
};
