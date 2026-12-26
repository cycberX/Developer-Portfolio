"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";

interface LenisContextValue {
  lenis: Lenis | null;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number }
  ) => void;
  subscribe: (
    cb: (state: { scroll: number; progress: number; velocity: number }) => void
  ) => () => void;
}

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  scrollTo: () => {},
  subscribe: () => () => {},
});

export function useLenis() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const listenersRef = useRef(
    new Set<
      (state: { scroll: number; progress: number; velocity: number }) => void
    >()
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    setLenis(instance);

    const onScroll = () => {
      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docH > 0 ? Math.min(1, Math.max(0, instance.scroll / docH)) : 0;
      const velocity = instance.velocity ?? 0;

      document.documentElement.style.setProperty(
        "--scroll-progress",
        progress.toFixed(4)
      );
      document.documentElement.style.setProperty(
        "--scroll-velocity",
        velocity.toFixed(3)
      );

      listenersRef.current.forEach((cb) =>
        cb({ scroll: instance.scroll, progress, velocity })
      );
    };

    instance.on("scroll", onScroll);

    let rafId = 0;
    const raf = (time: number) => {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      instance.off("scroll", onScroll);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; duration?: number }
    ) => {
      if (lenis) {
        lenis.scrollTo(target, {
          offset: options?.offset ?? 0,
          duration: options?.duration,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else if (typeof target === "string") {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis]
  );

  const subscribe = useCallback(
    (
      cb: (state: { scroll: number; progress: number; velocity: number }) => void
    ) => {
      listenersRef.current.add(cb);
      return () => {
        listenersRef.current.delete(cb);
      };
    },
    []
  );

  const value = useMemo(
    () => ({ lenis, scrollTo, subscribe }),
    [lenis, scrollTo, subscribe]
  );

  return (
    <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
  );
}
