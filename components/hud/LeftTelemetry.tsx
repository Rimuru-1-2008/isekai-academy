"use client";

import React from "react";
import { useAppStore } from "@/lib/store";
import { Shield, Flame, Heart } from "lucide-react";

export const LeftTelemetry: React.FC = () => {
  const xp = useAppStore((s) => s.xp);
  const level = useAppStore((s) => s.level);
  const bond = useAppStore((s) => s.bond);
  const streakDays = useAppStore((s) => s.streakDays);

  // Level progress (XP % within current 100 block)
  const currentLevelProgress = xp % 100;

  return (
    <aside className="fixed left-6 top-24 z-40 flex flex-col gap-4 pointer-events-none select-none">
      {/* 1. Squad Crest Card (Reference Pin 1146306911429517328) */}
      <div className="pointer-events-auto p-4 rounded-2xl bg-zinc-950/70 backdrop-blur-xl border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.6)] w-56">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shadow-[0_0_15px_rgba(200,155,101,0.2)]">
            <Shield className="w-5 h-5 text-gold-light" />
          </div>
          <div>
            <div className="text-[10px] font-mono tracking-widest text-gold uppercase">
              Survey Corps
            </div>
            <div className="text-sm font-bold text-white tracking-wide">
              Special Ops
            </div>
            <div className="text-[10px] font-mono text-zinc-500">
              Squad /// 01
            </div>
          </div>
        </div>

        {/* Level & XP Arc Bar */}
        <div className="space-y-1.5 pt-2 border-t border-white/5">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-zinc-400">RANK LEVEL</span>
            <span className="text-gold-light font-bold">LVL {level}</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-zinc-800/80 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-gold-light rounded-full transition-all duration-500"
              style={{ width: `${currentLevelProgress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
            <span>{currentLevelProgress} / 100 XP</span>
            <span>Total {xp} XP</span>
          </div>
        </div>

        {/* Bond & Hearts Meter */}
        <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/5 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span className="text-zinc-300">BOND</span>
          </div>
          <span className="text-rose-400 font-bold">{bond}%</span>
        </div>

        {/* Streak Flame */}
        <div className="flex items-center justify-between pt-2 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-zinc-300">STREAK</span>
          </div>
          <span className="text-amber-400 font-bold">{streakDays} DAYS</span>
        </div>
      </div>

      {/* 2. Tactical Japanese Vertical Banner (Reference Pin 1146306911429517328) */}
      <div className="px-2 py-4 rounded-xl bg-zinc-950/40 backdrop-blur-md border border-white/5 flex flex-col items-center gap-2 text-zinc-400 select-none">
        <span className="text-[10px] font-mono text-gold/80 tracking-tighter">SURVEY</span>
        <div 
          className="text-xs font-serif text-zinc-400 tracking-widest writing-vertical"
          style={{ writingMode: "vertical-rl" }}
        >
          リヴァイ・兵士長
        </div>
      </div>
    </aside>
  );
};
