import { motion } from "framer-motion";

const names = [
  "Lucas Moretti", "Valentina Ruiz", "Tomás Aguirre", "Camila Herrera",
  "Matías Fontana", "Sol Medina", "Nicolás Bravo", "Julieta Campos",
  "Franco Ibáñez", "Delfina Rivas", "Joaquín Peralta", "Renata Vega",
  "Ignacio Lemos", "Martina Quiroz", "Sebastián Orozco",
];

export default function CreditsSection() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-serif text-6xl md:text-8xl tracking-tight text-foreground mb-6">
          Credits
        </h2>
        <p className="font-mono-tight text-sm md:text-base text-muted-foreground max-w-md leading-relaxed">
          An archive of the operatives, creatives, and allies who forged the Badder experience. Past and present. This is our ledger.
        </p>
      </motion.div>

      <div className="mt-20 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-6">
          {names.map((name, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.5 }}
              className="font-mono text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-default"
            >
              {name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
