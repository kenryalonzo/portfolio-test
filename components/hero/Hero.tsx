'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import SequenceCanvas from './SequenceCanvas';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth out the scroll progress for cinematic feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });

  // Text opacity logic based on scroll (Frames 60-100)
  // Frame 60/200 = 0.3, Frame 100/200 = 0.5
  const textOpacity = useTransform(smoothProgress, [0.3, 0.5], [0, 1]);
  const textY = useTransform(smoothProgress, [0.3, 0.5], [20, 0]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-[#0B0B0E]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* The Cinematic Canvas */}
        <SequenceCanvas scrollProgress={smoothProgress} />

        {/* The Overlay Text */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h1 className="text-4xl md:text-7xl font-serif text-white/90 tracking-wide text-center px-4 mix-blend-difference">
            I architect digital experiences.
          </h1>
        </motion.div>

        {/* Optional: Scroll indicator for first load */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 text-xs tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 2 }}
        >
          Scroll to explore
        </motion.div>
      </div>
    </div>
  );
}
