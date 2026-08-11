"use client";

import { useEffect, useState } from "react";
import type { DateResponse } from "@/lib/store";

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [responses, setResponses] = useState<DateResponse[]>([]);

  useEffect(() => {
    const saved = sessionStorage.getItem("admin-key");
    if (saved) {
      setKey(saved);
      void load(saved);
    }
  }, []);

  async function load(k: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/responses", {
        headers: { "x-admin-key": k },
      });
      if (!res.ok) {
        setAuthed(false);
        setError("Şifre yanlış.");
        sessionStorage.removeItem("admin-key");
        return;
      }
      const data = await res.json();
      setResponses(data.responses);
      setAuthed(true);
      sessionStorage.setItem("admin-key", k);
    } catch {
      setError("Bağlantı hatası.");
    } finally {
      setLoading(false);
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-rose-50">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void load(key);
          }}
          className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-rose-100 p-6"
        >
          <h1 className="text-lg font-bold text-rose-600 mb-4">
            Admin Girişi
          </h1>
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Şifre"
            className="w-full rounded-xl border border-rose-200 px-4 py-2.5 mb-3 focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
          {error && <p className="text-sm text-red-500 mb-3">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold px-6 py-2.5 disabled:opacity-60"
          >
            {loading ? "Kontrol ediliyor..." : "Giriş yap"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rose-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-rose-700">
            Gelen Cevaplar ({responses.length})
          </h1>
          <button
            onClick={() => load(key)}
            className="text-sm rounded-full border border-rose-300 text-rose-600 px-4 py-1.5 hover:bg-rose-100"
          >
            Yenile
          </button>
        </div>

        {responses.length === 0 && (
          <p className="text-rose-900/60">Henüz bir cevap gelmedi.</p>
        )}

        <div className="space-y-4">
          {responses.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-2xl border border-rose-100 shadow-sm p-5"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-rose-700">
                  {r.to ?? "İsimsiz"}
                </span>
                <span className="text-xs text-rose-400">
                  {new Date(r.createdAt).toLocaleString("tr-TR")}
                </span>
              </div>
              <p className="text-sm text-rose-900">
                <strong>Tarih:</strong> {r.date} &nbsp;
                <strong>Saat:</strong> {r.time}
              </p>
              <p className="text-sm text-rose-900 mt-1">
                <strong>Aktivite:</strong> {r.activity}
              </p>
              {r.note && (
                <p className="text-sm text-rose-900/80 mt-1">
                  <strong>Not:</strong> {r.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
