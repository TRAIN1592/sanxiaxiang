import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';

interface PPTViewerProps {
  slides: string[];
  title: string;
}

export default function PPTViewer({ slides, title }: PPTViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'Escape' && isFullscreen) setIsFullscreen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, isFullscreen]);

  const containerClass = isFullscreen
    ? 'fixed inset-0 z-50 bg-ink-black'
    : 'relative rounded-xl overflow-hidden bg-ink-black shadow-2xl';

  return (
    <div className={containerClass}>
      {/* 标题栏 */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-ink-black/80 to-transparent p-4 flex items-center justify-between">
        <h3 className="text-paper-white font-serif text-lg">{title}</h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleFullscreen}
          className="w-10 h-10 rounded-full bg-paper-white/20 hover:bg-paper-white/30 flex items-center justify-center transition-colors"
        >
          {isFullscreen ? (
            <Minimize2 className="w-5 h-5 text-paper-white" />
          ) : (
            <Maximize2 className="w-5 h-5 text-paper-white" />
          )}
        </motion.button>
      </div>

      {/* 幻灯片 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full flex items-center justify-center p-16"
        >
          <img
            src={slides[currentIndex]}
            alt={`幻灯片 ${currentIndex + 1}`}
            className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
          />
        </motion.div>
      </AnimatePresence>

      {/* 导航按钮 */}
      <motion.button
        whileHover={{ scale: 1.1, x: -5 }}
        whileTap={{ scale: 0.9 }}
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-china-red/80 hover:bg-china-red flex items-center justify-center shadow-lg transition-colors"
      >
        <ChevronLeft className="w-6 h-6 text-paper-white" />
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1, x: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-china-red/80 hover:bg-china-red flex items-center justify-center shadow-lg transition-colors"
      >
        <ChevronRight className="w-6 h-6 text-paper-white" />
      </motion.button>

      {/* 页码指示器 */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.2 }}
            onClick={() => setCurrentIndex(index)}
            className={`
              w-3 h-3 rounded-full transition-all
              ${index === currentIndex
                ? 'bg-china-gold scale-125'
                : 'bg-paper-white/50 hover:bg-paper-white/70'
              }
            `}
          />
        ))}
      </div>

      {/* 页码文字 */}
      <div className="absolute bottom-4 right-4 text-paper-white/70 text-sm font-sans">
        {currentIndex + 1} / {slides.length}
      </div>
    </div>
  );
}
