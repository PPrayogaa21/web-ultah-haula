import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { birthdayConfig } from "../../data/birthdayConfig";

interface HeartFinaleProps {
  onRestart: () => void;
}

export default function HeartFinale({ onRestart }: HeartFinaleProps) {
  useEffect(() => {
    // Final grand confetti
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ff4fa3', '#ff85c4', '#ffffff']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ff4fa3', '#ff85c4', '#ffffff']
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] relative z-10 px-4 py-10 overflow-hidden">
      
      {/* Floating hearts background */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0, scale: Math.random() * 0.5 + 0.5 }}
          animate={{ 
            y: "-100vh", 
            opacity: [0, 1, 0],
            x: Math.sin(i) * 100
          }}
          transition={{
            repeat: Infinity,
            duration: Math.random() * 5 + 5,
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute z-0 text-[#ff4fa3] opacity-30"
          style={{ left: `${Math.random() * 100}%` }}
        >
          <Heart size={24} fill="#ff4fa3" />
        </motion.div>
      ))}

      {/* Photos masked as a heart */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, type: "spring" }}
        className="relative w-64 h-64 md:w-80 md:h-80 mb-10 z-10"
      >
        <div 
          className="absolute inset-0 bg-[#ff4fa3] grid grid-cols-3 grid-rows-3 gap-1 overflow-hidden"
          style={{
            WebkitMaskImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z\"/></svg>')",
            WebkitMaskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z\"/></svg>')",
            maskSize: "contain",
            maskRepeat: "no-repeat",
            maskPosition: "center"
          }}
        >
          {/* Fill grid with photos */}
          {[...Array(9)].map((_, i) => (
            <img 
              key={i}
              src={birthdayConfig.photos[i % birthdayConfig.photos.length].src}
              alt=""
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="%23b51263"/></svg>';
              }}
            />
          ))}
        </div>
        {/* Glow effect behind */}
        <div className="absolute inset-0 bg-[#ff4fa3] rounded-full blur-[60px] opacity-40 -z-10" />
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="text-center z-10"
      >
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-2 drop-shadow-[0_0_15px_rgba(255,79,163,0.8)]">
          Happy Birthday
        </h1>
        <h2 className="text-3xl md:text-4xl font-playfair text-[#ff85c4] mb-8">
          {birthdayConfig.name}
        </h2>
        
        <p className="font-poppins text-lg text-white/90 max-w-md mx-auto mb-12 italic">
          Semoga semua doa baikmu menjadi nyata.
        </p>

        <button
          onClick={onRestart}
          className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-pink-500/50 rounded-full text-white font-poppins shadow-[0_0_20px_rgba(255,79,163,0.3)] hover:bg-white/20 hover:shadow-[0_0_30px_rgba(255,79,163,0.6)] active:scale-95 transition-all"
        >
          Putar Lagi
        </button>
      </motion.div>
    </div>
  );
}
