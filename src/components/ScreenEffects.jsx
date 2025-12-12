import React from 'react';

// High-frequency noise for static snow
const STATIC_NOISE_TEXTURE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`;

const ScreenEffects = () => {
    return (
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden rounded-[1rem]">

            {/* Static Noise - Subtle Texture */}
            <div
                className="absolute inset-0 z-10 opacity-[0.03] animate-static-noise mix-blend-overlay"
                style={{
                    backgroundImage: STATIC_NOISE_TEXTURE,
                    backgroundSize: '200px 200px'
                }}
            />

            {/* Rolling Scanline (Hum Bar) - Restored with low opacity */}
            <div
                className="absolute inset-0 z-15 bg-gradient-to-b from-transparent via-black/10 to-transparent h-[20%] w-full animate-scan opacity-20 pointer-events-none"
                style={{ animationDuration: '8s' }}
            />

            {/* Scanlines - Pure Dark Lines */}
            <div
                className="absolute inset-0 z-20 opacity-40 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.8) 50%)',
                    backgroundSize: '100% 4px'
                }}
            />

            {/* Vignette - Dark Corners */}
            <div
                className="absolute inset-0 z-30 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle at center, transparent 60%, rgba(0,0,0,0.6) 90%, rgba(0,0,0,0.9) 100%)',
                    boxShadow: 'inset 0 0 50px rgba(0,0,0,0.9)'
                }}
            />

            {/* Tube Curvature Highlight (Glass Reflection at edges) */}
            <div className="absolute inset-0 z-30 rounded-[1rem] shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] pointer-events-none"></div>

            {/* Horizontal Noise / Tracking Artifacts (Subtle) */}
            <div className="absolute inset-0 z-50 opacity-[0.02] animate-tracking-noise pointer-events-none bg-black"></div>
        </div>
    );
};

export default ScreenEffects;
