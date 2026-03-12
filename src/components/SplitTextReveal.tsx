'use client';

import { motion, Variants } from 'framer-motion';

interface SplitTextRevealProps {
    text: string;
    className?: string;
    delay?: number;
}

const SplitTextReveal = ({ text, className = '', delay = 0 }: SplitTextRevealProps) => {
    // Split text by space for words
    const words = text.split(' ');

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: () => ({
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: delay * 0.1
            },
        }),
    };

    const child: Variants = {
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            filter: "blur(0px)",
            transition: {
                type: "spring",
                damping: 18,
                stiffness: 80,
            },
        },
        hidden: {
            opacity: 0,
            y: 60,
            scale: 0.9,
            rotateX: -60,
            filter: "blur(10px)",
            transition: {
                type: "spring",
                damping: 18,
                stiffness: 80,
            },
        },
    };

    return (
        <motion.div
            className={`flex flex-wrap ${className}`}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            style={{ perspective: 1000 }} // Support for 3D rotateX
        >
            {words.map((word, index) => (
                <motion.span
                    variants={child}
                    className="mr-[0.25em] inline-block"
                    key={index}
                >
                    {word}
                </motion.span>
            ))}
        </motion.div>
    );
};

export default SplitTextReveal;
