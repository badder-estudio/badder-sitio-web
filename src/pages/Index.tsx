import { useState, useRef } from "react";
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

const Index = () => {
  const [activeSection, setActiveSection] = useState("INDEX");
  const refs: Record<string, React.RefObject<HTMLDivElement>> = {
    hero: useRef<HTMLDivElement>(null!),
    about: useRef<HTMLDivElement>(null!),
    video: useRef<HTMLDivElement>(null!),
    photo: useRef<HTMLDivElement>(null!),
    collections: useRef<HTMLDivElement>(null!),
    credits: useRef<HTMLDivElement>(null!),
  };

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    const key = sectionMap[section];
    refs[key]?.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="noise-overlay bg-background min-h-screen">
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
      <div ref={refs.hero}><HeroSection /></div>
      <div ref={refs.about}><AboutSection /></div>
      <div ref={refs.video}><VideoSection /></div>
      <div ref={refs.photo}><PhotoSection /></div>
      <div ref={refs.collections}><CollectionsSection /></div>
      <div ref={refs.credits}><CreditsSection /></div>
    </div>
  );
};

export default Index;
