import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMouse({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden plastic-wrap">
      {/* Corner metadata */}
      <div className="absolute top-4 left-[50px] font-mono-tight text-muted-foreground" style={{ top: '1rem' }}>2024 | LA PLATA, BUENOS AIRES, ARG</div>
      <div className="absolute top-4 right-[50px] font-mono-tight text-muted-foreground" style={{ top: '1rem' }}>FLOOR/001</div>

      {/* Tilted wireframe + text */}
      <div
        className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[500px] md:h-[500px]"
        style={{
          transform: `translate(${mouse.x * 8}px, ${mouse.y * 8}px)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        {/* Rotated frame only */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 border border-foreground/30"
          style={{
            transform: `rotate(-10deg) translate(${mouse.x * -4}px, ${mouse.y * -4}px)`,
            transition: "transform 0.2s ease-out",
          }}
        />

        {/* Horizontal text (not rotated) */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute inset-0 flex items-center justify-center font-serif text-lg tracking-wider text-foreground select-none"
          style={{
            fontSize: 'clamp(3.5rem, 8vw, 6rem)',
            transform: `translate(${mouse.x * 12}px, ${mouse.y * 12}px)`,
            transition: "transform 0.12s ease-out",
          }}
        >
          Badder
        </motion.h1>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono-tight text-muted-foreground">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-6 bg-muted-foreground"
        />
      </motion.div>
    </section>
  );
}
