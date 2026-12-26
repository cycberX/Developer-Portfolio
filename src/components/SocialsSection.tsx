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

  // Scroll-pinned one-by-one spotlight: each card glides in, displays details at center, then goes back
  const updateSpotlight = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.innerWidth < 1024) return;

    const rect = section.getBoundingClientRect();
    const totalScrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const raw = Math.min(1, Math.max(0, -rect.top / totalScrollable));

    const stage = raw * (ACCOUNTS.length - 1);
    const current = Math.min(ACCOUNTS.length - 1, Math.round(stage));

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const diff = idx - stage; // 0 = center spotlight, <0 = passed left, >0 = waiting right
      const absDiff = Math.abs(diff);

      const x = diff * 62; // % offset horizontally
      const y = absDiff * 18; // subtle arc drop as it enters/leaves
      const scale = Math.max(0.76, 1 - absDiff * 0.14);
      const rotY = Math.max(-22, Math.min(22, -diff * 12));
      const opacity = Math.max(0, 1 - absDiff * 0.62);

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
      className="bg-surface-container-low relative lg:min-h-[340vh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-section px-gutter-md lg:px-gutter-xl overflow-x-clip">
        <div className="max-w-5xl mx-auto w-full flex flex-col items-center">
          <div className="text-center max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest block mb-2">
              Profiles &amp; Presence
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-on-surface">
              Social &amp; Developer Accounts.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-2">
              Scroll to cycle through each profile — pause to inspect, open, or
              copy the link.
            </p>
          </div>

          {/* Desktop: Scroll-Pinned Center Arc Spotlight */}
          <div className="hidden lg:flex flex-col items-center w-full">
            <div className="relative w-full max-w-[440px] h-[340px] flex items-center justify-center">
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
                    className="absolute inset-0 will-change-transform bg-surface-container-lowest rounded-[2rem] p-gutter-xl shadow-[0_24px_60px_-20px_rgba(28,27,24,0.14)] flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-surface-container-low text-primary flex items-center justify-center">
                        <Icon size={26} play={isActive} />
                      </div>
                      <span className="font-label text-label-sm text-on-surface-variant uppercase">
                        {account.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-4xl text-on-surface">
                        {account.name}
                      </h3>
                      <p className="font-label text-label-sm text-primary uppercase mt-1">
                        {account.handle}
                      </p>
                      <p className="font-body text-body-md text-on-surface-variant mt-3 leading-relaxed">
                        {account.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2">
                      <a
                        href={account.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-sheen btn-tactile inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label text-label-sm uppercase transition-colors"
                      >
                        {account.cta}
                        <ArrowUpRight size={15} />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(account)}
                        className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label text-label-sm uppercase transition-colors"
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

            {/* Active Profile Progress */}
            <div className="flex items-center gap-4 mt-10 w-72">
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

          {/* Mobile: Horizontal Snap Track */}
          <div className="lg:hidden flex gap-gutter-md overflow-x-auto snap-x snap-mandatory no-scrollbar w-full pb-4">
            {ACCOUNTS.map((account) => {
              const Icon = ACCT_ICON[account.icon];
              const isCopied = copiedId === account.id;
              return (
                <article
                  key={account.id}
                  className="shrink-0 w-[82vw] sm:w-[340px] snap-start bg-surface-container-lowest rounded-3xl p-gutter-xl tonal-card flex flex-col justify-between gap-gutter-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-primary inline-flex">
                      <Icon size={28} />
                    </div>
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      {account.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-3xl text-on-surface">
                      {account.name}
                    </h3>
                    <p className="font-label text-label-sm text-primary uppercase mt-1">
                      {account.handle}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant mt-2">
                      {account.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <a
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase"
                    >
                      {account.cta}
                      <ArrowUpRight size={15} />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(account)}
                      className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-low text-on-surface font-label text-label-sm uppercase"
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
        </div>
      </div>
    </section>
  );
}
