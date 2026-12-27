import React from 'react';

const AnimatedBackground = () => {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#050505]">
            {/* Subtle Moving Auras */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/15 blur-[120px] rounded-full animate-aura-1 mix-blend-screen pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-600/15 blur-[130px] rounded-full animate-aura-2 mix-blend-screen pointer-events-none" />

            {/* Subtle Grid Pattern */}
            <div
                className="absolute inset-0 opacity-[0.18]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
                    backgroundSize: '80px 80px',
                }}
            />

            {/* Surface Vignette */}
            <div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(circle at center, transparent, rgba(5, 5, 5, 0.92))' }}
            />
        </div>
    );
};

export default AnimatedBackground;
