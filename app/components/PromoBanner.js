"use client";
import { useState, useEffect } from "react";

export default function PromoBanner() {
  const [promos, setPromos] = useState([]);
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  // Fetch promos from Google Sheet via API route
  useEffect(() => {
    fetch("/api/promos")
      .then((r) => r.json())
      .then((data) => { if (data.length) setPromos(data); })
      .catch(() => {});
  }, []);
console.log("Loaded promos:", promos);
  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (dismissed || promos.length <= 1) return;
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % promos.length);
        setVisible(true);
      }, 400);
    }, 5000);
    return () => clearInterval(timer);
  }, [dismissed, promos]);

  if (dismissed || promos.length === 0) return null;

  const promo = promos[current];

  return (
    <div
      className={`relative transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ background: `linear-gradient(to right, ${promo.theme.from}, ${promo.theme.to})` }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-gray-800 shrink-0">
            {promo.tag}
          </span>
          <span className="text-white font-bold text-sm">{promo.title}</span>
          <span className="text-white/90 text-sm hidden md:inline">{promo.desc}</span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {promos.length > 1 && (
            <div className="flex gap-1.5">
              {promos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setVisible(true); }}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? "bg-white scale-125" : "bg-white/40"}`}
                />
              ))}
            </div>
          )}
          <button
            onClick={() => setDismissed(true)}
            className="text-white/70 hover:text-white text-lg font-bold leading-none ml-1"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
      </div>
      <div className="md:hidden text-center text-white/80 text-xs px-6 pb-2">{promo.desc}</div>
    </div>
  );
}
