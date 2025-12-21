'use client';

import { motion } from 'framer-motion';

export default function FadeToBlack() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 2, ease: "easeIn" }}
            className="relative h-screen w-full bg-gradient-to-b from-[#0A0A0D] via-black to-black flex items-end justify-center pb-16"
        >
            {/* Optional: "End of transmission" message */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0, 0.3, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 3, delay: 1 }}
                className="text-xs text-zinc-800 tracking-[0.3em] uppercase font-mono"
            >
                — End of Transmission —
            </motion.div>
        </motion.div>
    );
}
