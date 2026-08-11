"use client";

import { useEffect, useState } from "react";

const EMOJIS = ["💗", "💕", "💖", "💘", "❤️"];

type Heart = {
  id: number;
  left: number;
  duration: number;
  delay: number;
  scale: number;
  emoji: string;
};

export default function FloatingHearts({ count = 14 }: { count?: number }) {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    setHearts(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 10,
        scale: 0.6 + Math.random() * 1.1,
        emoji: EMOJIS[i % EMOJIS.length],
      }))
    );
  }, [count]);

  return (
    <div aria-hidden className="fixed inset-0 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart select-none"
          style={{
            left: `${h.left}%`,
            fontSize: `${1.2 * h.scale}rem`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            ["--s" as string]: h.scale,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
