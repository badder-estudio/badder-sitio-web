import { motion } from "framer-motion";

// 1. Agregamos el "url" con el link de YouTube a cada video
const videos = [
  { 
    id: 1, 
    title: "Badder Inverview: Lucas Ferro X Luis Zerillo", 
    date: "2024.09", 
    duration: "21:37", 
    thumb: "https://img.youtube.com/vi/iHym3gylzV0/0.jpg", // Puedes usar la miniatura de YouTube con este formato
    url: "https://www.youtube.com/watch?v=iHym3gylzV0&t=92s" 
  },
  { 
    id: 2, 
    title: "Badder Showcase @anguis._", 
    date: "2025.03", 
    duration: "1:27:04", 
    thumb: "https://img.youtube.com/vi/3ahzMf9fGlQ/0.jpg",
    url: "https://www.youtube.com/watch?v=3ahzMf9fGlQ&t=2103s" 
  },
  // Rellená los demás con tus links:
  { 
    id: 3, 
    title: "Badder Showcase - Juanma Daguerre", 
    date: "2025.03", 
    duration: "1:47:02", 
    thumb: "https://img.youtube.com/vi/nMTN10KK_iA/0.jpg",
    url: "https://www.youtube.com/watch?v=nMTN10KK_iA" 
  },
  { 
    id: 4, 
    title: "Badder Showcase - Uriel Galeano", 
    date: "2025.03", 
    duration: "1:18:52", 
    thumb: "https://img.youtube.com/vi/zaPx9fMtTBs/0.jpg",
    url: "https://www.youtube.com/watch?v=zaPx9fMtTBs" 
  },
  { 
    id: 5, 
    title: "Anguis & Juani Pollini | EMERGENT X BADDER", 
    date: "2025.03", 
    duration: "1:34:35", 
    thumb: "https://img.youtube.com/vi/agPtIpnsQnI/0.jpg",
    url: "https://www.youtube.com/watch?v=agPtIpnsQnI" 
  },
  { 
    id: 6, 
    title: "Uriel Galeano | EMERGENT X BADDER", 
    date: "2025.03", 
    duration: "1:28:01", 
    thumb: "https://img.youtube.com/vi/O1OO_UqMUQA/0.jpg",
    url: "https://www.youtube.com/watch?v=O1OO_UqMUQA&t=5111s" 
  },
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
            Archivo de Video
          </motion.h2>
          <span className="font-mono-tight text-muted-foreground hidden md:block">
            {String(videos.length).padStart(2, "0")} ENTRIES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {videos.map((v, i) => (
            // 2. Cambiamos motion.div por motion.a para que sea un link clickeable
            <motion.a
              href={v.url}
              target="_blank" // Esto hace que se abra en una pestaña nueva
              rel="noopener noreferrer" // Esto es por seguridad al abrir pestañas nuevas
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative cursor-pointer border border-border overflow-hidden block"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={v.thumb}
                  alt={v.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}