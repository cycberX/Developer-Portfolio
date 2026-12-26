"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Layers, Rocket, Sparkles, Zap } from "pulsoicon-react";
import { PROCESS_STEPS } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";

const STEP_ICONS = [Sparkles, Layers, Zap, Rocket];

export function ProcessSection() {
  const { subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const spineFillRef = useRef<HTMLDivElement>(null);
  const spineTrackRef = useRef<HTMLDivElement>(null);
  const expandDotRef = useRef<HTMLDivElement>(null);
  const [activeCount, setActiveCount] = useState(0);
  const [isSpreading, setIsSpreading] = useState(false);
  const activeCountRef = useRef(0);
  const spreadingRef = useRef(false);

  const updateZigZag = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const viewH = window.innerHeight;
    const total = Math.max(1, rect.height - viewH * 0.25);
    const raw = Math.min(1, Math.max(0, (viewH * 0.72 - rect.top) / total));

    if (spineFillRef.current) {
      spineFillRef.current.style.transform = `scaleY(${raw.toFixed(4)})`;
    }

    const lit = Math.min(
      PROCESS_STEPS.length,
      Math.max(0, Math.floor(raw * (PROCESS_STEPS.length + 0.35)))
    );
    if (lit !== activeCountRef.current) {
      activeCountRef.current = lit;
      setActiveCount(lit);
    }

    // Wait until the 4th card has scrolled well up and the spine reaches the distant point before expanding
    if (expandDotRef.current) {
      const growRaw = Math.min(1, Math.max(0, (raw - 0.84) / 0.16));
      const eased = growRaw * growRaw * (3 - 2 * growRaw);
      const scale = 1 + eased * 155;
      expandDotRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${scale.toFixed(2)})`;

      const spreadingNow = growRaw > 0.08;
      if (spreadingNow !== spreadingRef.current) {
        spreadingRef.current = spreadingNow;
        setIsSpreading(spreadingNow);
      }
    }
  }, []);

  useEffect(() => {
    const unsub = subscribe(() => updateZigZag());
    const onNativeScroll = () => updateZigZag();
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", updateZigZag, { passive: true });
    updateZigZag();

    return () => {
      unsub();
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", updateZigZag);
    };
  }, [subscribe, updateZigZag]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-24 lg:py-32 px-gutter-md lg:px-gutter-xl overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-24">
          <span className="font-label text-label-sm text-primary uppercase tracking-widest block mb-3">
            Engineering Process
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-on-surface leading-tight">
            How Ideas Become Production Systems.
          </h2>
        </div>

        {/* Zig-Zag Timeline with Scroll-Drawn Line & Node Points */}
        <div className="relative">
          <div
            ref={spineTrackRef}
            aria-hidden="true"
            className={`absolute top-0 bottom-6 left-5 lg:left-1/2 -translate-x-1/2 w-[2px] rounded-full transition-colors duration-300 ${
              isSpreading ? "bg-white/40" : "bg-outline-variant/60"
            }`}
          >
            <div
              ref={spineFillRef}
              className={`w-full h-full origin-top will-change-transform rounded-full transition-colors duration-300 ${
                isSpreading ? "bg-white" : "bg-primary"
              }`}
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <div className="flex flex-col gap-12 lg:gap-20">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              const isRight = idx % 2 === 1;
              const isLit = idx < activeCount;

              return (
                <div
                  key={step.num}
                  className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center"
                >
                  {/* Node Point Dot on the Spine */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 lg:left-1/2 top-8 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 z-10 w-5 h-5 rounded-full border-[3px] transition-all duration-500 ${
                      isSpreading
                        ? "bg-white border-white scale-110 shadow-[0_0_0_6px_rgba(255,255,255,0.22)]"
                        : isLit
                          ? "bg-primary border-surface-container-lowest scale-125 shadow-[0_0_0_6px_rgba(166,51,12,0.18)]"
                          : "bg-surface border-outline-variant scale-90"
                    }`}
                  />

                  {/* Branch tick on desktop */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] w-8 transition-all duration-500 ${
                      isRight ? "left-1/2 origin-left" : "right-1/2 origin-right"
                    } ${
                      isSpreading
                        ? "bg-white scale-x-100"
                        : isLit
                          ? "bg-primary scale-x-100"
                          : "bg-outline-variant/50 scale-x-0"
                    }`}
                  />

                  {/* Card alternating Left / Right */}
                  <div
                    className={`pl-14 lg:pl-0 ${
                      isRight
                        ? "lg:col-start-2 lg:pl-6"
                        : "lg:col-start-1 lg:pr-6 lg:text-right"
                    }`}
                  >
                    <article
                      style={{
                        opacity: isLit ? 1 : 0.25,
                        transform: isLit
                          ? "translate3d(0, 0, 0) scale(1)"
                          : isRight
                            ? "translate3d(32px, 16px, 0) scale(0.96)"
                            : "translate3d(-32px, 16px, 0) scale(0.96)",
                        transition:
                          "opacity 560ms cubic-bezier(0.22, 1, 0.36, 1), transform 620ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="bg-surface-container-lowest rounded-3xl p-gutter-xl tonal-card flex flex-col gap-3"
                    >
                      <div
                        className={`flex items-center gap-3 ${
                          isRight
                            ? "justify-between"
                            : "lg:flex-row-reverse justify-between"
                        }`}
                      >
                        <span className="font-display text-4xl sm:text-5xl italic text-primary tabular-nums leading-none">
                          {step.num}
                        </span>
                        <div className="w-11 h-11 rounded-2xl bg-surface-container-low text-primary flex items-center justify-center shrink-0">
                          <Icon size={22} play={isLit} />
                        </div>
                      </div>

                      <h3 className="font-display text-3xl text-on-surface">
                        {step.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                        {step.desc}
                      </p>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Giant Expanding Terminal Point positioned further below the 4th card */}
          <div className="relative h-24 flex items-end justify-start lg:justify-center pl-5 lg:pl-0 mt-28 lg:mt-40">
            <div className="relative w-6 h-6">
              <div
                ref={expandDotRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 w-6 h-6 rounded-full bg-primary -z-10 will-change-transform"
                style={{ transform: "translate3d(-50%, -50%, 0) scale(1)" }}
              />
              <div
                aria-hidden="true"
                className={`relative w-6 h-6 rounded-full border-[4px] border-surface-container-lowest bg-primary transition-transform duration-500 ${
                  activeCount >= PROCESS_STEPS.length
                    ? "scale-125 shadow-[0_0_0_10px_rgba(166,51,12,0.22)]"
                    : "scale-95"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
