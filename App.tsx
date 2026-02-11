
import React, { useState, useEffect, useRef } from 'react';
import { motion, PanInfo, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import FloatingElements from './components/FloatingElements';
import Slide from './components/Slide';
import { SLIDES, COLORS } from './constants';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  // Fixed: Added const to properly declare audioRef within the component
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    audio.loop = true;
    // Fixed: audioRef is now correctly defined and accessible
    audioRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  const toggleAudio = () => {
    // Fixed: audioRef is now correctly defined and accessible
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
      colors: [COLORS.primary, COLORS.secondary, COLORS.accent]
    });
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
      setCurrentIndex(7); // Jump to the final (8th) slide
    }, 2000);
  };

  const isFinalSlide = currentIndex === 7;

  return (
    <div 
      className={`relative h-screen w-full overflow-hidden flex flex-col items-center justify-center transition-colors duration-[2000ms] ease-in-out ${isFinalSlide ? 'bg-[#0a0a0a]' : 'bg-[#FFF5F5]'}`}
    >
      {/* Background Layer */}
      {!isFinalSlide && (
        <div className="absolute inset-0 bg-gradient-to-b from-pink-50 to-amber-50" />
      )}
      
      {/* Floating Elements (hide or reduce on final slide for focus) */}
      <div className={isFinalSlide ? 'opacity-30 transition-opacity duration-1000' : ''}>
        <FloatingElements />
      </div>

      {/* Music Control */}
      <button
        onClick={toggleAudio}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full backdrop-blur-sm border transition-all ${isFinalSlide ? 'bg-black/20 border-pink-900/30 text-pink-300' : 'bg-white/50 border-pink-100 text-pink-500 shadow-md'}`}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      {/* Main Slide Content */}
      <motion.div
        className="relative z-10 w-full max-w-lg cursor-grab active:cursor-grabbing"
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
      <div className="fixed bottom-12 z-20 flex flex-col items-center gap-6">
        <div className="flex gap-2">
          {SLIDES.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-pink-400' : 'w-2 bg-pink-200'
              }`}
            />
          ))}
        </div>

        <div className={`flex items-center gap-12 transition-colors duration-1000 ${isFinalSlide ? 'text-pink-900/50' : 'text-pink-300'}`}>
          <button
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            className={`p-2 transition-opacity ${currentIndex === 0 ? 'opacity-20' : 'opacity-100'}`}
          >
            <ChevronLeft size={32} />
          </button>
          
          <span className={`text-xs font-bold uppercase tracking-widest transition-colors duration-1000 ${isFinalSlide ? 'text-pink-800' : 'text-pink-400/50'}`}>
            {isFinalSlide ? 'Tapping sends love' : 'Swipe for more love'}
          </span>

          <button
            disabled={currentIndex === SLIDES.length - 1}
            onClick={() => setCurrentIndex(prev => Math.min(SLIDES.length - 1, prev + 1))}
            className={`p-2 transition-opacity ${currentIndex === SLIDES.length - 1 ? 'opacity-20' : 'opacity-100'}`}
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className={`fixed top-0 left-0 p-4 pointer-events-none transition-opacity duration-1000 ${isFinalSlide ? 'opacity-5' : 'opacity-20'}`}>
        <span className="text-4xl">🌸</span>
      </div>
      <div className={`fixed bottom-0 right-0 p-4 pointer-events-none transition-opacity duration-1000 ${isFinalSlide ? 'opacity-5' : 'opacity-20'}`}>
        <span className="text-4xl">🌸</span>
      </div>

      {/* Celebration Text for final slide transition */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-6xl font-romantic text-pink-600 drop-shadow-2xl text-center pointer-events-none"
          >
            Hug Sent! <br/> ❤️
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
