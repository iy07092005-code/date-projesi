"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import FloatingHearts from "./FloatingHearts";

const DODGE_MESSAGES = [
  "Olmaz öyle 😏",
  "Yakalayamazsın 😝",
  "Bir daha dene 💫",
  "Yaklaşma bakalım 🙈",
  "Hiç şansın yok 😌",
  "Evet'e bas hadi 💗",
];

export default function Invite({ to }: { to: string | null }) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [dodgeMsg, setDodgeMsg] = useState(DODGE_MESSAGES[0]);
  const [dodgeCount, setDodgeCount] = useState(0);

  function dodge() {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const btnW = 120;
    const btnH = 52;
    const maxX = Math.max(rect.width - btnW, 0);
    const maxY = Math.max(rect.height - btnH, 0);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    setNoPos({ x, y });
    setDodgeMsg(DODGE_MESSAGES[Math.floor(Math.random() * DODGE_MESSAGES.length)]);
    setDodgeCount((c) => c + 1);
  }

  function goYes() {
    const params = to ? `?to=${encodeURIComponent(to)}` : "";
    router.push(`/plan${params}`);
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      <FloatingHearts />
      <div className="relative z-10 w-full max-w-md pop-in">
        <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl shadow-rose-200/60 border border-rose-100 px-7 py-10 text-center">
          <div className="text-5xl mb-4">💌</div>
          <h1 className="text-2xl font-bold text-rose-600 mb-2">
            {to ? `${to}, sana bir sorum var...` : "Sana bir sorum var..."}
          </h1>
          <p className="text-rose-900/70 mb-8">
            Benimle bir buluşmaya çıkar mısın?
          </p>

          <div
            ref={containerRef}
            className="relative h-40 flex items-center justify-center"
          >
            <button
              onClick={goYes}
              className="z-10 rounded-full bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-semibold px-8 py-3 shadow-lg shadow-rose-300 transition"
            >
              Evet 💕
            </button>

            <button
              onMouseEnter={dodge}
              onTouchStart={(e) => {
                e.preventDefault();
                dodge();
              }}
              onClick={(e) => e.preventDefault()}
              style={
                noPos
                  ? {
                      position: "absolute",
                      left: noPos.x,
                      top: noPos.y,
                      transition: "left 0.18s ease, top 0.18s ease",
                    }
                  : { position: "static" }
              }
              className="rounded-full bg-white border border-rose-200 text-rose-400 font-medium px-6 py-3 ml-4 shadow"
            >
              Hayır
            </button>
          </div>

          {dodgeCount > 0 && (
            <p className="text-sm text-rose-400 mt-2">{dodgeMsg}</p>
          )}
        </div>
      </div>
    </div>
  );
}
