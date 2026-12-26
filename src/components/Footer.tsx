"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "pulsoicon-react";
import { CONTACT_EMAIL } from "@/data/portfolio";
import { AnimatedLine } from "./AnimatedLine";
import { useLenis } from "./LenisProvider";

interface FooterProps {
  onCopyEmail: (text: string) => void;
}

export function Footer({ onCopyEmail }: FooterProps) {
  const { scrollTo, subscribe } = useLenis();
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    const updateParallax = () => {
      if (!wordmarkRef.current || !footerRef.current) return;
      const rect = footerRef.current.getBoundingClientRect();
      const enterProgress = Math.min(
        1,
        Math.max(0, (window.innerHeight - rect.top) / (rect.height + 120))
      );
      const y = (1 - enterProgress) * 32;
      const scale = 0.94 + enterProgress * 0.06;
      wordmarkRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    };

    const unsub = subscribe(() => updateParallax());
    window.addEventListener("scroll", updateParallax, { passive: true });
    updateParallax();

    return () => {
      observer.disconnect();
      unsub();
      window.removeEventListener("scroll", updateParallax);
    };
  }, [subscribe]);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    if (id === "top") {
      scrollTo(0);
    } else {
      scrollTo(`#${id}`, { offset: -80 });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="bg-inverse-surface text-inverse-on-surface rounded-t-[2.5rem] mt-10 px-gutter-md lg:px-gutter-xl pt-16 pb-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-10 transition-all duration-700 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary-container block mb-3">
              Independent Engineering Studio
            </span>
            <span
              ref={wordmarkRef}
              className="will-change-transform origin-left font-display text-5xl sm:text-6xl lg:text-7xl italic text-inverse-on-surface leading-none block"
            >
              Sanskar Bandgar<span className="text-secondary-container">.</span>
            </span>
            <p className="font-body text-body-md text-inverse-on-surface/80 mt-4 max-w-md">
              Borderless, kinetic software and AI systems engineered from
              Satara, India for global product teams.
            </p>
          </div>

          <a
            href="#top"
            onClick={(e) => handleAnchor(e, "top")}
            className="cta-sheen btn-tactile inline-flex items-center gap-2 self-start md:self-auto px-6 py-3.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label text-label-sm uppercase transition-colors shrink-0"
          >
            Back to Top
            <ArrowUp size={16} />
          </a>
        </div>

        <AnimatedLine
          viewBox="0 0 1200 12"
          className="w-full h-4 mb-10"
          paths={[
            { d: "M0 6 L1200 6", stroke: "#58413B", strokeWidth: 1.5 },
            {
              d: "M0 6 L420 6",
              stroke: "#C84B24",
              strokeWidth: 2.5,
              delayMs: 160,
            },
          ]}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-xl pb-10">
          {[
            {
              delay: "delay-100",
              content: (
                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-sm uppercase tracking-wider text-inverse-on-surface/60">
                    Navigation
                  </span>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 font-body text-body-md">
                    {[
                      { id: "about", label: "About" },
                      { id: "skills", label: "Stack" },
                      { id: "projects", label: "Work" },
                      { id: "process", label: "Process" },
                      { id: "experience", label: "Experience" },
                    ].map((link) => (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => handleAnchor(e, link.id)}
                        className="hover:text-secondary-container transition-colors"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              delay: "delay-200",
              content: (
                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-sm uppercase tracking-wider text-inverse-on-surface/60">
                    Code &amp; Models
                  </span>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 font-body text-body-md">
                    <a
                      href="https://github.com/mrsanskar19"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-secondary-container transition-colors"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href="https://huggingface.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-secondary-container transition-colors"
                    >
                      Hugging Face ↗
                    </a>
                    <a
                      href="https://mrsanskar.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-secondary-container transition-colors"
                    >
                      Live Site ↗
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-secondary-container transition-colors"
                    >
                      LinkedIn ↗
                    </a>
                  </div>
                </div>
              ),
            },
            {
              delay: "delay-300",
              content: (
                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-sm uppercase tracking-wider text-inverse-on-surface/60">
                    Direct Contact
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopyEmail(CONTACT_EMAIL)}
                    className="text-left font-body text-body-md text-inverse-on-surface hover:text-secondary-container transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </button>
                  <span className="font-label text-label-sm text-inverse-on-surface/70 uppercase">
                    Satara, Maharashtra · Open for AI &amp; Full-Stack
                  </span>
                </div>
              ),
            },
          ].map((col, idx) => (
            <div
              key={idx}
              className={`transition-all duration-700 ease-out ${col.delay} ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {col.content}
            </div>
          ))}
        </div>

        <div
          className={`pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-label text-label-sm text-inverse-on-surface/60 uppercase transition-opacity duration-700 delay-300 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <span>© 2026 Sanskar Bandgar</span>
          <span>Lenis Smooth Scroll + PulsoIcon Motion</span>
        </div>
      </div>
    </footer>
  );
}
