import { useState, useRef, useEffect } from "react";
import { Play, Square, SkipForward } from "lucide-react";

// 🎧 1. TU PLAYLIST:
const playlist = [
  {
    artist: "Anguis",
    title: "Club Motion",
    audio: "/audio/Anguis - Club Motion (Preview).mp3",
    cover: "/audio/cover (1).webp"
  },
  {
    artist: "Anguis",
    title: "Dope Energy",
    audio: "/audio/Anguis - Dope Energy (Preview).mp3",
    cover: "/audio/cover (2).webp"
  },
  {
    artist: "Anguis",
    title: "Power Up",
    audio: "/audio/Anguis - Power Up (Preview).mp3",
    cover: "/audio/cover (3).webp"
  },
  {
    artist: "Anguis",
    title: "Talk Like That",
    audio: "/audio/Anguis - Talk Like That (Preview).mp3",
    cover: "/audio/cover (4).webp"
  },
  {
    artist: "Uriel  Galeano",
    title: "Beeacks Breck Me",
    audio: "/audio/Beeacks Breck Me.mp3",
    cover: "/audio/cover (5).webp"
  },
  {
    artist: "Uriel  Galeano",
    title: "Devil Voice",
    audio: "/audio/Devil Voice.mp3",
    cover: "/audio/cover (5).webp"
  },
  {
    artist: "Uriel  Galeano",
    title: "Uesa",
    audio: "/audio/Uesa.mp3",
    cover: "/audio/cover (5).webp"
  },
  {
    artist: "Uriel  Galeano",
    title: "Not Rules EP (Incl. Agustin Barbei Psychokiller Remix)",
    audio: "/audio/Uriel Galeano - Not Rules EP (Incl. Agustin Barbei Psychokiller Remix).mp3",
    cover: "/audio/cover (6).webp"
  },
];

export default function FloatingPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // EL PRIMER CAMBIO MÁGICO: Cuando entrás a la web, elige un número al azar de entrada
  const [currentIndex, setCurrentIndex] = useState(() => 
    Math.floor(Math.random() * playlist.length)
  ); 
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = playlist[currentIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // EL SEGUNDO CAMBIO MÁGICO: El botón Next ahora tira los dados
  const nextTrack = () => {
    setCurrentIndex((prevIndex) => {
      // Si solo hay un tema en la lista, no hacemos el loop infinito
      if (playlist.length <= 1) return prevIndex;
      
      let newIndex;
      // Sigue tirando los dados hasta que toque un tema DISTINTO al actual
      do {
        newIndex = Math.floor(Math.random() * playlist.length);
      } while (newIndex === prevIndex);
      
      return newIndex;
    });
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play();
    }
  }, [currentIndex, isPlaying]);

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
      
      <audio 
        ref={audioRef} 
        src={currentTrack.audio} 
        onEnded={nextTrack} // Si termina el tema, salta a uno random automáticamente
        preload="none" 
      />

      <button 
        onClick={togglePlay}
        className="flex items-center justify-center w-12 h-12 bg-background/40 backdrop-blur-md border border-foreground/30 text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
      >
        {isPlaying ? (
          <Square className="w-4 h-4 fill-current" />
        ) : (
          <Play className="w-5 h-5 fill-current ml-1" />
        )}
      </button>

      <div 
        className={`overflow-hidden transition-all duration-500 flex items-center gap-3 ${
          isPlaying ? "max-w-[400px] opacity-100" : "max-w-0 opacity-0"
        }`}
      >
        <img
          src={currentTrack.cover}
          alt={currentTrack.title}
          className="w-12 h-12 object-cover border border-foreground/30 bg-background/40 backdrop-blur-md"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />

        {/* Textos y Controles */}
        <div className="flex flex-col justify-center gap-1 overflow-hidden min-w-0 pr-4">
          <div className="font-mono-tight text-[10px] tracking-[0.2em] uppercase text-muted-foreground flex items-center gap-2 shrink-0">
            <span>NOW PLAYING</span>
            <span className="w-1.5 h-1.5 bg-foreground rounded-full animate-pulse"></span>
          </div>
          
          <div className="flex items-center gap-3 w-full">
            {/* Nombre del artista y tema con TRUNCATE para que ponga "..." si es muy largo */}
            <span className="font-serif text-sm text-foreground truncate">
              {currentTrack.artist} — {currentTrack.title}
            </span>
            
            {/* Botón chiquito con SHRINK-0 para que nunca desaparezca */}
            <button 
              onClick={nextTrack}
              className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
              title="Siguiente Track Random"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}