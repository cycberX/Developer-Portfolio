"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "pulsoicon-react";
import { NAV_LINKS } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";

export function Header() {
  const { scrollTo, subscribe } = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const update = (scrollY: number) => {
      setScrolled(scrollY > 48);

      let current = "";
      for (const sec of NAV_LINKS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42 && rect.bottom >= 120) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    const unsub = subscribe(({ scroll }) => update(scroll));
    const onNativeScroll = () => update(window.scrollY);

    window.addEventListener("scroll", onNativeScroll, { passive: true });
    onNativeScroll();

    return () => {
      unsub();
      window.removeEventListener("scroll", onNativeScroll);
    };
  }, [subscribe]);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    if (targetId === "top") {
      scrollTo(0);
    } else {
      scrollTo(`#${targetId}`, { offset: -80 });
    }
  };

  return (
    <header className="sticky top-3 z-40 px-gutter-md lg:px-gutter-xl transition-all duration-500">
      <div
        className={`mx-auto bg-white/50 backdrop-blur-md rounded-full px-gutter-md lg:px-gutter-lg flex items-center justify-between gap-gutter-md transition-all duration-500 ease-out ${
          scrolled
            ? "max-w-4xl py-2 shadow-[0_18px_44px_-12px_rgba(28,27,24,0.14)]"
            : "max-w-7xl py-3 shadow-[0_12px_36px_-12px_rgba(28,27,24,0.08)]"
        }`}
      >
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, "top")}
            aria-label="Back to top"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary font-display text-xl italic leading-none transition-transform duration-300 hover:scale-105 btn-tactile"
          >
            sb.
          </a>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleAnchor(e, link.id)}
                className={`px-3 py-1.5 rounded-full font-label text-label-md hover:text-primary uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-surface-container-low text-primary"
                    : "text-on-surface-variant"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-sheen btn-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label text-label-sm uppercase"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
