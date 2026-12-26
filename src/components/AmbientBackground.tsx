"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "./LenisProvider";

export function AmbientBackground() {
  const { subscribe } = useLenis();
  const gridRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = (scroll: number, progress: number) => {
      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(0, ${(-scroll * 0.08).toFixed(1)}px, 0)`;
      }
      if (orb1Ref.current) {
        const y = progress * 140;
        const x = Math.sin(progress * Math.PI * 2) * 50;
        orb1Ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
      if (orb2Ref.current) {
        const y = -progress * 120;
        const x = Math.cos(progress * Math.PI * 2) * -45;
        orb2Ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
      if (ringRef.current) {
        const deg = progress * 120;
        const scale = 0.9 + Math.sin(progress * Math.PI) * 0.25;
        ringRef.current.style.transform = `translate3d(-50%, -50%, 0) rotate(${deg.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }
    };

    const unsub = subscribe(({ scroll, progress }) => update(scroll, progress));
    const onNative = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const p = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      update(window.scrollY, p);
    };
    window.addEventListener("scroll", onNative, { passive: true });
    onNative();

    return () => {
      unsub();
      window.removeEventListener("scroll", onNative);
    };
  }, [subscribe]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
    >
      {/* Clean minimal scroll-parallax dot grid */}
      <div
        ref={gridRef}
        className="absolute -inset-y-48 inset-x-0 opacity-[0.32] will-change-transform"
        style={{
          backgroundImage:
            "radial-gradient(rgba(140, 113, 105, 0.28) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Minimal scroll-rotating hairline ring with continuous slow spin */}
      <div
        ref={ringRef}
        className="absolute top-1/2 left-1/2 w-[56rem] h-[56rem] rounded-full border border-outline-variant/35 will-change-transform"
      >
        <div className="w-full h-full rounded-full border border-dashed border-primary/15 ambient-spin-slow" />
      </div>

      {/* Soft warm orbs drifting smoothly with scroll + continuous ambient breathing */}
      <div
        ref={orb1Ref}
        className="ambient-pulse-soft absolute -top-28 -left-24 w-[32rem] h-[32rem] rounded-full blur-[96px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(253,170,145,0.32) 0%, rgba(253,170,145,0) 72%)",
        }}
      />
      <div
        ref={orb2Ref}
        className="ambient-pulse-soft-delayed absolute bottom-[-12%] -right-24 w-[34rem] h-[34rem] rounded-full blur-[96px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(166,51,12,0.14) 0%, rgba(166,51,12,0) 72%)",
        }}
      />
    </div>
  );
}
