'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, ShoppingCart, Check, Star, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import ParticleBackground from '@/components/ParticleBackground';
import Footer from '@/components/Footer';
import OrderTracking from '@/components/OrderTracking';

const FLAVORS = [
    { id: 'og', name: 'Original Crimson', color: '#FF1744', description: 'Pure sun-ripened strawberry essence.' },
    { id: 'blush', name: 'Velvet Blush', color: '#FF6B9D', description: 'Infused with hint of rose and vanilla.' },
    { id: 'ruby', name: 'Ruby Nectar', color: '#D32F2F', description: 'Deep, concentrated wild berry profile.' },
];


const ORDER_HISTORY = [
    { id: 'ORD-8821', date: '2026-03-10', items: ['Original Crimson x2'], price: 58.00, status: 'Delivered', flavor: 'Original Crimson' },
    { id: 'ORD-7742', date: '2026-03-05', items: ['Velvet Blush x1', 'Ruby Nectar x1'], price: 58.00, status: 'In Transit', flavor: 'Velvet Blush' },
];

export default function OrderPage() {
    const [selectedFlavor, setSelectedFlavor] = useState(FLAVORS[0]);
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);
    const [trackingOrder, setTrackingOrder] = useState<any>(null);

    const totalPrice = (quantity * 29).toFixed(2);

    const handleAddToCart = () => {
        setIsAdding(true);
        setTimeout(() => setIsAdding(false), 2000);
    };

    return (
        <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#FF1744] selection:text-white pt-32 pb-20 relative">
            <ParticleBackground />
            
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                {/* Visual Showcase Section */}
                <div className="relative group flex items-center justify-center lg:h-[700px]">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative z-10"
                    >
                        {/* Immersive Glow Effect */}
                        <div 
                            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[400px] w-full filter blur-[100px] opacity-20 rounded-full transition-colors duration-500"
                            style={{ backgroundColor: selectedFlavor.color }}
                        />
                        
                        {/* Product Image Placeholder (Using Emoji but intended for high-res bottle) */}
                        <motion.div 
                            key={selectedFlavor.id}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="relative z-20 w-[300px] h-[500px] md:w-[400px] md:h-[650px] flex justify-center drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                        >
                            <Image
                                src="/juice.png"
                                alt="Premium Strawberry Juice"
                                fill
                                className="object-contain"
                                priority
                            />
                        </motion.div>
                    </motion.div>

                    {/* Quality Badges */}
                    <div className="absolute bottom-0 left-0 flex gap-4 md:gap-8 overflow-x-auto pb-4 no-scrollbar">
                        {[
                            { icon: <ShieldCheck className="w-5 h-5" />, label: "Certified Organic" },
                            { icon: <Zap className="w-5 h-5" />, label: "Cold Pressed" },
                            { icon: <Star className="w-5 h-5" />, label: "Award Winning" }
                        ].map((badge, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 whitespace-nowrap"
                            >
                                <span className="text-[#FF1744]">{badge.icon}</span>
                                <span className="text-xs uppercase tracking-widest font-bold">{badge.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Configuration Section */}
                <div className="flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-[#FF1744] font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
                            Limited Extraction
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
                            The Pure <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Statement.</span>
                        </h1>
                        <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-lg mb-12 font-light">
                            Crafted from the highest grade strawberries found in the alpine valleys. 
                            Unprocessed. Unfiltered. Unmatched.
                        </p>

                        {/* Flavor Selection */}
                        <div className="mb-12">
                            <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-white/40">Select Essence</h3>
                            <div className="flex gap-4">
                                {FLAVORS.map(flavor => (
                                    <button
                                        key={flavor.id}
                                        onClick={() => setSelectedFlavor(flavor)}
                                        className={`
                                            group relative p-1 rounded-2xl transition-all duration-300
                                            ${selectedFlavor.id === flavor.id ? 'bg-gradient-to-br scale-105' : 'bg-transparent border border-white/10'}
                                        `}
                                        style={{ backgroundImage: selectedFlavor.id === flavor.id ? `linear-gradient(135deg, ${flavor.color}, ${flavor.color}66)` : 'none' }}
                                    >
                                        <div className="bg-[#0c0c0c] rounded-[calc(1rem-1px)] p-6 w-full h-full flex flex-col items-center gap-3">
                                            <div 
                                                className="w-4 h-4 rounded-full" 
                                                style={{ backgroundColor: flavor.color, boxShadow: `0 0 15px ${flavor.color}` }} 
                                            />
                                            <span className="text-[10px] uppercase font-bold tracking-widest whitespace-nowrap">
                                                {flavor.id === 'og' ? 'Original' : flavor.id === 'blush' ? 'Blush' : 'Ruby'}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                            <p className="mt-6 text-[#FF1744] font-medium text-sm animate-in fade-in slide-in-from-left-2 transition-all">
                                {selectedFlavor.description}
                            </p>
                        </div>

                        {/* Quantity & Price */}
                        <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
                            <div className="flex items-center gap-8 bg-white/5 border border-white/10 rounded-2xl p-2 px-8">
                                <button 
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-4 text-white/40 hover:text-white transition-colors"
                                >
                                    <Minus className="w-5 h-5" />
                                </button>
                                <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                                <button 
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="p-4 text-white/40 hover:text-white transition-colors"
                                >
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>
                            
                            <div className="flex flex-col">
                                <span className="text-white/40 text-xs uppercase tracking-widest mb-1">Total Estate Value</span>
                                <span className="text-4xl font-bold tracking-tight">${totalPrice}</span>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="flex flex-col sm:flex-row gap-6">
                            <button
                                onClick={handleAddToCart}
                                disabled={isAdding}
                                className={`
                                    flex-1 relative overflow-hidden rounded-2xl py-6 font-bold tracking-[0.2em] uppercase text-sm
                                    transition-all duration-500 transform active:scale-95
                                    ${isAdding 
                                        ? 'bg-green-500 scale-100' 
                                        : 'bg-white text-black hover:bg-[#FF1744] hover:text-white shadow-[0_20px_40px_rgba(255,255,255,0.05)]'
                                    }
                                `}
                            >
                                <div className="relative z-10 flex items-center justify-center gap-3">
                                    {isAdding ? (
                                        <>
                                            <Check className="w-5 h-5" />
                                            <span>Reserved</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingCart className="w-5 h-5" />
                                            <span>Confirm Reservation</span>
                                        </>
                                    )}
                                </div>
                            </button>
                            
                            <button className="px-10 py-6 border border-white/10 rounded-2xl hover:bg-white/5 transition-all font-bold tracking-widest uppercase text-xs">
                                View Full Specs
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Order History Section */}
            <div className="max-w-7xl mx-auto px-6 mt-40 relative z-10">
                <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-8">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight mb-2">Vault Archives</h2>
                        <p className="text-white/40 text-sm uppercase tracking-widest font-medium">Your Acquisition History</p>
                    </div>
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/20">
                        <ShoppingCart className="w-5 h-5" />
                    </div>
                </div>

                <div className="grid gap-6">
                    {ORDER_HISTORY.map((order) => (
                        <motion.div 
                            key={order.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onClick={() => setTrackingOrder(order)}
                            className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between group hover:border-[#FF1744]/30 transition-all duration-500 cursor-pointer active:scale-[0.98]"
                        >
                            <div className="flex items-center gap-6 mb-6 md:mb-0">
                                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-2xl group-hover:bg-[#FF1744]/10 group-hover:border-[#FF1744]/30 transition-all duration-500">
                                    🍓
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-sm font-bold tracking-widest text-[#FF1744] uppercase">{order.id}</span>
                                        <span className="w-1 h-1 rounded-full bg-white/20" />
                                        <span className="text-white/40 text-xs">{order.date}</span>
                                    </div>
                                    <h4 className="text-xl font-bold group-hover:text-white transition-colors">{order.items.join(', ')}</h4>
                                    <p className="text-[10px] uppercase tracking-widest text-white/20 mt-1 font-black group-hover:text-[#FF1744]/60 transition-colors">Click to Track</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-12 w-full md:w-auto justify-between md:justify-end">
                                <div className="text-right">
                                    <span className="block text-white/40 text-[10px] uppercase tracking-widest mb-1">Estate Value</span>
                                    <span className="text-2xl font-bold tracking-tight">${order.price.toFixed(2)}</span>
                                </div>
                                <div className={`px-4 py-2 rounded-full border transition-all duration-500 ${order.status === 'Delivered' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-[#FF1744]/10 border-[#FF1744]/20 text-[#FF1744]'}`}>
                                    <span className="text-[10px] font-black uppercase tracking-widest">{order.status}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <OrderTracking 
                isOpen={!!trackingOrder} 
                onClose={() => setTrackingOrder(null)} 
                orderId={trackingOrder?.id}
                flavor={trackingOrder?.flavor}
            />

            {/* Background Grid Accent */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:100px_100px]" />

            <div className="mt-40">
                <Footer />
            </div>
        </main>
    );
}
