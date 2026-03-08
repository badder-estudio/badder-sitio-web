import { motion } from "framer-motion";

const videos = [
  { id: 1, title: "HAMBRE VOL.1", date: "2024.03", duration: "03:42", thumb: "https://images.unsplash.com/photo-1574169208507-84376898527d?w=600&q=80" },
  { id: 2, title: "FLOOR SESSION", date: "2024.05", duration: "05:18", thumb: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80" },
  { id: 3, title: "NOCHE ROTA", date: "2024.07", duration: "02:55", thumb: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80" },
  { id: 4, title: "CREATURES EP.1", date: "2024.09", duration: "08:12", thumb: "https://images.unsplash.com/photo-1504704911898-68304a7d2571?w=600&q=80" },
  { id: 5, title: "WAREHOUSE SET", date: "2024.11", duration: "12:30", thumb: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=600&q=80" },
  { id: 6, title: "PLASTIC DREAMS", date: "2024.12", duration: "04:05", thumb: "https://images.unsplash.com/photo-1571266028253-6f1db02fbb11?w=600&q=80" },
];

export default function VideoSection() {
  return (
    <section className="min-h-screen py-32 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-7xl text-foreground"
          >
            Video Archive
          </motion.h2>
          <span className="font-mono-tight text-muted-foreground hidden md:block">
            {String(videos.length).padStart(2, "0")} ENTRIES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {videos.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative cursor-pointer border border-border overflow-hidden"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={v.thumb}
                  alt={v.title}
                  className="w-full h-full object-cover halftone group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 border border-foreground/60 rounded-full" />
                  <div className="absolute inset-2 border border-foreground/40 rounded-full" />
                  <div className="absolute inset-4 border border-foreground/20 rounded-full" />
                  <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-l-[14px] border-l-foreground ml-1" />
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold tracking-wider text-foreground">{v.title}</div>
                  <div className="font-mono-tight text-muted-foreground mt-1">{v.date}</div>
                </div>
                <div className="font-mono-tight text-muted-foreground">{v.duration}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
