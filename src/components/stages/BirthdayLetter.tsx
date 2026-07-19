import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { birthdayConfig } from "../../data/birthdayConfig";

interface BirthdayLetterProps {
  onComplete: () => void;
}

export default function BirthdayLetter({ onComplete }: BirthdayLetterProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [showButton, setShowButton] = useState(false);
  
  const fullText = birthdayConfig.letter;

  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(fullText.substring(0, i + 1));
      i++;
      if (i === fullText.length) {
        clearInterval(intervalId);
        setTimeout(() => setShowButton(true), 1000);
      }
    }, 40); // Typewriter speed

    return () => clearInterval(intervalId);
  }, [fullText]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] relative z-10 p-4 sm:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl bg-[#fff4e6] text-gray-800 p-6 sm:p-10 rounded-lg shadow-2xl relative overflow-hidden"
      >
        {/* Decorative corner pieces */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#ff85c4] opacity-50 m-4 rounded-tl-lg" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#ff85c4] opacity-50 m-4 rounded-br-lg" />
        
        <div className="min-h-[300px] whitespace-pre-wrap font-poppins text-[15px] sm:text-base leading-relaxed">
          {displayedText}
          <span className="inline-block w-1 h-4 ml-1 bg-[#ff4fa3] animate-pulse" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showButton ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="mt-8 h-16"
      >
        {showButton && (
          <button
            onClick={onComplete}
            className="px-8 py-3 bg-gradient-to-r from-[#b51263] to-[#ff4fa3] rounded-full text-white font-poppins font-medium shadow-[0_0_20px_rgba(255,79,163,0.4)] hover:shadow-[0_0_30px_rgba(255,79,163,0.6)] active:scale-95 transition-all"
          >
            Lihat Kenangan Kita
          </button>
        )}
      </motion.div>
    </div>
  );
}
