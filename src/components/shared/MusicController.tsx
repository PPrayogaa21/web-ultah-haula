import { useState, useEffect, useRef } from "react";
import { Music, VolumeX } from "lucide-react";
import { birthdayConfig } from "../../data/birthdayConfig";

interface MusicControllerProps {
  playMusic: boolean;
}

export default function MusicController({ playMusic }: MusicControllerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(birthdayConfig.music);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
  }, []);

  useEffect(() => {
    if (playMusic && audioRef.current && !isPlaying) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.log("Audio play failed (autoplay blocked):", err);
            // Tambahkan event listener untuk memutar lagu setelah interaksi pertama pengguna
            const onInteract = () => {
              audioRef.current?.play()
                .then(() => setIsPlaying(true))
                .catch(() => {});
              window.removeEventListener("click", onInteract);
              window.removeEventListener("touchstart", onInteract);
            };
            window.addEventListener("click", onInteract);
            window.addEventListener("touchstart", onInteract);
          });
      }
    }
  }, [playMusic, isPlaying]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <button
      onClick={toggleMusic}
      className="fixed top-4 right-4 z-50 p-3 rounded-full bg-black/30 backdrop-blur-md border border-pink-500/30 text-pink-400 hover:text-pink-300 hover:bg-black/50 transition-all duration-300 shadow-[0_0_15px_rgba(255,79,163,0.3)]"
      aria-label="Toggle Music"
    >
      {isPlaying ? (
        <Music className="w-6 h-6 animate-[spin_4s_linear_infinite]" />
      ) : (
        <VolumeX className="w-6 h-6" />
      )}
    </button>
  );
}
