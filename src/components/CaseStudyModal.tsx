"use client";

import { useEffect } from "react";
import { X } from "pulsoicon-react";
import type { ProjectItem } from "@/data/portfolio";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-on-surface/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest rounded-3xl max-w-xl w-full p-gutter-xl shadow-2xl flex flex-col gap-gutter-md animate-modal-in">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-label-sm text-primary uppercase">
              {project.caseStudy.eyebrow}
            </span>
            <h3
              id="case-modal-title"
              className="font-display text-3xl text-on-surface mt-1"
            >
              {project.caseStudy.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface btn-tactile"
          >
            <X size={18} />
          </button>
        </div>

        <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
          {project.caseStudy.desc}
        </p>

        <div className="grid grid-cols-2 gap-3">
          {project.caseStudy.metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-surface-container-low rounded-2xl p-4"
            >
              <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                {metric.label}
              </span>
              <span className="font-display text-2xl text-on-surface tabular-nums">
                {metric.val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
