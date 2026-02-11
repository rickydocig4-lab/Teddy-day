
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const FloatingElements: React.FC = () => {
  const elements = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 25 + 10,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 10,
      type: Math.random() > 0.4 ? 'heart' : 'teddy',
      drift: Math.random() * 10 - 5
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Added index 'i' to map to fix the 'Cannot find name i' error below */}
      {elements.map((el, i) => (
        <motion.div
          key={el.id}
          initial={{ y: '110vh', x: `${el.x}vw`, opacity: 0 }}
          animate={{
            y: '-20vh',
            x: [`${el.x}vw`, `${el.x + el.drift}vw`, `${el.x}vw`],
            opacity: [0, 0.8, 0.8, 0],
            rotate: [0, 45, -45, 0]
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "linear"
          }}
          style={{ position: 'absolute' }}
        >
          {el.type === 'heart' ? (
            <Heart 
              size={el.size} 
              fill={i % 2 === 0 ? "#FBCFE8" : "#FDA4AF"} 
              stroke="none" 
              opacity={0.3} 
            />
          ) : (
            <span style={{ fontSize: `${el.size}px`, opacity: 0.2 }}>🧸</span>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingElements;
