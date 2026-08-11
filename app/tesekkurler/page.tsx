"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import FloatingHearts from "../components/FloatingHearts";

export default function TesekkurlerPage() {
  useEffect(() => {
    const duration = 2000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ["#fb7185", "#f472b6", "#fda4af", "#fff"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ["#fb7185", "#f472b6", "#fda4af", "#fff"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      <FloatingHearts count={16} />
      <div className="relative z-10 w-full max-w-md pop-in text-center">
        <div className="bg-white/85 backdrop-blur rounded-3xl shadow-xl shadow-rose-200/60 border border-rose-100 px-7 py-10">
          <div className="text-5xl mb-4">💖</div>
          <h1 className="text-2xl font-bold text-rose-600 mb-3">
            Teşekkür ederim!
          </h1>
          <p className="text-rose-900/80 leading-relaxed">
            Seninle vakit geçirmek için sayıyorum. Bu günü senin için
            unutulmaz kılmaya çalışacağım. Seni çok seviyorum 💗
          </p>
        </div>
      </div>
    </div>
  );
}
