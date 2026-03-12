'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import MagneticButton from './MagneticButton';
import Link from 'next/link';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAuthSuccess: () => void;
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess }: AuthModalProps) {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            if (isSignUp) {
                const { error: signUpError } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: name,
                        }
                    }
                });
                if (signUpError) throw signUpError;
                // Auto-succcess on sign up if confirm email is off, otherwise notify
                onAuthSuccess();
            } else {
                const { error: signInError } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (signInError) throw signInError;
                onAuthSuccess();
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[1000] flex items-center justify-center px-4"
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#050505]/80 backdrop-blur-xl"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="relative w-full max-w-[440px] bg-[#0c0c0c] border border-[#222] rounded-[32px] p-10 overflow-hidden shadow-2xl"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="text-center mb-8 mt-2">
                            <h2 className="text-[28px] font-bold text-white tracking-tight mb-2">
                                {isSignUp ? 'Join the Exclusive' : 'Welcome Back'}
                            </h2>
                            <p className="text-[#888] text-[15px]">
                                {isSignUp ? 'Experience the ultimate strawberry journey.' : 'Access your premium profile.'}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 relative z-10 block">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                    <Mail className="w-[18px] h-[18px] text-[#A0B0CB]" strokeWidth={1.5} />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-[#E8F0FE] rounded-2xl py-[18px] pl-12 pr-6 text-black text-[15px] focus:outline-none focus:ring-2 focus:ring-white/20 transition-all placeholder:text-[#A0B0CB]"
                                    placeholder={!email ? (isSignUp ? "imdhiraajsarkar@gmail.com" : "imdhiraajsarkar@gmail.com") : ""}
                                />
                            </div>

                            <div className="relative pt-2">
                                <div className="absolute inset-y-0 top-2 left-0 pl-5 flex items-center pointer-events-none">
                                    <Lock className="w-[18px] h-[18px] text-[#A0B0CB]" strokeWidth={1.5} />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-[#E8F0FE] rounded-2xl py-[18px] pl-12 pr-6 text-black text-[15px] focus:outline-none focus:ring-2 focus:ring-white/20 transition-all placeholder:text-[#A0B0CB]"
                                    placeholder={!password ? "••••••••" : ""}
                                />
                            </div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="text-[#FF1744] text-sm font-medium text-center bg-[#FF1744]/10 py-3 rounded-xl border border-[#FF1744]/20 !mt-6"
                                >
                                    {error}
                                </motion.div>
                            )}

                            <div className="pt-4">
                                <button type="submit" className="w-full rounded-[20px] bg-[#FF1744] text-white font-bold tracking-[0.1em] uppercase py-[18px] shadow-[0_8px_20px_rgba(255,23,68,0.3)] hover:shadow-[0_8px_30px_rgba(255,23,68,0.5)] transition-all hover:bg-[#ff204d]">
                                    <div className="flex items-center justify-center w-full">
                                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span className="text-[14px]">{isSignUp ? 'SIGN UP' : 'SIGN IN'}</span>}
                                    </div>
                                </button>
                            </div>
                        </form>

                        <div className="mt-8 text-center text-[13px] text-[#888]">
                            {isSignUp ? (
                                <span>
                                    Already have an account?{' '}
                                    <button onClick={() => { setIsSignUp(false); setError(null); }} className="text-white font-medium hover:underline">
                                        Sign In
                                    </button>
                                </span>
                            ) : (
                                <div className="space-y-3">
                                    <p>
                                        Don't have an account?{' '}
                                        <button onClick={() => { setIsSignUp(true); setError(null); }} className="text-white font-medium hover:underline">
                                            Sign Up
                                        </button>
                                    </p>
                                    <div className="pt-2 border-t border-white/5">
                                        <Link 
                                            href="/signup" 
                                            onClick={onClose}
                                            className="text-[#FF1744] font-bold tracking-[0.05em] hover:text-[#ff204d] transition-colors flex items-center justify-center gap-1 group"
                                        >
                                            Experience Premium Sign Up
                                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
