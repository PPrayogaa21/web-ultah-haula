import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { birthdayConfig } from "../../data/birthdayConfig";

interface MemoryGalleryProps {
  onComplete: () => void;
}

export default function MemoryGallery({ onComplete }: MemoryGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const photos = birthdayConfig.photos;

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] relative z-10 p-4">
      <h2 className="text-3xl font-playfair italic text-[#ff85c4] mb-8 drop-shadow-[0_0_10px_rgba(255,133,196,0.5)]">
        Kenangan Kita
      </h2>

      <div className="relative w-full max-w-sm flex items-center justify-center h-[450px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: currentIndex % 2 === 0 ? -3 : 3 }}
            exit={{ opacity: 0, x: -50, rotate: -5 }}
            transition={{ duration: 0.4 }}
            className="absolute bg-white p-4 pb-12 rounded-sm shadow-xl cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all"
            style={{ 
              boxShadow: "0 10px 25px -5px rgba(255, 79, 163, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" 
            }}
            onClick={() => setLightboxOpen(true)}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_e, { offset }) => {
              const swipe = offset.x;
              if (swipe < -50) nextPhoto();
              else if (swipe > 50) prevPhoto();
            }}
          >
            <div className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] bg-gray-200 overflow-hidden relative">
              <img 
                src={photos[currentIndex].src} 
                alt={photos[currentIndex].caption}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                }}
              />
              {/* Fallback placeholder */}
              <div className="hidden absolute inset-0 flex items-center justify-center bg-pink-100 text-[#b51263] font-playfair text-xl text-center p-4">
                Foto {birthdayConfig.shortName} <br/> ({currentIndex + 1})
              </div>
            </div>
            <p className="absolute bottom-4 left-0 w-full text-center font-dancing text-2xl text-gray-800">
              {photos[currentIndex].caption}
            </p>
          </motion.div>
        </AnimatePresence>

        <button 
          onClick={prevPhoto}
          className="absolute left-0 md:-left-16 z-20 p-2 bg-black/40 rounded-full text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextPhoto}
          className="absolute right-0 md:-right-16 z-20 p-2 bg-black/40 rounded-full text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
        >
          <ChevronRight size={24} />
        </button>
      </div>
      
      <div className="mt-4 flex gap-2">
        {photos.map((_, idx) => (
          <div 
            key={idx} 
            className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-[#ff4fa3] w-4' : 'bg-gray-600'}`}
          />
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={onComplete}
        className="mt-10 px-8 py-3 bg-white/10 backdrop-blur-sm border border-pink-500/30 rounded-full text-pink-300 font-poppins hover:bg-white/20 hover:text-white transition-all shadow-[0_0_15px_rgba(255,79,163,0.2)]"
      >
        Lanjutkan
      </motion.button>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-[#ff85c4]"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={32} />
            </button>
            <img 
              src={photos[currentIndex].src} 
              alt={photos[currentIndex].caption}
              className="max-w-full max-h-[85vh] object-contain rounded-md"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <p className="absolute bottom-8 text-white font-dancing text-3xl">
              {photos[currentIndex].caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
