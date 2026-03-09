'use client';

import { motion } from 'framer-motion';

interface PreloaderProps {
    loadPercentage: number;
    isReady: boolean;
}

const Preloader = ({ loadPercentage, isReady }: PreloaderProps) => {
    return (
        <motion.div
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] overflow-hidden ${isReady ? 'pointer-events-none' : ''}`}
            initial={{ y: 0 }}
            animate={{ y: isReady ? '-100vh' : 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
        >
            <div className="w-80 relative z-10">
                <div className="flex justify-between mb-3 text-white overflow-hidden">
                    <motion.span
                        className="text-sm font-medium tracking-[0.3em] uppercase"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        Cold Pressing
                    </motion.span>
                    <motion.span
                        className="text-sm font-bold text-[#FF1744]"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                    >
                        {loadPercentage}%
                    </motion.span>
                </div>

                {/* Progress bar container */}
                <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-[#FF1744] to-[#FF6B9D] rounded-full shadow-[0_0_15px_rgba(255,23,68,0.8)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${loadPercentage}%` }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    />
                </div>
            </div>

            {/* Background logo / text that is huge behind the loader */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
                <h1 className="text-[15vw] md:text-[10vw] font-bold text-white whitespace-nowrap tracking-tighter mix-blend-overlay">
                    STRAWBERRY
                </h1>
            </div>
        </motion.div>
    );
};

export default Preloader;
