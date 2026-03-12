'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const MagneticButton = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
        const { clientX, clientY } = e;
        if (!buttonRef.current) return;

        // Get button dimensions
        const { height, width, left, top } = buttonRef.current.getBoundingClientRect();

        // Calculate distance from center (magnetic pull)
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);

        setPosition({ x: middleX * 0.3, y: middleY * 0.3 }); // Dampen the pull
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    return (
        <motion.button
            ref={buttonRef}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative group overflow-hidden ${className}`}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out z-0" />
            <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-10 bg-[conic-gradient(from_90deg_at_50%_50%,#FF1744_0%,transparent_50%,#FF6B9D_100%)] opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-xl z-[-1]"
            />
            {children}
        </motion.button>
    );
};

export default MagneticButton;
