'use client';

import { motion } from 'framer-motion';

export default function ActTransition() {
    return (
        <div className="relative h-screen flex items-center justify-center">
            {/* Breathing vertical line */}
            <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                exit={{ scaleY: 0, opacity: 0 }}
                viewport={{ once: false, margin: "-30%" }}
                transition={{
                    scaleY: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.8 }
                }}
                className="w-px h-32 bg-gradient-to-b from-transparent via-zinc-700 to-transparent origin-center"
            />

            {/* Subtle glow effect */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0, 0.3, 0] }}
                viewport={{ once: false, margin: "-30%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="absolute w-px h-48 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent blur-sm"
            />
        </div>
    );
}
