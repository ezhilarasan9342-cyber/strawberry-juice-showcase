'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Droplets, FlaskConical, Truck, CheckCircle2, Loader2, Gauge } from 'lucide-react';

interface OrderTrackingProps {
    isOpen: boolean;
    onClose: () => void;
    orderId: string;
    flavor: string;
}

const STAGES = [
    { 
        id: 'extraction', 
        label: 'Pure Extraction', 
        description: 'Alpine strawberries undergoing cold-press extraction.',
        icon: <Droplets className="w-6 h-6" />,
        color: '#FF1744'
    },
    { 
        id: 'bottling', 
        label: 'Aseptic Bottling', 
        description: 'Sealing the essence in our signature glass carafes.',
        icon: <FlaskConical className="w-6 h-6" />,
        color: '#FF6B9D'
    },
    { 
        id: 'transport', 
        label: 'Elite Transport', 
        description: 'Climate-controlled transit to your location.',
        icon: <Truck className="w-6 h-6" />,
        color: '#FFFFFF'
    }
];

export default function OrderTracking({ isOpen, onClose, orderId, flavor }: OrderTrackingProps) {
    const currentStageIndex = 1; // Mocking "Bottling" as active stage

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[1000] flex items-center justify-center px-4 md:px-0"
                >
                    {/* Backdrop */}
                    <div 
                        onClick={onClose}
                        className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl" 
                    />

                    {/* Content */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-2xl bg-[#0c0c0c] border border-white/10 rounded-[40px] p-8 md:p-12 overflow-hidden shadow-2xl"
                    >
                        {/* Ambient Glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF1744]/10 blur-[100px] rounded-full -mr-32 -mt-32" />
                        
                        <button 
                            onClick={onClose}
                            className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-12 h-12 rounded-2xl bg-[#FF1744]/10 flex items-center justify-center border border-[#FF1744]/20">
                                    <Gauge className="text-[#FF1744] w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold tracking-tight">Live Acquisition Tracking</h2>
                                    <p className="text-white/40 text-sm font-medium uppercase tracking-[0.2em]">{orderId} — {flavor}</p>
                                </div>
                            </div>

                            {/* Tracking Timeline */}
                            <div className="space-y-12 relative pb-4">
                                {/* Vertical Progress Line */}
                                <div className="absolute left-[27px] top-6 bottom-6 w-[2px] bg-white/5" />
                                <div 
                                    className="absolute left-[27px] top-6 w-[2px] bg-[#FF1744] transition-all duration-1000" 
                                    style={{ height: `${(currentStageIndex / (STAGES.length - 1)) * 100}%` }}
                                />

                                {STAGES.map((stage, index) => {
                                    const isCompleted = index < currentStageIndex;
                                    const isActive = index === currentStageIndex;
                                    
                                    return (
                                        <motion.div 
                                            key={stage.id}
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: index * 0.15 }}
                                            className="flex gap-8 group"
                                        >
                                            <div className="relative z-10">
                                                <div 
                                                    className={`
                                                        w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-500
                                                        ${isCompleted ? 'bg-[#FF1744] border-[#FF1744] shadow-[0_0_20px_rgba(255,23,68,0.4)]' : 
                                                          isActive ? 'bg-[#0c0c0c] border-[#FF1744] shadow-[0_0_15px_rgba(255,23,68,0.2)]' : 
                                                          'bg-[#0c0c0c] border-white/10'}
                                                    `}
                                                >
                                                    {isCompleted ? <CheckCircle2 className="w-6 h-6 text-white" /> : 
                                                     isActive ? <Loader2 className="w-6 h-6 text-[#FF1744] animate-spin" /> : 
                                                     <div className="opacity-40">{stage.icon}</div>}
                                                </div>
                                            </div>

                                            <div className="flex-1 pt-1">
                                                <h3 className={`text-lg font-bold mb-1 ${isActive ? 'text-white' : isCompleted ? 'text-white/80' : 'text-white/30'}`}>
                                                    {stage.label}
                                                </h3>
                                                <p className={`text-sm leading-relaxed max-w-sm ${isActive ? 'text-white/60' : 'text-white/20'}`}>
                                                    {stage.description}
                                                </p>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                                        <Truck className="w-4 h-4 text-white/40" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Estimated Arrival</p>
                                        <p className="font-bold text-sm uppercase">Priority 24h Window</p>
                                    </div>
                                </div>
                                <button className="w-full md:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-bold tracking-[0.2em] uppercase transition-all">
                                    View Digital Manifest
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
