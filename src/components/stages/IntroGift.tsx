import { motion } from "framer-motion";
import { Gift } from "lucide-react";

interface IntroGiftProps {
  onOpen: () => void;
}

export default function IntroGift({ onOpen }: IntroGiftProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] relative z-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center"
      >
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotate: [-2, 2, -2]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 4,
            ease: "easeInOut"
          }}
          className="relative cursor-pointer group"
          onClick={onOpen}
        >
          <div className="absolute inset-0 bg-[#ff4fa3] rounded-full blur-[60px] opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
          <Gift 
            size={120} 
            className="text-[#ff4fa3] drop-shadow-[0_0_20px_rgba(255,79,163,0.5)] group-hover:scale-105 transition-transform duration-300" 
            strokeWidth={1.5}
          />
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 text-xl font-playfair italic text-[#ff85c4]"
        >
          Ada sesuatu untukmu...
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          onClick={onOpen}
          className="mt-6 px-8 py-3 bg-gradient-to-r from-[#b51263] to-[#ff4fa3] rounded-full text-white font-poppins font-medium tracking-wide shadow-[0_0_20px_rgba(255,79,163,0.4)] hover:shadow-[0_0_30px_rgba(255,79,163,0.6)] active:scale-95 transition-all"
        >
          Buka Hadiah
        </motion.button>
      </motion.div>
    </div>
  );
}
