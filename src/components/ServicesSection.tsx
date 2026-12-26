"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, Globe, Sparkles } from "pulsoicon-react";
import { SERVICES } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";

const ICON_MAP = {
  web: Globe,
  ai: Bot,
  motion: Sparkles,
} as const;

export function ServicesSection() {
  const { subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"sprint" | "product">("sprint");
  const [pulseIcons, setPulseIcons] = useState(false);

  const handleMode = (next: "sprint" | "product") => {
    setMode(next);
    setPulseIcons(true);
    setTimeout(() => setPulseIcons(false), 600);
  };

  // Full-screen scroll-pinned hold: keeps primary terracotta filling the whole screen while animating cards in one by one
  const updateCards = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const isDesktop = window.innerWidth >= 1024;
    const total = Math.max(
      1,
      isDesktop ? el.offsetHeight - window.innerHeight : window.innerHeight * 0.7
    );
    const raw = Math.min(
      1,
      Math.max(0, isDesktop ? -rect.top / total : (window.innerHeight * 0.85 - rect.top) / total)
    );

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const start = idx * 0.18;
      const local = Math.min(1, Math.max(0, (raw - start) / 0.36));
      const eased = 1 - Math.pow(1 - local, 3);
      const y = (1 - eased) * 56;
      const scale = 0.9 + eased * 0.1;
      card.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      card.style.opacity = (0.15 + eased * 0.85).toFixed(2);
    });

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, raw).toFixed(3)})`;
    }

    if (raw > 0.35) {
      setPulseIcons(true);
    }
  }, []);

  useEffect(() => {
    const unsub = subscribe(() => updateCards());
    window.addEventListener("scroll", updateCards, { passive: true });
    window.addEventListener("resize", updateCards, { passive: true });
    updateCards();
    return () => {
      unsub();
      window.removeEventListener("scroll", updateCards);
      window.removeEventListener("resize", updateCards);
    };
  }, [subscribe, updateCards]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-primary text-on-primary lg:min-h-[210vh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-section px-gutter-md lg:px-gutter-xl overflow-hidden">
        {/* Subtle breathing ambient light ring inside full-screen primary stage */}
        <div
          aria-hidden="true"
          className="cta-aura pointer-events-none absolute -top-40 right-[-10%] w-[42rem] h-[42rem] rounded-full border border-on-primary/15"
        />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <span className="font-label text-label-sm text-secondary-container uppercase tracking-widest block mb-2">
                Collaboration Models
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-on-primary">
                Ways We Can Build Together.
              </h2>
            </div>

            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-on-primary/15 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => handleMode("sprint")}
                className={`px-4 py-2 rounded-full font-label text-label-sm uppercase transition-colors btn-tactile ${
                  mode === "sprint"
                    ? "bg-surface-container-lowest text-primary"
                    : "text-on-primary/85 hover:text-on-primary"
                }`}
              >
                2-Week Sprint
              </button>
              <button
                type="button"
                onClick={() => handleMode("product")}
                className={`px-4 py-2 rounded-full font-label text-label-sm uppercase transition-colors btn-tactile ${
                  mode === "product"
                    ? "bg-surface-container-lowest text-primary"
                    : "text-on-primary/85 hover:text-on-primary"
                }`}
              >
                Full Product
              </button>
            </div>
          </div>

          {/* Subtle white progress line while holding full screen */}
          <div className="hidden lg:block w-full h-1 rounded-full bg-on-primary/20 overflow-hidden mb-gutter-xl">
            <div
              ref={progressBarRef}
              className="h-full bg-surface-container-lowest origin-left will-change-transform"
              style={{ transform: "scaleX(0.08)" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon];
              return (
                <div
                  key={service.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="will-change-transform bg-surface-container-lowest text-on-surface rounded-3xl p-gutter-xl shadow-[0_24px_56px_-18px_rgba(28,27,24,0.28)]"
                >
                  <div className="text-primary mb-4 inline-flex">
                    <Icon size={32} play={pulseIcons} />
                  </div>
                  <h3 className="font-display text-3xl text-on-surface mb-2">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant mb-5">
                    {service.desc}
                  </p>
                  <span className="font-label text-label-sm text-primary uppercase">
                    {mode === "product"
                      ? service.productMeta
                      : service.sprintMeta}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
