
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '../types.ts';
import Illustrations from './Illustrations.tsx';

interface SlideProps {
  content: SlideContent;
  isActive: boolean;
  onSendHug?: () => void;
}

const TypewriterText: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const characters = Array.from(text);
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 200 },
    },
    hidden: { opacity: 0, y: 5 },
  };

  return (
    <motion.p className="inline-block" variants={container} initial="hidden" animate="visible">
      {characters.map((char, index) => (
        <motion.span key={index} variants={child}>
          {char}
        </motion.span>
      ))}
    </motion.p>
  );
};

const Slide: React.FC<SlideProps> = ({ content, isActive, onSendHug }) => {
  const [emojis, setEmojis] = useState<{ id: number; x: number; y: number; emoji: string }[]>([]);

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    const emojiList = ['❤️', '💖', '🥰', '😍', '✨', '💕', '🧸', '🌸', '🍭'];
    const randomEmoji = emojiList[Math.floor(Math.random() * emojiList.length)];
    
    const x = 'clientX' in e ? e.clientX : e.touches[0].clientX;
    const y = 'clientY' in e ? e.clientY : e.touches[0].clientY;

    const newEmoji = {
      id: Date.now() + Math.random(),
      x: x,
      y: y,
      emoji: randomEmoji
    };

    setEmojis(prev => [...prev, newEmoji]);
    setTimeout(() => {
      setEmojis(prev => prev.filter(em => em.id !== newEmoji.id));
    }, 1500);
  };

  const isFinalSlide = content.id === 6;

  return (
    <div 
      className={`flex flex-col items-center justify-center min-h-[75vh] w-full px-6 text-center select-none transition-all duration-1000 ${isFinalSlide ? 'bg-white/10 rounded-[2.5rem] backdrop-blur-md shadow-2xl border border-white/20' : ''}`}
      onMouseDown={handleInteraction}
      onTouchStart={handleInteraction}
    >
      <AnimatePresence mode="wait">
        {isActive && (
          <motion.div
            key={content.id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center w-full max-w-sm relative z-10"
          >
            <div className={`mb-6 relative ${isFinalSlide ? 'mt-4' : ''}`}>
              <Illustrations type={content.illustration} />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 text-2xl"
              >
                {isFinalSlide ? '✨' : '💖'}
              </motion.div>
            </div>

            <motion.h1 
              animate={{ 
                scale: [1, 1.03, 1],
                textShadow: [
                  "0 0 10px rgba(251,207,232,0.3)",
                  "0 0 20px rgba(251,207,232,0.5)",
                  "0 0 10px rgba(251,207,232,0.3)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className={`text-3xl font-romantic mb-6 soft-glow ${isFinalSlide ? 'text-pink-100' : 'text-amber-900'}`}
            >
              {content.title}
            </motion.h1>

            <div className="space-y-3 min-h-[120px]">
              {content.body.map((line, idx) => (
                <div key={idx} className={`text-lg font-medium leading-relaxed italic ${isFinalSlide ? 'text-pink-50' : 'text-amber-800'}`}>
                  <TypewriterText text={line} delay={0.3 + idx * 0.5} />
                </div>
              ))}
            </div>

            {isFinalSlide && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: 1,
                  y: [0, -8, 0],
                  boxShadow: [
                    "0 4px 6px rgba(244, 114, 182, 0.2)",
                    "0 12px 24px rgba(244, 114, 182, 0.4)",
                    "0 4px 6px rgba(244, 114, 182, 0.2)"
                  ]
                }}
                transition={{ 
                  opacity: { delay: 1.5, duration: 0.5 },
                  y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.stopPropagation(); onSendHug?.(); }}
                className="mt-8 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold py-4 px-10 rounded-full shadow-xl flex items-center gap-2 text-xl border border-white/30"
              >
                Send Big Hug 🤗
                <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>💝</motion.span>
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {emojis.map((em) => (
          <motion.div
            key={em.id}
            initial={{ opacity: 1, scale: 0, x: em.x, y: em.y }}
            animate={{ 
              opacity: 0, 
              scale: [0.5, 1.5, 2], 
              y: em.y - 200, 
              x: em.x + (Math.random() * 100 - 50),
              rotate: Math.random() * 360 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="fixed pointer-events-none text-4xl z-[100]"
            style={{ left: 0, top: 0 }}
          >
            {em.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Slide;
