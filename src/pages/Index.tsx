import { useEffect, useMemo, useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import VideoSection from "@/components/VideoSection";
import PhotoSection from "@/components/PhotoSection";
import CollectionsSection from "@/components/CollectionsSection";
import CreditsSection from "@/components/CreditsSection";

const sectionMap: Record<string, string> = {
  INDEX: "hero",
  ABOUT: "about",
  VIDEO: "video",
  PHOTO: "photo",
  COLLECTIONS: "collections",
  CREDITS: "credits",
};

const reverseSectionMap = Object.fromEntries(
  Object.entries(sectionMap).map(([navItem, sectionId]) => [sectionId, navItem]),
) as Record<string, string>;

const observerThresholds = Array.from({ length: 11 }, (_, index) => index / 10);

const Index = () => {
  const [activeSection, setActiveSection] = useState("INDEX");
  const refs = useMemo(
    () => ({
      hero: useRef<HTMLElement>(null),
      about: useRef<HTMLElement>(null),
      video: useRef<HTMLElement>(null),
      photo: useRef<HTMLElement>(null),
      collections: useRef<HTMLElement>(null),
      credits: useRef<HTMLElement>(null),
    }),
    [],
  );

  useEffect(() => {
    const visibleSections = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = entry.target.id;

          if (entry.isIntersecting) {
            visibleSections.set(sectionId, entry.intersectionRatio);
          } else {
            visibleSections.delete(sectionId);
          }
        });

        const mostVisibleSection = [...visibleSections.entries()]
          .sort((a, b) => b[1] - a[1])[0]?.[0];

        if (mostVisibleSection && reverseSectionMap[mostVisibleSection]) {
          setActiveSection(reverseSectionMap[mostVisibleSection]);
        }
      },
      {
        threshold: observerThresholds,
        rootMargin: "-20% 0px -35% 0px",
      },
    );

    Object.values(refs).forEach((sectionRef) => {
      if (sectionRef.current) observer.observe(sectionRef.current);
    });

    return () => observer.disconnect();
  }, [refs]);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    const key = sectionMap[section];
    refs[key]?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="noise-overlay bg-background min-h-screen">
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
      <section id="hero" ref={refs.hero}><HeroSection /></section>
      <section id="about" ref={refs.about}><AboutSection /></section>
      <section id="video" ref={refs.video}><VideoSection /></section>
      <section id="photo" ref={refs.photo}><PhotoSection /></section>
      <section id="collections" ref={refs.collections}><CollectionsSection /></section>
      <section id="credits" ref={refs.credits}><CreditsSection /></section>

      {/* Footer */}
      <div className="mt-32 border-t border-border pt-8 mx-6 md:mx-16 max-w-6xl lg:mx-auto flex flex-col md:flex-row justify-between gap-4 pb-12">
        <span className="font-serif text-lg text-foreground">Badder</span>
        <span className="font-mono-tight text-muted-foreground">© 2024 BADDER EXPERIENCE. ALL RIGHTS RESERVED.</span>
        <span className="font-mono-tight text-muted-foreground">LA PLATA, ARG</span>
      </div>
    </div>
  );
};

export default Index;
