import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { birthdayConfig } from "../../data/birthdayConfig";

interface BirthdayRevealProps {
  onComplete: () => void;
}

const words = ["HAPPY", "BIRTHDAY", birthdayConfig.shortName.toUpperCase()];

export default function BirthdayReveal({ onComplete }: BirthdayRevealProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [showFullText, setShowFullText] = useState(false);

  useEffect(() => {
    if (wordIndex < words.length) {
      const timer = setTimeout(() => {
        setWordIndex(prev => prev + 1);
      }, 1200);
      return () => clearTimeout(timer);
    } else if (!showFullText) {
      const timer = setTimeout(() => {
        setShowFullText(true);
        triggerConfetti();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [wordIndex, showFullText]);

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4fa3', '#ff85c4', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4fa3', '#ff85c4', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] relative z-10 px-4 text-center">
      {!showFullText ? (
        <div className="h-[200px] flex items-center justify-center">
          {wordIndex < words.length && (
            <motion.div
              key={wordIndex}
              initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-6xl md:text-8xl font-playfair font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff85c4] to-[#ff4fa3] drop-shadow-[0_0_20px_rgba(255,79,163,0.6)]"
            >
              {words[wordIndex]}
            </motion.div>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-6 drop-shadow-[0_0_15px_rgba(255,79,163,0.5)]">
            Selamat ulang tahun, <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4fa3] to-[#ff85c4]">
              {birthdayConfig.name}
            </span> 💗
          </h1>
          
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            onClick={onComplete}
            className="mt-12 px-8 py-3 bg-white/10 backdrop-blur-sm border border-pink-500/30 rounded-full text-pink-300 font-poppins hover:bg-white/20 hover:text-white transition-all shadow-[0_0_15px_rgba(255,79,163,0.2)]"
          >
            Lanjutkan
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
