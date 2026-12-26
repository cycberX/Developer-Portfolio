"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "pulsoicon-react";
import { CONTACT_EMAIL } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";

interface ContactCtaProps {
  onCopyEmail: (text: string) => void;
}

export function ContactCta({ onCopyEmail }: ContactCtaProps) {
  const { subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // Scroll-linked scale expansion (bigger & bolder entrance)
  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      const banner = bannerRef.current;
      if (!section || !banner) return;
      const rect = section.getBoundingClientRect();
      const viewH = window.innerHeight;
      const p = Math.min(1, Math.max(0, (viewH - rect.top) / (viewH * 0.72)));
      const scale = 0.9 + p * 0.1;
      const y = (1 - p) * 38;
      banner.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    };

    const unsub = subscribe(() => update());
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      unsub();
      window.removeEventListener("scroll", update);
    };
  }, [subscribe]);

  const handleMagnetic = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    e.currentTarget.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.03)`;
  };

  const resetMagnetic = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  const handleCopy = () => {
    onCopyEmail(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 lg:py-28 px-gutter-md lg:px-gutter-xl max-w-7xl mx-auto"
    >
      <div
        ref={bannerRef}
        className="cta-sheen relative overflow-hidden will-change-transform bg-primary text-on-primary rounded-[2.5rem] p-10 sm:p-14 lg:p-20 xl:p-24 flex flex-col items-center text-center gap-gutter-xl shadow-[0_32px_80px_-20px_rgba(166,51,12,0.45)]"
      >
        {/* Continuous breathing ambient rings */}
        <div
          aria-hidden="true"
          className="cta-aura pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full border-2 border-on-primary/20"
        />
        <div
          aria-hidden="true"
          className="cta-aura pointer-events-none absolute -bottom-28 -right-24 w-[28rem] h-[28rem] rounded-full border border-dashed border-on-primary/25"
          style={{ animationDelay: "1.5s" }}
        />

        <div className="relative z-10 max-w-4xl flex flex-col items-center gap-gutter-md">
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.98] tracking-tight text-balance">
            Have an ambitious build in mind?{" "}
            <span className="italic text-secondary-container">
              Let&apos;s ship it.
            </span>
          </h2>
          <p className="font-body text-body-lg sm:text-xl text-on-primary/90 max-w-2xl leading-relaxed">
            Available for full-stack product engineering, autonomous AI agent
            integration, and high-craft kinetic web experiences.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            onMouseMove={handleMagnetic}
            onMouseLeave={resetMagnetic}
            className="btn-tactile inline-flex items-center justify-center gap-2.5 px-9 py-5 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container-low font-label text-label-lg uppercase shadow-xl transition-[transform,background-color,color] duration-150"
          >
            {copied ? (
              <Check size={19} play className="text-success" />
            ) : (
              <Copy size={19} />
            )}
            <span>{CONTACT_EMAIL}</span>
          </button>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            onMouseMove={handleMagnetic}
            onMouseLeave={resetMagnetic}
            className="btn-tactile inline-flex items-center justify-center gap-2.5 px-9 py-5 rounded-full bg-primary-container hover:bg-on-primary hover:text-primary text-on-primary font-label text-label-lg uppercase shadow-xl transition-[transform,background-color,color] duration-150"
          >
            Open Mail App
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
