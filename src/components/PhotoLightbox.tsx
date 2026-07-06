import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface PhotoLightboxProps {
  albumTitle: string;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function PhotoLightbox({
  albumTitle,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: PhotoLightboxProps) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [handleKey]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.92)' }}
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full transition-colors"
          style={{ background: 'rgba(139,47,201,0.2)', border: '1px solid #8b2fc9' }}
          aria-label="Close lightbox"
        >
          <X size={22} style={{ color: '#fff' }} />
        </button>

        {/* Album title */}
        <div
          className="absolute top-4 left-1/2 -translate-x-1/2 text-sm font-semibold px-4 py-1.5 rounded-full"
          style={{ background: 'rgba(139,47,201,0.2)', color: '#c084fc', border: '1px solid rgba(139,47,201,0.4)' }}
        >
          {albumTitle}
        </div>

        {/* Prev */}
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors z-10"
          style={{ background: 'rgba(139,47,201,0.2)', border: '1px solid #8b2fc9' }}
          aria-label="Previous photo"
        >
          <ChevronLeft size={24} style={{ color: '#fff' }} />
        </button>

        {/* Image */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="max-w-4xl max-h-[80vh] mx-16"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={images[currentIndex]}
            alt={`${albumTitle} photo ${currentIndex + 1}`}
            className="max-w-full max-h-[80vh] object-contain rounded-xl"
            style={{ boxShadow: '0 0 60px rgba(139,47,201,0.3)' }}
          />
        </motion.div>

        {/* Next */}
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors z-10"
          style={{ background: 'rgba(139,47,201,0.2)', border: '1px solid #8b2fc9' }}
          aria-label="Next photo"
        >
          <ChevronRight size={24} style={{ color: '#fff' }} />
        </button>

        {/* Counter */}
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs"
          style={{ color: '#a0a0a0' }}
        >
          {currentIndex + 1} / {images.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
