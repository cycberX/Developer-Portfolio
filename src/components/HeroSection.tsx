"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Check, Copy } from "pulsoicon-react";
import { CONTACT_EMAIL } from "@/data/portfolio";
import { AnimatedLine } from "./AnimatedLine";
import { useLenis } from "./LenisProvider";

interface HeroSectionProps {
  onCopyEmail: (text: string) => void;
}

export function HeroSection({ onCopyEmail }: HeroSectionProps) {
  const { scrollTo, subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const ringOuterRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const fluidRef = useRef<HTMLDivElement>(null);
  const fluidTargetRef = useRef({ x: 0, y: 0, active: false });
  const fluidCurrentRef = useRef({ x: 0, y: 0, scale: 0.9 });
  const [copied, setCopied] = useState(false);

  // Scroll-driven editorial choreography (split lines + expanding rings)
  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const viewH = window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, viewH * 0.9)));

      if (line1Ref.current) {
        line1Ref.current.style.transform = `translate3d(${(-p * 95).toFixed(1)}px, ${(p * 24).toFixed(1)}px, 0)`;
        line1Ref.current.style.opacity = (1 - p * 0.72).toFixed(2);
      }
      if (line2Ref.current) {
        line2Ref.current.style.transform = `translate3d(0, ${(p * 18).toFixed(1)}px, 0) scale(${(1 + p * 0.06).toFixed(3)})`;
        line2Ref.current.style.opacity = (1 - p * 0.65).toFixed(2);
      }
      if (line3Ref.current) {
        line3Ref.current.style.transform = `translate3d(${(p * 95).toFixed(1)}px, ${(p * 24).toFixed(1)}px, 0)`;
        line3Ref.current.style.opacity = (1 - p * 0.72).toFixed(2);
      }
      if (subRef.current) {
        subRef.current.style.transform = `translate3d(0, ${(p * 42).toFixed(1)}px, 0)`;
        subRef.current.style.opacity = (1 - p * 0.95).toFixed(2);
      }
      if (ringOuterRef.current) {
        ringOuterRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${(1 + p * 0.45).toFixed(3)}) rotate(${(p * 60).toFixed(1)}deg)`;
        ringOuterRef.current.style.opacity = (0.5 - p * 0.35).toFixed(2);
      }
      if (ringInnerRef.current) {
        ringInnerRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${(1 + p * 0.25).toFixed(3)}) rotate(${(-p * 45).toFixed(1)}deg)`;
        ringInnerRef.current.style.opacity = (0.65 - p * 0.45).toFixed(2);
      }
    };

    const unsub = subscribe(() => update());
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      unsub();
      window.removeEventListener("scroll", update);
    };
  }, [subscribe]);

  // Smooth liquid/fluid physics hover blob following the pointer inside the hero
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    fluidTargetRef.current.x = rect.width / 2;
    fluidTargetRef.current.y = rect.height / 2;
    fluidCurrentRef.current.x = rect.width / 2;
    fluidCurrentRef.current.y = rect.height / 2;

    let rafId = 0;
    const tick = () => {
      const target = fluidTargetRef.current;
      const cur = fluidCurrentRef.current;
      // Springy fluid lerp
      cur.x += (target.x - cur.x) * 0.085;
      cur.y += (target.y - cur.y) * 0.085;
      const targetScale = target.active ? 1.18 : 0.92;
      cur.scale += (targetScale - cur.scale) * 0.07;

      const vx = (target.x - cur.x) * 0.16;
      const vy = (target.y - cur.y) * 0.16;
      const stretchX = cur.scale + Math.min(0.28, Math.abs(vx) * 0.015);
      const stretchY = cur.scale - Math.min(0.14, Math.abs(vx) * 0.008) + Math.min(0.2, Math.abs(vy) * 0.012);

      if (fluidRef.current) {
        fluidRef.current.style.transform = `translate3d(${(cur.x - 190).toFixed(1)}px, ${(cur.y - 190).toFixed(1)}px, 0) scale(${stretchX.toFixed(3)}, ${stretchY.toFixed(3)})`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    fluidTargetRef.current.x = e.clientX - rect.left;
    fluidTargetRef.current.y = e.clientY - rect.top;
    fluidTargetRef.current.active = true;
  };

  const handlePointerLeave = () => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) {
      fluidTargetRef.current.x = rect.width / 2;
      fluidTargetRef.current.y = rect.height / 2;
    }
    fluidTargetRef.current.active = false;
  };

  const handleCopy = () => {
    onCopyEmail(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative px-gutter-md lg:px-gutter-xl pt-16 pb-20 lg:pt-24 lg:pb-28 min-h-[88vh] flex flex-col justify-center overflow-hidden"
    >
      {/* Interactive liquid fluid physics hover blob (warm terracotta/peach, zero blue) */}
      <div
        ref={fluidRef}
        aria-hidden="true"
        className="hero-fluid-blob pointer-events-none absolute top-0 left-0 w-[380px] h-[380px] will-change-transform"
      />

      {/* Expanding geometric scroll rings behind the headline */}
      <div
        aria-hidden="true"
        ref={ringOuterRef}
        className="pointer-events-none absolute top-1/2 left-1/2 w-[34rem] h-[34rem] sm:w-[46rem] sm:h-[46rem] rounded-full border border-outline-variant/50 will-change-transform"
        style={{ transform: "translate3d(-50%, -50%, 0)" }}
      />
      <div
        aria-hidden="true"
        ref={ringInnerRef}
        className="pointer-events-none absolute top-1/2 left-1/2 w-[20rem] h-[20rem] sm:w-[30rem] sm:h-[30rem] rounded-full border border-dashed border-primary/25 will-change-transform"
        style={{ transform: "translate3d(-50%, -50%, 0)" }}
      />

      {/* Clean Centered Monumental Headline (no extra badges) */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-gutter-lg">
        <h1 className="font-display text-6xl sm:text-7xl lg:text-[6.6rem] text-on-surface leading-[0.94] tracking-tight flex flex-col items-center">
          <span
            ref={line1Ref}
            className="block will-change-transform animate-hero-fade-up"
          >
            Architecting
          </span>
          <span
            ref={line2Ref}
            className="block italic text-primary relative will-change-transform opacity-0 animate-hero-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            intelligent
            <AnimatedLine
              viewBox="0 0 280 14"
              className="absolute -bottom-2 left-0 w-full h-3.5"
              paths={[
                {
                  d: "M3 10C72 2 188 2 277 9",
                  stroke: "#A6330C",
                  strokeWidth: 3,
                  immediate: true,
                  delayMs: 300,
                },
              ]}
            />
          </span>
          <span
            ref={line3Ref}
            className="block will-change-transform opacity-0 animate-hero-fade-up"
            style={{ animationDelay: "220ms" }}
          >
            systems &amp; tactile web.
          </span>
        </h1>

        <div
          ref={subRef}
          className="flex flex-col items-center gap-gutter-lg will-change-transform opacity-0 animate-hero-fade-up"
          style={{ animationDelay: "320ms" }}
        >
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl leading-relaxed text-pretty">
            Sanskar Bandgar — Independent Full-Stack &amp; AI Developer crafting
            production Next.js platforms, autonomous RAG agents, and
            high-velocity client software.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-1">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#projects", { offset: -40 });
              }}
              className="cta-sheen btn-tactile inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label text-label-md uppercase shadow-[0_14px_34px_-12px_rgba(166,51,12,0.45)]"
            >
              Explore Selected Work
              <ArrowDownRight size={17} />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="btn-tactile inline-flex items-center gap-2 px-7 py-4 rounded-full bg-surface-container-lowest/90 hover:bg-surface-container text-on-surface font-label text-label-md uppercase shadow-sm backdrop-blur-sm"
            >
              {copied ? (
                <Check size={17} play className="text-success" />
              ) : (
                <Copy size={17} />
              )}
              <span>{copied ? "Email Copied" : "Copy Email"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal animated scroll cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70"
      >
        <span className="font-label text-[11px] uppercase tracking-[0.2em] text-on-surface-variant">
          Scroll
        </span>
        <div className="w-[1px] h-9 bg-outline-variant overflow-hidden rounded-full">
          <div className="w-full h-1/2 bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
}
