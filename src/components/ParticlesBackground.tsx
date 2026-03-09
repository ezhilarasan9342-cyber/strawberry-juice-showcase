'use client';

import { useEffect, useState } from 'react';

const ParticlesBackground = () => {
    const [particles, setParticles] = useState<{ id: number; left: string; size: number; delay: string; duration: string }[]>([]);

    useEffect(() => {
        // Generate particles only on the client side to avoid hydration mismatch
        const newParticles = Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}vw`,
            size: Math.random() * 4 + 2, // 2px to 6px
            delay: `${Math.random() * 10}s`,
            duration: `${Math.random() * 15 + 10}s`, // 10s to 25s
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="particles-container">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        left: p.left,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        animationDelay: p.delay,
                        animationDuration: p.duration,
                    }}
                />
            ))}
        </div>
    );
};

export default ParticlesBackground;
