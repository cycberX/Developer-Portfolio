"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Check,
  Code2,
  Cpu,
  MessageSquare,
  Terminal,
} from "pulsoicon-react";
import { ACCOUNTS, type AccountItem } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";

interface SocialsSectionProps {
  onCopyUrl: (url: string) => void;
}

const ACCT_ICON: Record<AccountItem["icon"], typeof Terminal> = {
  github: Terminal,
  hf: Cpu,
  live: Code2,
  linkedin: Briefcase,
  x: MessageSquare,
  instagram: Camera,
};

export function SocialsSection({ onCopyUrl }: SocialsSectionProps) {
  const { subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const activeIdxRef = useRef(0);

  // Scroll-pinned one-by-one arc spotlight runs identically on BOTH mobile & desktop
  const updateSpotlight = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const totalScrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const raw = Math.min(1, Math.max(0, -rect.top / totalScrollable));

    const stage = raw * (ACCOUNTS.length - 1);
    const current = Math.min(ACCOUNTS.length - 1, Math.round(stage));
    const isMobile = window.innerWidth < 640;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const diff = idx - stage;
      const absDiff = Math.abs(diff);

      const x = diff * (isMobile ? 92 : 62);
      const y = absDiff * (isMobile ? 12 : 18);
      const scale = Math.max(0.76, 1 - absDiff * 0.14);
      const rotY = Math.max(-22, Math.min(22, -diff * (isMobile ? 10 : 12)));
      const opacity = Math.max(0, 1 - absDiff * (isMobile ? 0.8 : 0.62));

      card.style.transform = `perspective(1000px) translate3d(${x.toFixed(1)}%, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;
      card.style.opacity = opacity.toFixed(2);
      card.style.zIndex = String(Math.round(30 - absDiff * 10));
      card.style.pointerEvents = absDiff < 0.45 ? "auto" : "none";
    });

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, raw).toFixed(3)})`;
    }
    if (current !== activeIdxRef.current) {
      activeIdxRef.current = current;
      setActiveIdx(current);
    }
  }, []);

  useEffect(() => {
    const unsub = subscribe(() => updateSpotlight());
    window.addEventListener("scroll", updateSpotlight, { passive: true });
    window.addEventListener("resize", updateSpotlight, { passive: true });
    updateSpotlight();
    return () => {
      unsub();
      window.removeEventListener("scroll", updateSpotlight);
      window.removeEventListener("resize", updateSpotlight);
    };
  }, [subscribe, updateSpotlight]);

  const handleCopy = (account: AccountItem) => {
    onCopyUrl(account.url);
    setCopiedId(account.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <section
      id="socials"
      ref={sectionRef}
      className="bg-surface-container-low relative min-h-[300vh] lg:min-h-[340vh]"
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-center py-14 sm:py-section px-gutter-md lg:px-gutter-xl overflow-hidden">
        <div className="max-w-5xl mx-auto w-full flex flex-col items-center">
          <div className="text-center max-w-2xl mb-8 sm:mb-gutter-xl">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest block mb-2">
              Profiles &amp; Presence
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-on-surface">
              Social &amp; Developer Accounts.
            </h2>
            <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant mt-2">
              Scroll to cycle through each profile — pause to inspect, open, or
              copy the link.
            </p>
          </div>

          <div className="flex flex-col items-center w-full">
            <div className="relative w-full max-w-[330px] sm:max-w-[440px] h-[320px] sm:h-[340px] flex items-center justify-center">
              {ACCOUNTS.map((account, idx) => {
                const Icon = ACCT_ICON[account.icon];
                const isCopied = copiedId === account.id;
                const isActive = idx === activeIdx;

                return (
                  <article
                    key={account.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="absolute inset-0 will-change-transform bg-surface-container-lowest rounded-[2rem] p-6 sm:p-gutter-xl shadow-[0_24px_60px_-20px_rgba(28,27,24,0.14)] flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-surface-container-low text-primary flex items-center justify-center">
                        <Icon size={24} play={isActive} />
                      </div>
                      <span className="font-label text-[11px] sm:text-label-sm text-on-surface-variant uppercase">
                        {account.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl text-on-surface">
                        {account.name}
                      </h3>
                      <p className="font-label text-label-sm text-primary uppercase mt-1">
                        {account.handle}
                      </p>
                      <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant mt-2 sm:mt-3 leading-relaxed">
                        {account.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2">
                      <a
                        href={account.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-sheen btn-tactile inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label text-[11px] sm:text-label-sm uppercase transition-colors"
                      >
                        {account.cta}
                        <ArrowUpRight size={15} />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(account)}
                        className="btn-tactile inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label text-[11px] sm:text-label-sm uppercase transition-colors"
                      >
                        {isCopied && (
                          <Check size={14} play className="text-success" />
                        )}
                        <span>{isCopied ? "Copied" : "Copy URL"}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex items-center gap-3 sm:gap-4 mt-8 sm:mt-10 w-64 sm:w-72">
              <span className="font-label text-label-sm text-primary uppercase shrink-0">
                {ACCOUNTS[activeIdx]?.name}
              </span>
              <div className="flex-1 h-1 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full bg-primary origin-left will-change-transform"
                  style={{ transform: "scaleX(0.08)" }}
                />
              </div>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                0{activeIdx + 1}/0{ACCOUNTS.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
