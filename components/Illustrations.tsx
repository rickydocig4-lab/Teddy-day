
import React from 'react';
import { Heart, Globe } from 'lucide-react';
import { IllustrationType } from '../types.ts';
import { motion } from 'framer-motion';

interface IllustrationProps {
  type: IllustrationType;
}

const TeddyIcon = () => (
  <div className="relative flex items-center justify-center">
    <motion.div
      animate={{ 
        scale: [1, 1.1, 0.95, 1.08, 1],
        rotate: [0, 3, -3, 2, 0],
      }}
      transition={{ 
        duration: 5, 
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="text-9xl filter drop-shadow-2xl"
    >
      🧸
    </motion.div>
    <motion.div
      initial={{ scale: 0 }}
      animate={{ 
        scale: [0, 1.4, 0], 
        y: [-15, -75],
        opacity: [0, 1, 0]
      }}
      transition={{ duration: 3, repeat: Infinity, delay: 0.8 }}
      className="absolute top-0 right-0 text-4xl"
    >
      💖
    </motion.div>
  </div>
);

const Illustrations: React.FC<IllustrationProps> = ({ type }) => {
  switch (type) {
    case 'teddy':
      return <TeddyIcon />;
    case 'heart':
      return (
        <div className="relative">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              filter: ["drop-shadow(0 0 10px rgba(249,168,212,0.4))", "drop-shadow(0 0 30px rgba(249,168,212,0.8))", "drop-shadow(0 0 10px rgba(249,168,212,0.4))"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart size={120} fill="#FBCFE8" stroke="#F9A8D4" strokeWidth={1} />
          </motion.div>
          <motion.div
            animate={{ scale: [0.7, 1.3, 0.7], rotate: [0, 15, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -right-6 text-5xl"
          >
            🥰
          </motion.div>
        </div>
      );
    case 'hug':
      return (
        <div className="relative">
          <motion.div
             animate={{ 
               scale: [1, 1.15, 1],
               rotate: [-8, 8, -8] 
             }}
             transition={{ duration: 3, repeat: Infinity }}
             className="text-9xl"
          >
            🤗
          </motion.div>
          <motion.div 
            animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
            className="absolute -bottom-4 -left-4 text-4xl"
          >
            🧸
          </motion.div>
        </div>
      );
    case 'blush':
      return (
        <div className="relative">
          <motion.div
             animate={{ 
               scale: [1, 1.1, 1],
               x: [-3, 3, -3] 
             }}
             transition={{ duration: 0.8, repeat: Infinity }}
             className="text-9xl"
          >
            😳
          </motion.div>
          <motion.div 
            animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute top-0 right-0 text-4xl"
          >
            🙈
          </motion.div>
        </div>
      );
    case 'world':
      return (
        <div className="relative flex flex-col items-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            <Globe size={110} strokeWidth={1.5} color="#F9A8D4" />
          </motion.div>
          <div className="flex gap-6 mt-6">
             <motion.span animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }} className="text-5xl">🧸</motion.span>
             <motion.span animate={{ scale: [1, 1.4, 1] }} transition={{ repeat: Infinity, duration: 1.8 }} className="text-5xl">❤️</motion.span>
             <motion.span animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.6 }} className="text-5xl">👩‍❤️‍👨</motion.span>
          </div>
        </div>
      );
    case 'big-teddy':
      return (
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            y: [0, -15, 0],
            rotate: [0, 1, -1, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          whileTap={{ scale: 0.85, rotate: [0, -8, 8, 0], transition: { duration: 0.2 } }}
          className="text-[10rem] sm:text-[14rem] cursor-pointer filter drop-shadow-[0_0_60px_rgba(251,207,232,0.4)] relative"
        >
          🧸
          <motion.div
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 flex items-center justify-center -z-10 text-pink-300/20"
          >
            <Heart size={300} fill="currentColor" />
          </motion.div>
        </motion.div>
      );
    default:
      return <div className="text-8xl">🧸</div>;
  }
};

export default Illustrations;
