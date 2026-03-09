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
      <div className="absolute top-20 left-12 font-mono-tight text-muted-foreground">2024 | LA PLATA, BUENOS AIRES, ARG</div>
      <div className="absolute top-20 right-12 font-mono-tight text-muted-foreground">FLOOR/001</div>
      <div className="absolute bottom-6 left-6 font-mono-tight text-muted-foreground">BADDER EXPERIENCE</div>
      <div className="absolute bottom-6 right-6 font-mono-tight text-muted-foreground">00:AM | CLOSE</div>

      {/* Tilted wireframe + text */}
      <motion.div
        className="relative"
        style={{
          transform: `translate(${mouse.x * 8}px, ${mouse.y * 8}px)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        {/* Tilted frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="border border-foreground/30 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[500px] md:h-[500px] flex items-center justify-center"
          style={{
            transform: `rotate(-3deg) translate(${mouse.x * -4}px, ${mouse.y * -4}px)`,
            transition: "transform 0.2s ease-out",
          }}
        />

        {/* Centered text */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute inset-0 flex items-center justify-center font-serif text-6xl sm:text-7xl md:text-8xl tracking-wide text-foreground select-none"
          style={{
            transform: `translate(${mouse.x * 12}px, ${mouse.y * 12}px)`,
            transition: "transform 0.12s ease-out",
          }}
        >
          Badder
        </motion.h1>
      </motion.div>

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
