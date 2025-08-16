import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollTextAnimationProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down';
  speed?: number;
}

export default function ScrollTextAnimation({ 
  children, 
  className = "",
  direction = 'up',
  speed = 1
}: ScrollTextAnimationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'up' ? [100 * speed, -100 * speed] : [-100 * speed, 100 * speed]
  );

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function VerticalScrollText({ 
  texts, 
  className = "" 
}: { 
  texts: string[], 
  className?: string 
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {texts.map((text, index) => {
        return (
          <motion.div
            key={index}
            className="absolute inset-0 flex items-center justify-center"
            style={{
              y: useTransform(
                scrollYProgress,
                [0, 1],
                [`${index * 120}%`, `${(index - texts.length + 1) * 120}%`]
              )
            }}
          >
            <motion.h2 
              className="text-4xl md:text-6xl lg:text-7xl font-bold gradient-text text-center leading-tight text-balance tracking-wide px-8 py-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ 
                opacity: 1, 
                scale: 1.1,
                filter: "drop-shadow(0 4px 8px rgba(147, 51, 234, 0.3))"
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.6,
                ease: "easeInOut",
                delay: index * 0.1
              }}
              viewport={{ once: false, amount: 0.8 }}
            >
              {text}
            </motion.h2>
          </motion.div>
        );
      })}
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500/20 to-blue-500/20 opacity-50"></div>
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-1 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-50"></div>
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-blue-600/5 to-purple-600/5 rounded-3xl animate-pulse-slow mt-[0px] mb-[0px] pt-[1px] pb-[1px]"></div>
    </div>
  );
}