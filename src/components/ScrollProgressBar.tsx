"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "./LenisProvider";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const { subscribe } = useLenis();

  useEffect(() => {
    const update = (progress: number) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    const unsub = subscribe(({ progress }) => update(progress));

    const onNativeScroll = () => {
      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      update(ratio);
    };

    window.addEventListener("scroll", onNativeScroll, { passive: true });
    onNativeScroll();

    return () => {
      unsub();
      window.removeEventListener("scroll", onNativeScroll);
    };
  }, [subscribe]);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-1 z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full bg-primary origin-left will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
