"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Brain, Gauge, Layers } from "pulsoicon-react";
import { AnimatedLine } from "./AnimatedLine";
import { useLenis } from "./LenisProvider";

const PILLARS = [
  {
    id: "speed",
    title: "Sub-100ms Feel",
    desc: "Edge-cached APIs, lean bundles, and hardware-accelerated motion.",
    bg: "bg-surface-container-low",
    Icon: Gauge,
  },
  {
    id: "ai",
    title: "Applied AI",
    desc: "Multi-agent RAG pipelines and tool-calling workflows built for reliability.",
    bg: "bg-surface-container-lowest",
    Icon: Brain,
  },
  {
    id: "craft",
    title: "Tonal Craft",
    desc: "Hierarchy built from light, typography, and rhythm — never heavy boxes.",
    bg: "bg-surface-container-low",
    Icon: Layers,
  },
];

const STATEMENT =
  "From building healthcare platforms like Smile N Care and Aryan Dental Clinic to engineering full-stack client systems at CyberX Info Consultants and completing my B.E. in Information Technology at SPPU, my focus has stayed constant: clean architecture, measurable speed, and expressive interfaces.";

const WORDS = STATEMENT.split(" ");

export function AboutSection() {
  const { subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [inView, setInView] = useState(false);

  const updateOnScroll = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const viewH = window.innerHeight;
    const raw = Math.min(
      1,
      Math.max(0, (viewH * 0.85 - rect.top) / (viewH * 0.65))
    );

    const total = wordRefs.current.length;
    wordRefs.current.forEach((span, idx) => {
      if (!span) return;
      const threshold = idx / total;
      const lit = Math.min(1, Math.max(0.24, (raw - threshold * 0.82) * 4.5));
      span.style.opacity = lit.toFixed(2);
    });

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const local = Math.min(1, Math.max(0, (raw - idx * 0.14) / 0.55));
      const eased = 1 - Math.pow(1 - local, 3);
      card.style.transform = `translate3d(0, ${((1 - eased) * 28).toFixed(1)}px, 0)`;
      card.style.opacity = (0.35 + eased * 0.65).toFixed(2);
    });

    if (raw > 0.55) setInView(true);
  }, []);

  useEffect(() => {
    const unsub = subscribe(() => updateOnScroll());
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
    return () => {
      unsub();
      window.removeEventListener("scroll", updateOnScroll);
    };
  }, [subscribe, updateOnScroll]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-section px-gutter-md lg:px-gutter-xl max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <h2 className="font-display text-4xl lg:text-5xl text-on-surface leading-tight">
            Software should feel{" "}
            <span className="italic text-primary">effortless</span>, fast, and
            human.
          </h2>
          <AnimatedLine
            viewBox="0 0 200 36"
            className="w-48 h-10 mt-2"
            paths={[
              {
                d: "M2 24 C 34 4, 66 34, 98 18 C 130 2, 162 32, 198 12",
                stroke: "#A6330C",
                strokeWidth: 2,
              },
            ]}
          />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <p className="font-body text-body-lg text-on-surface leading-relaxed">
            {WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                style={{ opacity: 0.24 }}
                className="transition-opacity duration-150 inline"
              >
                {word}{" "}
              </span>
            ))}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {PILLARS.map(({ id, title, desc, bg, Icon }, idx) => (
              <div
                key={id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`${bg} rounded-2xl p-gutter-lg tonal-card will-change-transform`}
              >
                <div className="text-primary mb-3 inline-flex">
                  <Icon size={26} play={inView} />
                </div>
                <h3 className="font-title font-semibold text-title-md text-on-surface mb-1">
                  {title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
