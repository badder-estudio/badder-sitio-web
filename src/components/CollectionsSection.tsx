import { motion } from "framer-motion";
import hambre from "@/assets/hambre.png";
import creature from "@/assets/badder_creature.jpg";
import recurso from "@/assets/recurso_2.png";

const collections = [
  { id: 1, name: "HAMBRE", season: "SS24", pieces: 12, img: hambre },
  { id: 2, name: "HIGHWAY CREATURES", season: "FW24", pieces: 8, img: creature },
  { id: 3, name: "PLASTIC DREAMS", season: "SS25", pieces: 15, img: recurso },
];

function SoundwaveDivider() {
  return (
    <div className="flex items-center justify-center py-8 gap-[2px]">
      {Array.from({ length: 60 }).map((_, i) => {
        const h = Math.sin(i * 0.3) * 12 + Math.sin(i * 0.7) * 8 + 14;
        return (
          <div
            key={i}
            className="w-[2px] bg-muted-foreground/30"
            style={{ height: `${h}px` }}
          />
        );
      })}
    </div>
  );
}

export default function CollectionsSection() {
  return (
    <section className="min-h-screen py-32 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-7xl text-foreground mb-16"
        >
          Collections
        </motion.h2>

        {collections.map((col, i) => (
          <div key={col.id}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="grid md:grid-cols-2 gap-8 items-center group"
            >
              {/* Image */}
              <div className={`relative overflow-hidden border border-foreground/20 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img
                  src={col.img}
                  alt={col.name}
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Collection logo placeholder */}
                <div className="absolute bottom-4 right-4 z-10 w-[120px] h-[80px] flex items-center justify-center border-2 border-dashed border-foreground/50 bg-foreground/10">
                  <span className="font-mono text-[10px] text-foreground/50 tracking-wider">LOGO HERE</span>
                </div>
              </div>

              {/* Info */}
              <div className="py-8">
                <div className="font-mono-tight text-muted-foreground mb-4">{col.season} — {col.pieces} PIECES</div>
                <h3 className="font-serif text-4xl md:text-6xl text-foreground mb-6 leading-none">{col.name}</h3>
                <p className="text-muted-foreground text-sm max-w-sm leading-relaxed mb-8">
                  A limited capsule collection exploring the raw edges of street culture and underground expression.
                  Each piece is a one-of-one statement.
                </p>
                <button className="border border-foreground/40 px-8 py-3 font-mono-tight text-foreground hover:bg-foreground hover:text-background transition-all duration-200 tracking-wider">
                  EXPLORE
                </button>
              </div>
            </motion.div>
            {i < collections.length - 1 && <SoundwaveDivider />}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-32 border-t border-border pt-8 max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-4">
        <span className="font-serif text-lg text-foreground">Badder</span>
        <span className="font-mono-tight text-muted-foreground">© 2024 BADDER EXPERIENCE. ALL RIGHTS RESERVED.</span>
        <span className="font-mono-tight text-muted-foreground">LA PLATA, ARG</span>
      </div>
    </section>
  );
}
