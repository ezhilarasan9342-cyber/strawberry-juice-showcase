'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();

    // Spring physics for buttery smooth progression
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="fixed top-0 right-0 h-full w-2 z-[999] pointer-events-none flex justify-center">
            {/* Premium track line */}
            <div className="absolute top-0 h-full w-[1px] bg-white/5"></div>

            {/* Glowing fill line */}
            <motion.div
                className="absolute top-0 w-[2px] bg-gradient-to-b from-[#FF1744] to-[#FF6B9D] origin-top shadow-[0_0_10px_rgba(255,23,68,0.8)]"
                style={{ height: "100%", scaleY: smoothProgress }}
            />
        </div>
    );
}
