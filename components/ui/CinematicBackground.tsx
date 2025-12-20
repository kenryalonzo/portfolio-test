'use client';

import { motion } from 'framer-motion';

export default function CinematicBackground() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0B0B0E]">

            {/* Grain Overlay - Texture */}
            <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay z-20"
                style={{ backgroundImage: 'url("https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png")' }}>
            </div>

            {/* Holo/Neon Atmosphere */}
            <div className="absolute inset-0 z-10 blur-[100px] opacity-40">
                {/* Primary Blue Glow (Top Left) */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 100, 0],
                        y: [0, 50, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-blue-900/40 rounded-full mix-blend-screen"
                />

                {/* Ambient Purple/Neon (Center Right) */}
                <motion.div
                    animate={{
                        scale: [1.1, 1, 1.1],
                        x: [0, -50, 0],
                        y: [0, 100, 0],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute top-[40%] -right-[20%] w-[60vw] h-[60vw] bg-indigo-900/30 rounded-full mix-blend-screen"
                />

                {/* Warm Amber Accent (Bottom Left) */}
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, 30, 0],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 5 }}
                    className="absolute -bottom-[20%] left-[20%] w-[50vw] h-[50vw] bg-amber-900/20 rounded-full mix-blend-screen"
                />
            </div>

            {/* Subtle Grid (Optional Tech feel) */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)] z-10 opacity-20" />

        </div>
    );
}
