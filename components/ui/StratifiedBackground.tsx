'use client';

export default function StratifiedBackground() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            {/* Base: Slightly blue-tinted black */}
            <div className="absolute inset-0 bg-[#0A0A0D]" />

            {/* Layer 1: Radial gradient from center (very subtle) */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(74, 158, 255, 0.15) 0%, transparent 70%)'
                }}
            />

            {/* Layer 2: Film grain texture */}
            <div
                className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
                style={{
                    backgroundImage: 'url("https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png")',
                    backgroundSize: '200px 200px'
                }}
            />

            {/* Layer 3: Horizontal scan lines (CRT effect) */}
            <div
                className="absolute inset-0 opacity-[0.01]"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.03) 2px, rgba(255, 255, 255, 0.03) 4px)'
                }}
            />
        </div>
    );
}
