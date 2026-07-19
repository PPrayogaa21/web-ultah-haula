import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface SpecialReasonsProps {
  onComplete: () => void;
}

const reasons = [
  "Karena senyummu selalu membawa kebahagiaan.",
  "Karena kehadiranmu membuat banyak hal terasa lebih berarti.",
  "Karena kamu pantas mendapatkan semua hal baik.",
  "Karena hari ini adalah hari spesialmu."
];

export default function SpecialReasons({ onComplete }: SpecialReasonsProps) {
  const [index, setIndex] = useState(0);

  const nextReason = () => {
    if (index < reasons.length - 1) {
      setIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] relative z-10 px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 1.05 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="glassmorphism p-8 rounded-2xl text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#ff4fa3] rounded-full blur-[50px] opacity-20" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#b51263] rounded-full blur-[50px] opacity-20" />
            
            <p className="text-xl md:text-2xl font-playfair leading-relaxed text-white drop-shadow-md z-10 relative">
              "{reasons[index]}"
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={nextReason}
        className="mt-12 px-8 py-3 bg-gradient-to-r from-[#b51263] to-[#ff4fa3] rounded-full text-white font-poppins font-medium shadow-[0_0_20px_rgba(255,79,163,0.4)] hover:shadow-[0_0_30px_rgba(255,79,163,0.6)] active:scale-95 transition-all"
      >
        {index < reasons.length - 1 ? "Selanjutnya" : "Lanjutkan"}
      </motion.button>
    </div>
  );
}
