import React from 'react';

const AnimatedBackground = () => {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#0a0807]">
            {/* GPU-friendly pre-baked radial auras (no heavy blur-filter repaints on scroll) */}
            <div
                className="absolute -top-24 -left-24 w-[760px] h-[760px] opacity-70 animate-aura-1 will-change-transform"
                style={{
                    background: 'radial-gradient(circle, rgba(212,149,106,0.16) 0%, rgba(212,149,106,0) 70%)',
                }}
            />
            <div
                className="absolute -bottom-24 -right-24 w-[820px] h-[820px] opacity-75 animate-aura-2 will-change-transform"
                style={{
                    background: 'radial-gradient(circle, rgba(75,111,165,0.20) 0%, rgba(75,111,165,0) 70%)',
                }}
            />

            {/* Subtle Warm Cream Grid Pattern */}
            <div
                className="absolute inset-0 opacity-[0.14]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(229,220,197,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(229,220,197,0.10) 1px, transparent 1px)',
                    backgroundSize: '80px 80px',
                }}
            />

            {/* Surface Vignette */}
            <div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(circle at center, transparent, rgba(10, 8, 7, 0.92))' }}
            />
        </div>
    );
};

export default AnimatedBackground;
