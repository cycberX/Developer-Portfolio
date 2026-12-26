"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Package,
  Stethoscope,
} from "pulsoicon-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { useLenis } from "./LenisProvider";

interface ProjectsReelProps {
  onOpenCase: (project: ProjectItem) => void;
}

const PROJ_TABS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI Systems" },
  { id: "web", label: "Full-Stack" },
] as const;

export function ProjectsReel({ onOpenCase }: ProjectsReelProps) {
  const { lenis, scrollTo, subscribe } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] =
    useState<(typeof PROJ_TABS)[number]["id"]>("all");
  const [activeName, setActiveName] = useState(PROJECTS[0].name);

  const visibleProjects = useMemo(
    () =>
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  const updatePinnedProjects = useCallback(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    if (window.innerWidth < 1024) {
      track.style.transform = "";
      return;
    }

    const rect = section.getBoundingClientRect();
    const totalScrollable = section.offsetHeight - window.innerHeight;
    const progress =
      totalScrollable > 0
        ? Math.min(1, Math.max(0, -rect.top / totalScrollable))
        : 0;
    const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const shiftX = progress * maxShift;

    track.style.transform = `translate3d(${(-shiftX).toFixed(1)}px, 0, 0)`;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, progress).toFixed(3)})`;
    }

    if (visibleProjects.length > 0) {
      const idx = Math.min(
        visibleProjects.length - 1,
        Math.floor(progress * visibleProjects.length)
      );
      setActiveName(visibleProjects[idx].name);
    }
  }, [visibleProjects]);

  useEffect(() => {
    const unsub = subscribe(() => updatePinnedProjects());
    const onNativeScroll = () => updatePinnedProjects();
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", updatePinnedProjects, { passive: true });
    updatePinnedProjects();

    return () => {
      unsub();
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", updatePinnedProjects);
    };
  }, [subscribe, updatePinnedProjects]);

  const stepProjects = (dir: number) => {
    if (window.innerWidth < 1024 && viewportRef.current) {
      viewportRef.current.scrollBy({ left: dir * 420, behavior: "smooth" });
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    const totalScrollable = section.offsetHeight - window.innerHeight;
    const stepY = Math.max(320, totalScrollable * 0.34);
    const currentY = lenis ? lenis.scroll : window.scrollY;
    const minY = section.offsetTop;
    const maxY = section.offsetTop + totalScrollable;
    const targetY = Math.min(maxY, Math.max(minY, currentY + dir * stepY));
    scrollTo(targetY);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="bg-surface-container-low relative lg:min-h-[260vh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-section px-gutter-md lg:px-gutter-xl overflow-x-clip">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <h2 className="font-display text-4xl lg:text-5xl text-on-surface">
                Engineered for Real Impact.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mt-2">
                Scroll down to glide through each build — vertical scroll
                resumes after the final project.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter projects"
                className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-surface-container-lowest"
              >
                {PROJ_TABS.map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`px-4 py-2 rounded-full font-label text-label-sm uppercase transition-colors btn-tactile ${
                        active
                          ? "bg-primary text-on-primary"
                          : "text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepProjects(-1)}
                  aria-label="Scroll projects left"
                  className="btn-tactile w-10 h-10 rounded-full bg-surface-container-lowest hover:bg-primary hover:text-on-primary text-on-surface flex items-center justify-center transition-colors"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => stepProjects(1)}
                  aria-label="Scroll projects right"
                  className="btn-tactile w-10 h-10 rounded-full bg-surface-container-lowest hover:bg-primary hover:text-on-primary text-on-surface flex items-center justify-center transition-colors"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Reel Progress Track */}
          <div className="flex items-center gap-4 mb-gutter-lg">
            <div className="flex-1 h-1 rounded-full bg-surface-container-high overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-primary origin-left transition-transform duration-100 ease-out"
                style={{ transform: "scaleX(0.08)" }}
              />
            </div>
            <span className="font-label text-label-sm text-primary uppercase tracking-wider shrink-0">
              {activeName}
            </span>
          </div>

          {/* Horizontal Track */}
          <div
            ref={viewportRef}
            className="overflow-x-auto lg:overflow-hidden snap-x snap-mandatory lg:snap-none no-scrollbar pb-4"
          >
            <div
              ref={trackRef}
              className="flex gap-gutter-lg will-change-transform"
            >
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="shrink-0 w-[88vw] sm:w-[76vw] lg:w-[760px] snap-start bg-surface-container-lowest rounded-3xl p-gutter-lg lg:p-gutter-xl tonal-card grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center"
                >
                  {project.image ? (
                    <div className="md:col-span-6 rounded-2xl overflow-hidden bg-surface-container aspect-[4/3]">
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="md:col-span-6 rounded-2xl bg-surface-container-low p-gutter-xl aspect-[4/3] flex flex-col justify-between group">
                      <div className="text-primary inline-flex">
                        {project.iconType === "medical" ? (
                          <Stethoscope size={36} />
                        ) : (
                          <Package size={36} />
                        )}
                      </div>
                      <div>
                        <span className="font-display text-5xl text-on-surface block tabular-nums">
                          {project.metricValue}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant uppercase">
                          {project.metricLabel}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="md:col-span-6 flex flex-col gap-gutter-md">
                    <span className="font-label text-label-sm text-primary uppercase">
                      {project.eyebrow}
                    </span>
                    <h3 className="font-display text-3xl text-on-surface">
                      {project.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-surface-container-low font-label text-label-sm text-on-surface"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenCase(project)}
                        className="cta-sheen btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label text-label-sm uppercase transition-colors"
                      >
                        Inspect Architecture
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
