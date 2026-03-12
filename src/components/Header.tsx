'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import MagneticButton from './MagneticButton';
import AuthModal from './AuthModal';

export default function Header() {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        // Check initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, []);

    return (
        <>
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                className="fixed top-0 left-0 right-0 z-[100] px-6 md:px-12 py-6 flex justify-between items-center mix-blend-difference pointer-events-none"
            >
                <div className="flex items-center gap-2 font-bold tracking-widest text-white text-sm uppercase pointer-events-auto group cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full bg-white group-hover:bg-[#FF1744] transition-colors" />
                    <span>PURE</span>
                    <div className="w-3 h-3 rounded-full bg-white group-hover:scale-110 transition-transform ml-1" />
                </div>

                <nav className="flex items-center gap-6 md:gap-10 pointer-events-auto">
                    <Link href="/order" className="pointer-events-auto">
                        <MagneticButton className="cursor-pointer">
                            <span className="text-xs uppercase tracking-[0.2em] text-gray-300 hover:text-white transition-colors duration-300 font-medium">Order</span>
                        </MagneticButton>
                    </Link>

                    <MagneticButton className="cursor-pointer">
                        <span className="text-xs uppercase tracking-[0.2em] text-gray-300 hover:text-white transition-colors duration-300 font-medium">Shop</span>
                    </MagneticButton>

                    <MagneticButton className="cursor-pointer">
                        <div
                            onClick={() => setIsAuthModalOpen(true)}
                            className="flex items-center gap-2 group"
                        >
                            <User strokeWidth={1.5} className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors duration-300" />
                            <span className="text-xs uppercase tracking-[0.2em] text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                                {user ? 'Profile' : 'Account'}
                            </span>
                        </div>
                    </MagneticButton>

                    <MagneticButton className="cursor-pointer ml-2">
                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/5 transition-all duration-300">
                            <ShoppingBag strokeWidth={1.5} className="w-4 h-4 text-white" />
                        </div>
                    </MagneticButton>
                </nav>
            </motion.header>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onAuthSuccess={() => setIsAuthModalOpen(false)}
            />
        </>
    );
}
