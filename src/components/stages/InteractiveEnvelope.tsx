import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { birthdayConfig } from "../../data/birthdayConfig";

interface InteractiveEnvelopeProps {
  onOpen: () => void;
}

export default function InteractiveEnvelope({ onOpen }: InteractiveEnvelopeProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] relative z-10 px-4">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpen}
          className="relative w-72 h-48 sm:w-80 sm:h-56 cursor-pointer group"
        >
          {/* Envelope Back */}
          <div className="absolute inset-0 bg-[#f4d6d6] rounded-md shadow-lg" />
          
          {/* Letter peeking out slightly */}
          <div className="absolute top-2 left-4 right-4 h-full bg-[#fff4e6] rounded-t-md border border-gray-200" />
          
          {/* Envelope Front Left/Right Flaps */}
          <div 
            className="absolute inset-0 rounded-md overflow-hidden"
          >
            {/* Left flap */}
            <div className="absolute top-0 left-0 w-full h-full bg-[#fae8e8] origin-left border-r border-white/20" 
                 style={{ clipPath: "polygon(0 0, 50% 50%, 0 100%)" }} />
            {/* Right flap */}
            <div className="absolute top-0 right-0 w-full h-full bg-[#fae8e8] origin-right border-l border-white/20" 
                 style={{ clipPath: "polygon(100% 0, 50% 50%, 100% 100%)" }} />
            {/* Bottom flap */}
            <div className="absolute bottom-0 left-0 w-full h-full bg-[#fff0f0] origin-bottom border-t border-white/40 shadow-inner" 
                 style={{ clipPath: "polygon(0 100%, 50% 50%, 100% 100%)" }} />
          </div>

          {/* Envelope Top Flap (Closed) */}
          <div 
            className="absolute top-0 left-0 w-full h-full bg-[#fae8e8] origin-top z-10 transition-transform duration-500 group-hover:rotate-x-12"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 50%)" }}
          />

          {/* Wax Seal */}
          <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-12 h-12 bg-[#b51263] rounded-full flex items-center justify-center shadow-md border border-[#850b47]">
              <Heart size={20} className="text-[#ff85c4] fill-[#ff85c4]" />
            </div>
          </div>
          
          {/* Addressee */}
          <div className="absolute bottom-4 right-6 z-20">
            <p className="font-dancing text-[#b51263] text-lg sm:text-xl">
              Untuk {birthdayConfig.shortName}
            </p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-10 text-[#ff85c4] font-poppins animate-pulse text-sm tracking-wider"
        >
          Ketuk amplop untuk membuka surat
        </motion.p>
      </motion.div>
    </div>
  );
}
