"use client";

import React from "react";
import { useAppStore } from "@/lib/store";
import { X, Lock, CheckCircle2, Shield } from "lucide-react";

export const CharacterRosterModal: React.FC = () => {
  const isRosterOpen = useAppStore((s) => s.isRosterOpen);
  const setRosterOpen = useAppStore((s) => s.setRosterOpen);

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRosterOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [setRosterOpen]);

  if (!isRosterOpen) return null;

  const characters = [
    {
      id: "levi",
      name: "Levi Ackerman",
      title: "Captain of the Special Operations Squad",
      series: "Attack on Titan",
      status: "unlocked",
      image: "/characters/levi/neutral.png",
      tag: "PHASE 1 CHAMPION"
    },
    {
      id: "yami",
      name: "Yami Sukehiro",
      title: "Captain of the Black Bulls",
      series: "Black Clover",
      status: "locked",
      tag: "COMING SOON"
    },
    {
      id: "light",
      name: "Light Yagami",
      title: "God of the New World",
      series: "Death Note",
      status: "locked",
      tag: "COMING SOON"
    },
    {
      id: "gojo",
      name: "Gojo Satoru",
      title: "The Strongest Jujutsu Sorcerer",
      series: "Jujutsu Kaisen",
      status: "locked",
      tag: "COMING SOON"
    },
    {
      id: "makima",
      name: "Makima",
      title: "Control Devil",
      series: "Chainsaw Man",
      status: "locked",
      tag: "COMING SOON"
    },
    {
      id: "frieren",
      name: "Frieren",
      title: "Mage of the Hero Party",
      series: "Beyond Journey's End",
      status: "locked",
      tag: "COMING SOON"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-2xl select-none">
      <div className="relative w-full max-w-5xl rounded-3xl bg-zinc-950/95 border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-zinc-900/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gold/15 border border-gold/30 text-gold">
              <Shield className="w-5 h-5 text-gold-light" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-white tracking-wider">
                ISEKAI ACADEMY ROSTER
              </h2>
              <p className="text-xs text-zinc-400">
                1 Unlocked Vertical Slice Champion + 5 Incoming Legends.
              </p>
            </div>
          </div>
          <button
            onClick={() => setRosterOpen(false)}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grid of Characters */}
        <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 scrollbar-thin">
          {characters.map((char) => {
            const isUnlocked = char.status === "unlocked";
            return (
              <div
                key={char.id}
                className={`relative group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col ${
                  isUnlocked
                    ? "bg-gradient-to-b from-zinc-900/80 to-zinc-950 border-gold/50 shadow-[0_0_30px_rgba(200,155,101,0.25)]"
                    : "bg-zinc-950/40 border-white/5 opacity-60 hover:opacity-75"
                }`}
              >
                {/* Character Preview Canvas */}
                <div className="relative h-64 w-full overflow-hidden bg-black/40 flex items-center justify-center">
                  {isUnlocked ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={char.image}
                      alt={char.name}
                      className="h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-zinc-600">
                      <Lock className="w-10 h-10 stroke-[1.5]" />
                      <span className="text-xs font-mono tracking-widest uppercase">
                        CLASSIFIED
                      </span>
                    </div>
                  )}

                  {/* Badge */}
                  <div className="absolute top-3 right-3">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                        isUnlocked
                          ? "bg-gold/20 text-gold-light border-gold/40"
                          : "bg-white/5 text-zinc-500 border-white/10"
                      }`}
                    >
                      {char.tag}
                    </span>
                  </div>
                </div>

                {/* Info Card */}
                <div className="p-5 flex-1 flex flex-col justify-between border-t border-white/5">
                  <div>
                    <div className="text-[10px] font-mono tracking-widest text-gold uppercase mb-1">
                      {char.series}
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      {char.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      {char.title}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    {isUnlocked ? (
                      <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>ACTIVE COMPANION</span>
                      </div>
                    ) : (
                      <span className="text-xs text-zinc-600 font-mono">LOCKED</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
