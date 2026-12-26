"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EXPERIENCE } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";

export function ExperienceSection() {
  const { subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  // Scroll-pinned 3D stacked card deck: each card rises one by one & pushes previous cards back in depth
  const updateDeck = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.innerWidth < 1024) return;

    const rect = section.getBoundingClientRect();
    const totalScrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const raw = Math.min(1, Math.max(0, -rect.top / totalScrollable));

    // Map raw scroll [0..1] smoothly across the 3 cards [0..2]
    const stage = raw * (EXPERIENCE.length - 1);
    const current = Math.min(EXPERIENCE.length - 1, Math.round(stage));

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const diff = idx - stage; // >0 = upcoming below, 0 = active center, <0 = past pushed back

      if (diff <= 0) {
        const back = Math.min(2, Math.abs(diff));
        const y = -back * 26;
        const scale = 1 - back * 0.06;
        const rotX = back * 3.5;
        const opacity = Math.max(0.35, 1 - back * 0.28);
        card.style.transform = `perspective(1100px) translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateX(${rotX.toFixed(2)}deg)`;
        card.style.opacity = opacity.toFixed(2);
        card.style.zIndex = String(10 + idx);
      } else {
        const enter = Math.min(1, diff);
        const y = enter * 110;
        const scale = 1 - enter * 0.04;
        const rot = enter * (idx % 2 === 0 ? -4 : 4);
        const opacity = Math.max(0, 1 - enter * 1.15);
        card.style.transform = `perspective(1100px) translate3d(0, ${y.toFixed(1)}%, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        card.style.opacity = opacity.toFixed(2);
        card.style.zIndex = String(10 + idx);
      }
    });

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.1, raw).toFixed(3)})`;
    }
    if (current !== activeIdxRef.current) {
      activeIdxRef.current = current;
      setActiveIdx(current);
    }
  }, []);

  useEffect(() => {
    const unsub = subscribe(() => updateDeck());
    window.addEventListener("scroll", updateDeck, { passive: true });
    window.addEventListener("resize", updateDeck, { passive: true });
    updateDeck();
    return () => {
      unsub();
      window.removeEventListener("scroll", updateDeck);
      window.removeEventListener("resize", updateDeck);
    };
  }, [subscribe, updateDeck]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative lg:min-h-[250vh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-section px-gutter-md lg:px-gutter-xl overflow-x-clip">
        <div className="max-w-4xl mx-auto w-full">
          <div className="text-center mb-gutter-xl">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest block mb-2">
              Journey &amp; Milestones
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-on-surface">
              Five Years of Continuous Shipping.
            </h2>
          </div>

          {/* Desktop: Scroll-Pinned 3D Stacked Card Deck */}
          <div className="hidden lg:flex flex-col items-center">
            <div className="relative w-full max-w-2xl h-[320px]">
              {EXPERIENCE.map((item, idx) => (
                <article
                  key={item.title}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 will-change-transform bg-surface-container-lowest rounded-[2rem] p-10 shadow-[0_24px_60px_-20px_rgba(28,27,24,0.14)] border border-outline-variant/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`font-label text-label-sm uppercase tabular-nums ${
                          item.periodAccent
                            ? "text-primary"
                            : "text-on-surface-variant"
                        }`}
                      >
                        {item.period}
                      </span>
                      <span className="font-label text-label-sm text-outline tabular-nums">
                        0{idx + 1} / 0{EXPERIENCE.length}
                      </span>
                    </div>
                    <h3 className="font-display text-4xl text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-label text-label-sm text-primary uppercase mt-1.5">
                      {item.org}
                    </p>
                    <p className="font-body text-body-lg text-on-surface-variant mt-4 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span
                      className={`font-label text-label-sm uppercase ${
                        item.statusSuccess
                          ? "text-success"
                          : "text-on-surface-variant"
                      }`}
                    >
                      {item.status}
                    </span>
                    <div className="w-8 h-[2px] bg-primary rounded-full" />
                  </div>
                </article>
              ))}
            </div>

            {/* Deck Progress Dots + Track */}
            <div className="flex items-center gap-4 mt-10 w-64">
              <div className="flex-1 h-1 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full bg-primary origin-left will-change-transform"
                  style={{ transform: "scaleX(0.1)" }}
                />
              </div>
              <span className="font-label text-label-sm text-primary tabular-nums">
                0{activeIdx + 1}/0{EXPERIENCE.length}
              </span>
            </div>
          </div>

          {/* Mobile: Clean Vertical Stack */}
          <div className="lg:hidden flex flex-col gap-gutter-md">
            {EXPERIENCE.map((item) => (
              <article
                key={item.title}
                className="bg-surface-container-low rounded-3xl p-gutter-xl tonal-card flex flex-col justify-between gap-gutter-md"
              >
                <div>
                  <span
                    className={`font-label text-label-sm uppercase block mb-3 tabular-nums ${
                      item.periodAccent
                        ? "text-primary"
                        : "text-on-surface-variant"
                    }`}
                  >
                    {item.period}
                  </span>
                  <h3 className="font-display text-3xl text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-label text-label-sm text-on-surface-variant uppercase mt-1">
                    {item.org}
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant mt-3">
                    {item.desc}
                  </p>
                </div>
                <span
                  className={`font-label text-label-sm uppercase ${
                    item.statusSuccess
                      ? "text-success"
                      : "text-on-surface-variant"
                  }`}
                >
                  {item.status}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
