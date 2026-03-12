'use client';

import { motion } from 'framer-motion';

interface MarqueeProps {
    items: string[];
}

export default function Marquee({ items }: MarqueeProps) {
    // Duplicate items to ensure seamless endless scrolling
    const duplicatedItems = [...items, ...items, ...items, ...items];

    return (
        <section className="relative w-full py-16 overflow-hidden bg-[#FF1744] flex items-center border-y border-white/10 z-20">
            {/* Dark gradient fade on edges */}
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none mix-blend-multiply opacity-50"></div>
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none mix-blend-multiply opacity-50"></div>

            <motion.div
                className="flex whitespace-nowrap items-center flex-nowrap"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                    ease: "linear",
                    duration: 30, // Slow, premium scroll speed
                    repeat: Infinity,
                }}
            >
                {duplicatedItems.map((item, idx) => (
                    <div key={idx} className="flex items-center">
                        <span className="text-4xl md:text-6xl font-black text-white px-12 uppercase tracking-tighter mix-blend-plus-lighter">
                            {item}
                        </span>
                        <span className="text-white/40 text-2xl mx-4">•</span>
                    </div>
                ))}
            </motion.div>
        </section>
    );
}
