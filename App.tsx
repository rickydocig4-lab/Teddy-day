
import React, { useState, useEffect, useRef } from 'react';
import { motion, PanInfo, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import FloatingElements from './components/FloatingElements.tsx';
import Slide from './components/Slide.tsx';
import { SLIDES, COLORS } from './constants.tsx';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // A sweet background melody for the romantic vibe
    const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3');
    audio.loop = true;
    audioRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleDragEnd = (_: any, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x < -threshold && currentIndex < SLIDES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else if (info.offset.x > threshold && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSendHug = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: [COLORS.primary, COLORS.secondary, COLORS.accent, '#FDA4AF']
    });
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
    }, 3000);
  };

  const isFinalSlide = currentIndex === SLIDES.length - 1;

  return (
    <div 
      className={`relative h-screen w-full overflow-hidden flex flex-col items-center justify-center transition-colors duration-[1500ms] ease-in-out ${isFinalSlide ? 'bg-rose-900/90' : 'bg-[#FFF5F5]'}`}
    >
      {/* Background Layer */}
      {!isFinalSlide && (
        <div className="absolute inset-0 bg-gradient-to-b from-pink-50 to-white" />
      )}
      
      {/* Floating Elements */}
      <div className={isFinalSlide ? 'opacity-20 transition-opacity duration-1000' : 'opacity-100'}>
        <FloatingElements />
      </div>

      {/* Music Control */}
      <button
        onClick={toggleAudio}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full backdrop-blur-md border transition-all ${isFinalSlide ? 'bg-white/10 border-white/20 text-white' : 'bg-white/70 border-pink-100 text-pink-500 shadow-sm'}`}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      {/* Main Slide Content */}
      <motion.div
        className="relative z-10 w-full max-w-lg cursor-grab active:cursor-grabbing px-4"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
      >
        <Slide
          content={SLIDES[currentIndex]}
          isActive={true}
          onSendHug={handleSendHug}
        />
      </motion.div>

      {/* Navigation Indicators */}
      <div className="fixed bottom-8 z-20 flex flex-col items-center gap-4">
        <div className="flex gap-2">
          {SLIDES.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-6 bg-pink-400' : 'w-1.5 bg-pink-200'
              }`}
            />
          ))}
        </div>

        <div className={`flex items-center gap-8 transition-colors duration-1000 ${isFinalSlide ? 'text-pink-200/50' : 'text-pink-300'}`}>
          <button
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            className={`p-2 transition-opacity ${currentIndex === 0 ? 'opacity-0' : 'opacity-100'}`}
          >
            <ChevronLeft size={28} />
          </button>
          
          <span className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-1000 ${isFinalSlide ? 'text-pink-100' : 'text-pink-400/60'}`}>
            {isFinalSlide ? 'Tapping sends love' : 'Swipe for more love'}
          </span>

          <button
            disabled={currentIndex === SLIDES.length - 1}
            onClick={() => setCurrentIndex(prev => Math.min(SLIDES.length - 1, prev + 1))}
            className={`p-2 transition-opacity ${currentIndex === SLIDES.length - 1 ? 'opacity-0' : 'opacity-100'}`}
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>

      {/* Corner Decorations */}
      {!isFinalSlide && (
        <>
          <div className="fixed top-0 left-0 p-6 pointer-events-none opacity-20">
            <span className="text-3xl">🧸</span>
          </div>
          <div className="fixed bottom-0 right-0 p-6 pointer-events-none opacity-20">
            <span className="text-3xl">🌸</span>
          </div>
        </>
      )}

      {/* Celebration Message */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-5xl font-romantic text-pink-100 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] text-center pointer-events-none"
          >
            Hug Sent! <br/> ❤️🧸❤️
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
