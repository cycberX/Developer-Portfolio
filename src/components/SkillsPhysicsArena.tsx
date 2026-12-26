"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Brain, Check, Code2, Layers, Sparkles } from "pulsoicon-react";
import { SKILL_NODES } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";

// Deterministic scattered offsets (px from center assembled cluster) + rotation
const SCATTER_OFFSETS: { x: number; y: number; r: number; s: number }[] = [
  { x: -340, y: -155, r: -16, s: 0.9 },
  { x: -110, y: -195, r: 10, s: 0.86 },
  { x: 165, y: -175, r: -12, s: 0.88 },
  { x: 350, y: -95, r: 15, s: 0.92 },
  { x: -380, y: -10, r: 12, s: 0.88 },
  { x: 365, y: 20, r: -14, s: 0.9 },
  { x: -310, y: 115, r: -10, s: 0.91 },
  { x: -95, y: 175, r: 13, s: 0.87 },
  { x: 140, y: 165, r: -15, s: 0.89 },
  { x: 325, y: 125, r: 11, s: 0.92 },
  { x: -210, y: -105, r: 8, s: 0.88 },
  { x: 225, y: -60, r: -9, s: 0.9 },
];

const SKILL_SPOTLIGHTS = [
  {
    id: "fullstack",
    index: "01",
    eyebrow: "Full-Stack Architecture",
    title: "Next.js 15, React 19 & TypeScript",
    years: "4+ Years",
    pct: 96,
    desc: "App Router, Server Actions, SSR streaming, strict end-to-end TypeScript contracts, and edge-cached full-stack systems built for speed.",
    tags: ["Next.js 15", "React 19", "TypeScript", "Node.js"],
    Icon: Code2,
  },
  {
    id: "ai",
    index: "02",
    eyebrow: "AI & Autonomous Agents",
    title: "Python, RAG Pipelines & LangChain",
    years: "2+ Years",
    pct: 92,
    desc: "Semantic document indexing, vector retrieval, FastAPI inference services, and multi-step tool-calling workflows powered by Gemini & OpenAI.",
    tags: ["Python & RAG", "AI Agents", "LangChain"],
    Icon: Brain,
  },
  {
    id: "cloud",
    index: "03",
    eyebrow: "Data, Cloud & Kinetic UI",
    title: "Databases, Tailwind & Smooth Motion",
    years: "3+ Years",
    pct: 94,
    desc: "PostgreSQL, MongoDB, Prisma ORM, token-driven Tailwind design systems, Lenis scroll choreography, and zero-downtime CI/CD releases.",
    tags: ["PostgreSQL & SQL", "MongoDB", "Tailwind CSS", "Lenis & Motion", "Docker & CI/CD"],
    Icon: Layers,
  },
] as const;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function SkillsPhysicsArena() {
  const { subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const clusterWrapRef = useRef<HTMLDivElement>(null);
  const detailSlotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState<number>(-1);
  const [assembled, setAssembled] = useState(false);
  const activeIdxRef = useRef(-1);
  const assembledRef = useRef(false);

  const updateScrollScene = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) {
      tagRefs.current.forEach((el) => {
        if (el) el.style.transform = "translate3d(0,0,0) rotate(0deg) scale(1)";
      });
      if (clusterWrapRef.current) {
        clusterWrapRef.current.style.transform = "translate3d(0,0,0) scale(1)";
      }
      if (!assembledRef.current) {
        assembledRef.current = true;
        setAssembled(true);
      }
      if (activeIdxRef.current !== 0) {
        activeIdxRef.current = 0;
        setActiveIdx(0);
      }
      return;
    }

    const rect = section.getBoundingClientRect();
    const totalScrollable = section.offsetHeight - window.innerHeight;
    const progress =
      totalScrollable > 0
        ? Math.min(1, Math.max(0, -rect.top / totalScrollable))
        : 0;

    // Phase 1 (0 -> 0.34): Scattered tags converge together at the center
    const assembleRaw = Math.min(1, Math.max(0, progress / 0.34));
    const isAssembled = assembleRaw >= 0.96;

    tagRefs.current.forEach((el, idx) => {
      if (!el) return;
      const offset = SCATTER_OFFSETS[idx % SCATTER_OFFSETS.length];
      const stagger = (idx % 4) * 0.05;
      const localRaw = Math.min(
        1,
        Math.max(0, (assembleRaw - stagger) / (1 - stagger))
      );
      const t = 1 - easeOutCubic(localRaw);

      const x = offset.x * t;
      const y = offset.y * t;
      const r = offset.r * t;
      const s = 1 - (1 - offset.s) * t;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;
    });

    // Once assembled, gently lift & tighten the centered tag cluster to make room for the detail cards
    const liftRaw = Math.min(1, Math.max(0, (progress - 0.32) / 0.14));
    const lift = easeOutCubic(liftRaw);
    if (clusterWrapRef.current) {
      const yShift = -lift * 18;
      const scale = 1 - lift * 0.05;
      clusterWrapRef.current.style.transform = `translate3d(0, ${yShift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    }

    // Phase 2 (0.36 -> 0.96): Reveal skill detail cards ONE BY ONE on scroll
    let nextActive = -1;
    if (progress >= 0.34) {
      const detailProgress = Math.min(
        0.999,
        Math.max(0, (progress - 0.34) / 0.6)
      );
      nextActive = Math.min(
        SKILL_SPOTLIGHTS.length - 1,
        Math.floor(detailProgress * SKILL_SPOTLIGHTS.length)
      );
    }

    detailSlotRefs.current.forEach((slot, idx) => {
      if (!slot) return;
      const isCurrent = idx === nextActive;
      const isPast = nextActive > idx;
      if (isCurrent) {
        slot.style.opacity = "1";
        slot.style.transform = "translate3d(0, 0, 0) scale(1)";
        slot.style.pointerEvents = "auto";
      } else if (isPast) {
        slot.style.opacity = "0";
        slot.style.transform = "translate3d(0, -28px, 0) scale(0.96)";
        slot.style.pointerEvents = "none";
      } else {
        slot.style.opacity = "0";
        slot.style.transform = "translate3d(0, 28px, 0) scale(0.96)";
        slot.style.pointerEvents = "none";
      }
    });

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, progress).toFixed(3)})`;
    }

    if (isAssembled !== assembledRef.current) {
      assembledRef.current = isAssembled;
      setAssembled(isAssembled);
    }
    if (nextActive !== activeIdxRef.current) {
      activeIdxRef.current = nextActive;
      setActiveIdx(nextActive);
    }
  }, []);

  useEffect(() => {
    const unsub = subscribe(() => updateScrollScene());
    const onNativeScroll = () => updateScrollScene();
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", updateScrollScene, { passive: true });
    updateScrollScene();

    return () => {
      unsub();
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", updateScrollScene);
    };
  }, [subscribe, updateScrollScene]);

  const activeTags =
    activeIdx >= 0 ? new Set<string>(SKILL_SPOTLIGHTS[activeIdx].tags) : null;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative lg:min-h-[320vh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-section px-gutter-md lg:px-gutter-xl overflow-x-clip">
        <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center">
          {/* Clean Centered Section Heading */}
          <div className="flex flex-col items-center gap-3 mb-gutter-lg">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest inline-flex items-center gap-2">
              {assembled ? (
                <Check size={14} play className="text-success" />
              ) : (
                <Sparkles size={14} />
              )}
              {assembled
                ? activeIdx >= 0
                  ? `Capability ${SKILL_SPOTLIGHTS[activeIdx].index} of 0${SKILL_SPOTLIGHTS.length}`
                  : "Stack Assembled"
                : "Scroll to Assemble Stack"}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-on-surface leading-tight">
              Capabilities, Unified.
            </h2>
          </div>

          {/* Centered Scattered → Assembled Skills Cluster */}
          <div
            ref={clusterWrapRef}
            className="will-change-transform flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-3xl mx-auto mb-gutter-lg transition-transform duration-200 ease-out"
          >
            {SKILL_NODES.map((node, idx) => {
              const isHighlighted = activeTags ? activeTags.has(node.name) : false;
              const isDimmed = activeTags ? !isHighlighted : false;

              let colorClass =
                "bg-surface-container-lowest text-on-surface shadow-sm";
              if (isHighlighted) {
                colorClass = "bg-primary text-on-primary shadow-md";
              } else if (!activeTags && node.highlight) {
                colorClass =
                  "bg-secondary-container text-on-secondary-container shadow-sm";
              }

              return (
                <span
                  key={node.id}
                  ref={(el) => {
                    tagRefs.current[idx] = el;
                  }}
                  style={{ opacity: isDimmed ? 0.35 : 1 }}
                  className={`will-change-transform px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-title font-semibold text-body-sm sm:text-body-md whitespace-nowrap transition-[opacity,background-color,color,box-shadow] duration-300 ${colorClass}`}
                >
                  {node.name}
                </span>
              );
            })}
          </div>

          {/* Subtle Scroll Track */}
          <div className="hidden lg:block w-56 h-1 rounded-full bg-surface-container-high overflow-hidden mb-gutter-lg">
            <div
              ref={progressBarRef}
              className="h-full bg-primary origin-left will-change-transform"
              style={{ transform: "scaleX(0.05)" }}
            />
          </div>

          {/* Desktop: One-by-One Scroll-Revealed Detail Spotlight */}
          <div className="hidden lg:block relative w-full max-w-2xl min-h-[250px]">
            {SKILL_SPOTLIGHTS.map((item, idx) => {
              const Icon = item.Icon;
              const isActive = idx === activeIdx;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    detailSlotRefs.current[idx] = el;
                  }}
                  style={{
                    opacity: 0,
                    transform: "translate3d(0, 28px, 0) scale(0.96)",
                    transition:
                      "opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="absolute inset-0 bg-surface-container-lowest rounded-3xl p-gutter-xl tonal-card flex flex-col justify-between text-left"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-label text-label-sm text-primary uppercase block mb-1">
                        {item.index} · {item.eyebrow}
                      </span>
                      <h3 className="font-display text-3xl text-on-surface">
                        {item.title}
                      </h3>
                    </div>
                    <div className="w-11 h-11 rounded-2xl bg-surface-container-low text-primary flex items-center justify-center shrink-0">
                      <Icon size={22} play={isActive} />
                    </div>
                  </div>

                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed my-3">
                    {item.desc}
                  </p>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between font-label text-label-sm uppercase">
                      <span className="text-on-surface-variant">
                        {item.years} Production Experience
                      </span>
                      <span className="text-primary tabular-nums">
                        {item.pct}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-surface-container-high overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
                        style={{ width: isActive ? `${item.pct}%` : "0%" }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile: Stacked Clean Detail Cards */}
          <div className="lg:hidden flex flex-col gap-gutter-md w-full mt-4 text-left">
            {SKILL_SPOTLIGHTS.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.id}
                  className="bg-surface-container-lowest rounded-3xl p-gutter-lg tonal-card flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-label text-label-sm text-primary uppercase block mb-1">
                        {item.index} · {item.eyebrow}
                      </span>
                      <h3 className="font-display text-2xl text-on-surface">
                        {item.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-surface-container-low text-primary flex items-center justify-center shrink-0">
                      <Icon size={20} />
                    </div>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
