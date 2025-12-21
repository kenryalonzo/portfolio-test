'use client';

import { ReactLenis } from 'lenis/react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    return (
        <ReactLenis
            root
            options={{
                lerp: 0.05,        // Slower = more cinematic (default: 0.1)
                duration: 1.5,     // Inertia duration
                smoothWheel: true,
                wheelMultiplier: 0.8
            }}
        >
            {children}
        </ReactLenis>
    );
}
