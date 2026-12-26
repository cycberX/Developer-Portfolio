"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedLineProps {
  viewBox: string;
  className?: string;
  paths: {
    d: string;
    stroke: string;
    strokeWidth: number;
    strokeDasharray?: string;
    strokeLinecap?: "round" | "butt" | "square";
    immediate?: boolean;
    delayMs?: number;
  }[];
}

export function AnimatedLine({
  viewBox,
  className = "",
  paths,
}: AnimatedLineProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;

    if (paths.some((p) => p.immediate)) {
      const id = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(id);
    }

    if (!("IntersectionObserver" in window)) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setDrawn(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [paths]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      fill="none"
      className={`overflow-visible pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {paths.map((p, idx) => {
        const isDashed = Boolean(p.strokeDasharray);
        return (
          <path
            key={idx}
            d={p.d}
            stroke={p.stroke}
            strokeWidth={p.strokeWidth}
            strokeLinecap={p.strokeLinecap ?? "round"}
            strokeDasharray={p.strokeDasharray}
            className={isDashed ? undefined : `line-draw-path ${drawn ? "is-drawn" : ""}`}
            style={
              isDashed
                ? {
                    opacity: drawn ? 1 : 0.2,
                    transition: "opacity 900ms ease",
                  }
                : { transitionDelay: p.delayMs ? `${p.delayMs}ms` : undefined }
            }
          />
        );
      })}
    </svg>
  );
}
