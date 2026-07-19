import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface CountdownSceneProps {
  onComplete: () => void;
}

export default function CountdownScene({ onComplete }: CountdownSceneProps) {
  const [count, setCount] = useState(3);
  const [showReady, setShowReady] = useState(false);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1200);
      return () => clearTimeout(timer);
    } else if (count === 0) {
      if (!showReady) {
        setShowReady(true);
      }
      const timer = setTimeout(() => {
        onComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [count, onComplete]);

  return (
    <div className="flex items-center justify-center min-h-[100dvh] relative z-10">
      {/* Digital rain / particle effect for countdown background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: window.innerHeight + 100, opacity: [0, 1, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 2,
              ease: "linear",
            }}
            className="absolute w-[1px] h-[50px] bg-gradient-to-b from-transparent via-[#ff4fa3] to-transparent"
            style={{ left: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      <div className="relative">
        {!showReady ? (
          <motion.div
            key={count}
            initial={{ scale: 0.2, opacity: 0, filter: "blur(20px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            exit={{ scale: 2, opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="text-[150px] md:text-[200px] font-playfair font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#ff85c4] to-[#ff4fa3] drop-shadow-[0_0_30px_rgba(255,79,163,0.8)]"
          >
            {count}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-playfair font-bold text-white tracking-widest drop-shadow-[0_0_20px_rgba(255,79,163,0.5)]"
          >
            Are You Ready?
          </motion.div>
        )}
      </div>
    </div>
  );
}
