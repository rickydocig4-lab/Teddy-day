
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from '../types';
import Illustrations from './Illustrations';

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

  const isSpecialSlide = content.illustration === 'big-teddy';

  return (
    <div 
      className={`flex flex-col items-center justify-center min-h-[80vh] w-full px-8 text-center select-none transition-all duration-1000 ${isSpecialSlide ? 'bg-black/40 rounded-[3rem] backdrop-blur-md shadow-2xl border border-white/5' : ''}`}
      onMouseDown={handleInteraction}
      onTouchStart={handleInteraction}
    >
      <AnimatePresence mode="wait">
        {isActive && (
          <motion.div
            key={content.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center w-full max-w-md relative z-10"
          >
            <div className={`mb-8 relative ${isSpecialSlide ? 'mt-8' : ''}`}>
              <Illustrations type={content.illustration} />
              {/* Contextual Floating Decoration */}
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 text-3xl"
              >
                {isSpecialSlide ? '✨' : '💖'}
              </motion.div>
            </div>

            <motion.h1 
              animate={{ 
                scale: [1, 1.05, 1],
                textShadow: [
                  "0 0 10px rgba(251,207,232,0.3)",
                  "0 0 25px rgba(251,207,232,0.7)",
                  "0 0 10px rgba(251,207,232,0.3)"
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className={`text-4xl font-romantic mb-8 soft-glow ${isSpecialSlide ? 'text-pink-300' : 'text-amber-900'}`}
            >
              {content.title}
            </motion.h1>

            <div className="space-y-4 min-h-[140px]">
              {content.body.map((line, idx) => (
                <div key={idx} className={`text-xl font-medium leading-relaxed italic ${isSpecialSlide ? 'text-pink-100/90' : 'text-amber-800'}`}>
                  <TypewriterText text={line} delay={0.4 + idx * 0.7} />
                </div>
              ))}
            </div>

            {/* Now Slide ID 7 is the Wish slide */}
            {content.id === 7 && (
              <motion.button
                animate={{ 
                  y: [0, -12, 0],
                  boxShadow: [
                    "0 4px 6px rgba(244, 114, 182, 0.2)",
                    "0 15px 30px rgba(244, 114, 182, 0.5)",
                    "0 4px 6px rgba(244, 114, 182, 0.2)"
                  ]
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => { e.stopPropagation(); onSendHug?.(); }}
                className="mt-12 bg-gradient-to-br from-pink-300 to-pink-500 text-white font-bold py-5 px-12 rounded-full shadow-2xl flex items-center gap-3 text-2xl border-2 border-white/20"
              >
                Send Hug 🤗
                <motion.span animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1, repeat: Infinity }}>✨</motion.span>
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Interactive Elements */}
      <AnimatePresence>
        {emojis.map((em) => (
          <motion.div
            key={em.id}
            initial={{ opacity: 1, scale: 0, x: em.x, y: em.y }}
            animate={{ 
              opacity: 0, 
              scale: [0.5, 2, 2.5], 
              y: em.y - 250, 
              x: em.x + (Math.random() * 120 - 60),
              rotate: Math.random() * 720 - 360 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="fixed pointer-events-none text-5xl z-[100]"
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
