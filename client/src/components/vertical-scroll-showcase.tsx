import { VerticalScrollText } from './scroll-text-animation';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const scrollTexts = [
  "Transform Your Business",
  "Scale Digital Growth", 
  "Boost Revenue Streams",
  "Dominate Your Market",
  "Automate Your Success",
  "Build Your Brand",
  "Drive More Sales",
  "Multiply Your Impact",
  "Accelerate Growth",
  "Maximize ROI"
];

export default function VerticalScrollShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={ref} className="relative py-32 bg-gradient-to-br from-purple-50 to-blue-50 overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 opacity-10"
      >
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-400 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-400 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-green-400 rounded-full blur-xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </motion.div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          style={{ y: textY }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-wide text-center">
            Ready to Elevate Your Business?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance leading-relaxed text-center">
            Watch as your business transforms with our comprehensive digital solutions
          </p>
        </motion.div>
        
        <div className="relative h-96 flex items-center justify-center mb-16">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-blue-600/5 rounded-3xl"></div>
          <VerticalScrollText 
            texts={scrollTexts}
            className="h-40 w-full max-w-5xl relative z-10"
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xl font-semibold text-gray-700 mb-8 tracking-wider text-center">
            Scroll down to see the magic happen ✨
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <h3 className="text-3xl font-bold text-purple-600 mb-3 text-center">500+</h3>
              <p className="text-gray-600 font-medium text-center">Happy Clients</p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <h3 className="text-3xl font-bold text-blue-600 mb-3 text-center">60+ Cr</h3>
              <p className="text-gray-600 font-medium text-center">Revenue Generated</p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <h3 className="text-3xl font-bold text-green-600 mb-3 text-center">5+ Years</h3>
              <p className="text-gray-600 font-medium text-center">Experience</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}