import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import hambre from "@/assets/hambre.png";
import creature from "@/assets/badder_creature.jpg";
import recurso from "@/assets/recurso_2.png";
import badderLogo from "@/assets/badder_logo_1.png";

const photos = [
  { id: 1, src: hambre, title: "HAMBRE", size: "tall", meta: "35mm / F2.8 / ISO 800" },
  { id: 2, src: creature, title: "CREATURE N°2", size: "wide", meta: "DIGITAL / 2024" },
  { id: 3, src: recurso, title: "RECURSO", size: "normal", meta: "VECTOR / SERIES 01" },
  { id: 4, src: badderLogo, title: "ORIGIN", size: "normal", meta: "IDENTITY / 2024" },
];

export default function PhotoSection() {
  const [lightbox, setLightbox] = useState<typeof photos[0] | null>(null);

  return (
    <section className="min-h-screen py-32 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-7xl text-foreground mb-16"
        >
          Photo Archive
        </motion.h2>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-2">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative mb-2 break-inside-avoid group cursor-pointer crt-scanlines"
              onClick={() => setLightbox(photo)}
            >
              <div className="relative overflow-hidden border border-border">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full object-cover group-hover:contrast-[1.3] group-hover:brightness-110 transition-all duration-300"
                />
                {/* Vertical text overlay */}
                <div className="absolute top-4 -right-1 writing-mode-vertical">
                  <span
                    className="font-bold text-xs tracking-[0.3em] text-foreground/70 group-hover:text-red-aggressive transition-colors duration-300"
                    style={{ writingMode: "vertical-rl" }}
                  >
                    {photo.title}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center p-8 cursor-pointer"
            onClick={() => setLightbox(null)}
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[70vh] max-w-full object-contain"
            />
            <div className="mt-6 text-center">
              <div className="font-serif text-2xl text-foreground mb-2">{lightbox.title}</div>
              <div className="font-mono-tight text-muted-foreground">{lightbox.meta}</div>
            </div>
            <div className="absolute top-6 right-6 font-mono-tight text-muted-foreground">ESC / CLICK TO CLOSE</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
