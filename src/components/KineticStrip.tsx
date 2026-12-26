"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "./LenisProvider";

export function KineticStrip() {
  const { subscribe } = useLenis();
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = (scrollY: number, velocity = 0) => {
      const skew = Math.max(-5, Math.min(5, velocity * 0.22));
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${(-scrollY * 0.22).toFixed(1)}px, 0, 0) skewX(${(-skew).toFixed(2)}deg)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${(scrollY * 0.18).toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      }
    };

    const unsub = subscribe(({ scroll, velocity }) => update(scroll, velocity));
    const onNativeScroll = () => update(window.scrollY, 0);
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    update(window.scrollY, 0);

    return () => {
      unsub();
      window.removeEventListener("scroll", onNativeScroll);
    };
  }, [subscribe]);

  return (
    <section
      aria-label="Engineering disciplines stream"
      className="py-8 overflow-hidden bg-surface-container-low"
    >
      <div className="flex flex-col gap-3">
        <div
          ref={row1Ref}
          className="will-change-transform flex items-center gap-8 whitespace-nowrap font-display text-3xl lg:text-4xl text-on-surface/80"
        >
          <span>Full-Stack Architecture</span>
          <span className="text-primary italic">·</span>
          <span>Autonomous AI Agents</span>
          <span className="text-primary italic">·</span>
          <span>Next.js &amp; TypeScript</span>
          <span className="text-primary italic">·</span>
          <span>Lenis Kinetic Motion</span>
          <span className="text-primary italic">·</span>
          <span>Vector RAG Pipelines</span>
          <span className="text-primary italic">·</span>
          <span>Full-Stack Architecture</span>
          <span className="text-primary italic">·</span>
          <span>Autonomous AI Agents</span>
        </div>

        <div
          ref={row2Ref}
          className="will-change-transform flex items-center gap-8 whitespace-nowrap font-display text-2xl lg:text-3xl italic text-primary/80 -ml-32"
        >
          <span>NeuroDesk AI</span>
          <span>—</span>
          <span>CyberX Info Consultants</span>
          <span>—</span>
          <span>Smile N Care</span>
          <span>—</span>
          <span>Aryan Dental Clinic</span>
          <span>—</span>
          <span>SPPU B.E. IT</span>
          <span>—</span>
          <span>NeuroDesk AI</span>
          <span>—</span>
          <span>CyberX Info Consultants</span>
        </div>
      </div>
    </section>
  );
}
