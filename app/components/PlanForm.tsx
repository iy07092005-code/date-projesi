"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import FloatingHearts from "./FloatingHearts";

const ACTIVITIES = [
  "Sinema 🎬",
  "Yemek 🍝",
  "Yürüyüş 🚶‍♀️",
  "Kafe ☕",
  "Sürpriz, sen seç 🎁",
];

export default function PlanForm({ to }: { to: string | null }) {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [activity, setActivity] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || !time || !activity) {
      setError("Tarih, saat ve ne yapmak istediğini seçmelisin 🥺");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, date, time, activity, note }),
      });
      if (!res.ok) throw new Error("failed");
      router.push("/tesekkurler");
    } catch {
      setError("Bir şeyler ters gitti, tekrar dener misin?");
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      <FloatingHearts count={8} />
      <div className="relative z-10 w-full max-w-md pop-in">
        <form
          onSubmit={handleSubmit}
          className="bg-white/85 backdrop-blur rounded-3xl shadow-xl shadow-rose-200/60 border border-rose-100 px-7 py-8"
        >
          <div className="text-4xl text-center mb-3">🎉</div>
          <h1 className="text-xl font-bold text-rose-600 text-center mb-1">
            Harika, hadi planlayalım!
          </h1>
          <p className="text-rose-900/60 text-center text-sm mb-6">
            Sana en uygun günü ve ne yapmak istediğini seç.
          </p>

          <label className="block text-sm font-medium text-rose-800 mb-1">
            Tarih
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full mb-4 rounded-xl border border-rose-200 px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-rose-300"
          />

          <label className="block text-sm font-medium text-rose-800 mb-1">
            Saat
          </label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full mb-4 rounded-xl border border-rose-200 px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-rose-300"
          />

          <label className="block text-sm font-medium text-rose-800 mb-2">
            Ne yapmak istersin?
          </label>
          <div className="flex flex-wrap gap-2 mb-4">
            {ACTIVITIES.map((a) => (
              <button
                type="button"
                key={a}
                onClick={() => setActivity(a)}
                className={`rounded-full px-4 py-2 text-sm font-medium border transition ${
                  activity === a
                    ? "bg-rose-500 border-rose-500 text-white"
                    : "bg-white border-rose-200 text-rose-700 hover:bg-rose-50"
                }`}
              >
                {a}
              </button>
            ))}
          </div>

          <label className="block text-sm font-medium text-rose-800 mb-1">
            Eklemek istediğin bir şey var mı? (opsiyonel)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="w-full mb-4 rounded-xl border border-rose-200 px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none"
            placeholder="Örn: erken bitirelim, hava soğuk olmasın vs."
          />

          {error && <p className="text-sm text-red-500 mb-3">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-rose-500 hover:bg-rose-600 disabled:opacity-60 active:scale-95 text-white font-semibold px-8 py-3 shadow-lg shadow-rose-300 transition"
          >
            {submitting ? "Gönderiliyor..." : "Gönder 💌"}
          </button>
        </form>
      </div>
    </div>
  );
}
