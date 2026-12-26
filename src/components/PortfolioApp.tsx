"use client";

import { useCallback, useRef, useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { KineticStrip } from "./KineticStrip";
import { AboutSection } from "./AboutSection";
import { SkillsPhysicsArena } from "./SkillsPhysicsArena";
import { ProjectsReel } from "./ProjectsReel";
import { ProcessSection } from "./ProcessSection";
import { ServicesSection } from "./ServicesSection";
import { ExperienceSection } from "./ExperienceSection";
import { SocialsSection } from "./SocialsSection";
import { FaqSection } from "./FaqSection";
import { ContactCta } from "./ContactCta";
import { Footer } from "./Footer";
import { CaseStudyModal } from "./CaseStudyModal";
import { Toast } from "./Toast";

export function PortfolioApp() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const handleCopy = useCallback(
    (value: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).catch(() => {});
      }
      showToast(`Copied: ${value}`);
    },
    [showToast]
  );

  return (
    <div className="relative overflow-x-clip">
      <AmbientBackground />
      <ScrollProgressBar />
      <Header />

      <main id="top" className="min-h-screen overflow-x-clip">
        <HeroSection onCopyEmail={handleCopy} />
        <KineticStrip />
        <AboutSection />
        <SkillsPhysicsArena />
        <ProjectsReel onOpenCase={setActiveProject} />
        <ProcessSection />
        <ServicesSection />
        <ExperienceSection />
        <SocialsSection onCopyUrl={handleCopy} />
        <FaqSection />
        <ContactCta onCopyEmail={handleCopy} />
      </main>

      <Footer onCopyEmail={handleCopy} />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <Toast message={toastMsg} />
    </div>
  );
}
