import { motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";
import { birthdayConfig } from "../../data/birthdayConfig";

interface BirthdayCakeProps {
  onComplete: () => void;
}

export default function BirthdayCake({ onComplete }: BirthdayCakeProps) {
  const [blown, setBlown] = useState(false);

  const handleBlow = () => {
    if (blown) return;
    setBlown(true);
    
    // Confetti effect
    const count = 200;
    const defaults = {
      origin: { y: 0.7 }
    };

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55, colors: ['#ff4fa3'] });
    fire(0.2, { spread: 60, colors: ['#ff85c4'] });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    setTimeout(() => {
      onComplete();
    }, 4000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] relative z-10 px-4">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        className="relative"
      >
        <div className="relative w-64 h-64 flex flex-col items-center justify-end">
          {/* Candle */}
          <div className="absolute top-8 z-20 flex flex-col items-center">
            {/* Flame */}
            <motion.div 
              animate={blown ? { scale: 0, opacity: 0 } : { 
                scale: [1, 1.1, 0.9, 1],
                rotate: [-2, 2, -1, 1, 0]
              }}
              transition={blown ? { duration: 0.5 } : { 
                repeat: Infinity, 
                duration: 0.5, 
                ease: "easeInOut" 
              }}
              className="w-4 h-8 bg-gradient-to-t from-yellow-400 to-red-500 rounded-full blur-[1px]"
              style={{ originY: 1 }}
            />
            {/* Candle body */}
            <div className="w-3 h-12 bg-white rounded-sm mt-1 border border-pink-200">
              {/* Stripes */}
              <div className="w-full h-2 bg-pink-400 mt-2 rotate-12" />
              <div className="w-full h-2 bg-pink-400 mt-2 rotate-12" />
            </div>
          </div>

          {/* Cake Tiers */}
          <div className="w-32 h-12 bg-[#fff4e6] rounded-t-xl rounded-b-sm border-b-4 border-[#ff85c4] z-10 relative shadow-inner">
            <div className="absolute -top-2 left-0 w-full h-4 bg-pink-300 rounded-full opacity-50 blur-[2px]" />
          </div>
          
          <div className="w-44 h-14 bg-[#ff85c4] rounded-t-lg rounded-b-sm border-b-4 border-[#b51263] z-0 relative flex items-center justify-center shadow-inner">
            <span className="font-dancing text-white text-lg tracking-wider opacity-80">
              {birthdayConfig.shortName}
            </span>
          </div>
          
          <div className="w-56 h-16 bg-[#050307] border-2 border-[#ff4fa3] rounded-t-lg rounded-b-xl relative shadow-[0_0_15px_rgba(255,79,163,0.3)]">
            <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-white/10 to-transparent rounded-t-lg" />
          </div>
          
          {/* Plate */}
          <div className="w-72 h-4 bg-gray-800 rounded-full mt-2 shadow-xl border-b border-gray-700" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="mt-12 text-center"
      >
        <h2 className="text-2xl font-playfair italic text-[#ff85c4] mb-8">
          {blown ? "Harapan telah dikirim ke bintang ✨" : "Make a wish..."}
        </h2>

        {!blown && (
          <button
            onClick={handleBlow}
            className="px-8 py-3 bg-gradient-to-r from-[#b51263] to-[#ff4fa3] rounded-full text-white font-poppins font-medium shadow-[0_0_20px_rgba(255,79,163,0.4)] hover:shadow-[0_0_30px_rgba(255,79,163,0.6)] active:scale-95 transition-all"
          >
            Tiup Lilinnya
          </button>
        )}
      </motion.div>
    </div>
  );
}
