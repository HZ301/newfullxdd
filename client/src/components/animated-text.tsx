import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const textOptions = [
  'Transform Your Business',
  'Scale Your Growth', 
  'Boost Your Revenue',
  'Dominate Your Market',
  'Automate Your Success'
];

export default function AnimatedText({ className = "" }: { className?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % textOptions.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="block text-center text-balance tracking-wide"
        >
          {textOptions[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
