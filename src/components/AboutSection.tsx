import { motion } from "framer-motion";
import badderLogo from "@/assets/recurso_2-2.png";

export default function AboutSection() {
  return (
    <section className="relative min-h-screen py-32 px-6 md:px-16 wavy-grid overflow-hidden">
      {/* Marquee */}
      <div className="overflow-hidden mb-20 border-y border-border py-4">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="font-serif text-5xl md:text-7xl tracking-wider text-foreground/10 mx-8">
              HIGHWAY CREATURES • BADDER EXPERIENCE • SERIES NO-1 •
            </span>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-6xl md:text-8xl mb-8 text-foreground leading-none">
            WHO<br />WE<br />ARE
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-md mb-6">
            Badder is a creative collective born in the underground streets of La Plata, Buenos Aires.
            We operate at the intersection of streetwear, visual art, and rave culture — crafting experiences
            that blur the line between fashion and raw expression.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
            Every piece, every event, every frame is a statement. We don't follow trends — we set the frequency.
            From midnight warehouse shows to limited-run capsule drops, Badder is the signal in the noise.
          </p>
          <div className="mt-10 flex gap-8">
            <div>
              <div className="font-mono-tight text-muted-foreground mb-1">FOUNDED</div>
              <div className="font-serif text-2xl text-foreground">2024</div>
            </div>
            <div>
              <div className="font-mono-tight text-muted-foreground mb-1">BASE</div>
              <div className="font-serif text-2xl text-foreground">ARG</div>
            </div>
            <div>
              <div className="font-mono-tight text-muted-foreground mb-1">SERIES</div>
              <div className="font-serif text-2xl text-foreground">NO-1</div>
            </div>
          </div>
        </motion.div>

        {/* Right: image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          <div className="border border-foreground/20 p-4 rotate-2">
            <img src={badderLogo} alt="Badder sunburst logo" className="w-full max-w-md" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
