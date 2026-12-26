"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "pulsoicon-react";
import { FAQS } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { useLenis } from "./LenisProvider";

export function FaqSection() {
  const { subscribe } = useLenis();
  const quoteRef = useRef<HTMLDivElement>(null);
  const [openIdx, setOpenIdx] = useState<number>(0);

  // Subtle counter-parallax float on the client quote card (unique to FAQ)
  useEffect(() => {
    const update = () => {
      const el = quoteRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight * 0.5) * -0.04;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };
    const unsub = subscribe(() => update());
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      unsub();
      window.removeEventListener("scroll", update);
    };
  }, [subscribe]);

  return (
    <Reveal
      id="faq"
      className="py-section px-gutter-md lg:px-gutter-xl max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Client Impact Quote with Scroll Counter-Parallax */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <h2 className="font-display text-4xl text-on-surface">
            Built with Clarity &amp; Speed.
          </h2>
          <div
            ref={quoteRef}
            className="will-change-transform bg-surface-container-low rounded-3xl p-gutter-xl tonal-card mt-2"
          >
            <p className="font-display text-2xl italic text-on-surface leading-snug">
              &ldquo;Sanskar translated our clinical services into a fast,
              modern patient platform that immediately elevated trust and online
              bookings.&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm">
                SC
              </div>
              <div>
                <p className="font-title font-semibold text-body-md text-on-surface">
                  Smile N Care Team
                </p>
                <p className="font-label text-label-sm text-on-surface-variant uppercase">
                  Healthcare Client
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Borderless FAQ Accordion with animated active left accent bar */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {FAQS.map((faq, idx) => {
            const expanded = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="relative overflow-hidden bg-surface-container-low rounded-2xl p-gutter-lg tonal-card"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-primary origin-top transition-transform duration-300 ease-out"
                  style={{ transform: expanded ? "scaleY(1)" : "scaleY(0)" }}
                />

                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenIdx(expanded ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left pl-1"
                >
                  <span className="font-title font-semibold text-title-md text-on-surface">
                    {faq.question}
                  </span>
                  <span
                    className={`text-primary shrink-0 transition-transform duration-300 ${
                      expanded ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    <ChevronDown size={20} />
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out pl-1 ${
                    expanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 font-body text-body-md text-on-surface-variant">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}
