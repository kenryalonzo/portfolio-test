'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';

export default function ScrollIndicator() {
    const controls = useAnimation();

    useEffect(() => {
        // Sequence: appear → pulse → fade out after 3s
        const sequence = async () => {
            // Initial appear
            await controls.start({
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }
            });

            // Pulse for 2 seconds
            await controls.start({
                y: [0, 8, 0],
                transition: {
                    duration: 1.5,
                    repeat: 1,
                    ease: "easeInOut"
                }
            });

            // Fade out
            await controls.start({
                opacity: 0,
                y: -10,
                transition: { duration: 0.6, ease: "easeOut" }
            });
        };

        sequence();
    }, [controls]);

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={controls}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
            <div className="flex flex-col items-center gap-2">
                {/* Text label */}
                <span className="text-xs text-zinc-500 tracking-[0.2em] uppercase font-mono">
                    Scroll
                </span>

                {/* Animated line */}
                <div className="relative w-px h-16 bg-gradient-to-b from-zinc-700 via-zinc-600 to-transparent">
                    {/* Animated dot that travels down */}
                    <motion.div
                        animate={{
                            y: [0, 48, 0],
                            opacity: [0.8, 0.3, 0.8]
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(0,217,255,0.6)]"
                    />
                </div>
            </div>
        </motion.div>
    );
}
