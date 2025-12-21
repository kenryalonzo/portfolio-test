'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import SequenceCanvas from './SequenceCanvas';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });

  const textOpacity = useTransform(smoothProgress, [0.3, 0.5], [0, 1]);
  const textY = useTransform(smoothProgress, [0.3, 0.5], [20, 0]);

  return (
    <section ref={containerRef} className="relative h-[400vh] w-full bg-[#0A0A0D]" style={{ contain: 'layout' }} aria-label="Hero section">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <SequenceCanvas scrollProgress={smoothProgress} />

        <motion.div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10" style={{ opacity: textOpacity, y: textY }}>
          <h1 className="text-4xl md:text-7xl font-serif text-white/90 tracking-wide text-center px-4 mix-blend-difference">
            I architect digital experiences.
          </h1>
        </motion.div>

        <motion.p className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 text-xs tracking-widest uppercase" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 2 }} aria-hidden="true">
          Scroll to explore
        </motion.p>
      </div>
    </section>
  );
}
