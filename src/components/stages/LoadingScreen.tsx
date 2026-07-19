import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { birthdayConfig } from "../../data/birthdayConfig";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500;
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setProgress(Math.min((currentStep / steps) * 100, 100));
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 500);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-[#050307] text-white p-6">
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="mb-8"
      >
        <Heart 
          size={48} 
          className="text-[#ff4fa3] fill-[#ff4fa3] drop-shadow-[0_0_15px_rgba(255,79,163,0.6)]" 
        />
      </motion.div>
      
      <p className="text-[#fff7fb] font-poppins text-lg mb-6 text-center animate-pulse">
        Menyiapkan kejutan untuk {birthdayConfig.name}...
      </p>
      
      <div className="w-full max-w-[280px] h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-gradient-to-r from-[#b51263] via-[#ff4fa3] to-[#ff85c4]"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
      <div className="mt-2 text-sm text-gray-400 font-poppins">
        {Math.round(progress)}%
      </div>
    </div>
  );
}
