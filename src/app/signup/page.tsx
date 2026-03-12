'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import ParticleBackground from '@/components/ParticleBackground';

export default function SignUpPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [resendStatus, setResendStatus] = useState('');

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
                emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
        });

        if (error) {
            setError(error.message);
            setLoading(false);
            return;
        }

        if (data.user) {
            setSubmitted(true);
        }

        setLoading(false);
    };

    const handleResend = async () => {
        setResendStatus('Sending...');
        const { error } = await supabase.auth.resend({
            type: 'signup',
            email: email,
        });

        if (error) {
            setResendStatus('Error sending email');
        } else {
            setResendStatus('Email sent!');
        }
    };

    return (
        <main className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#050505] p-4 font-sans">
            <ParticleBackground />

            <div className="relative z-10 w-full max-w-[500px]">
                {/* Soft pink glow behind card */}
                <div className="absolute inset-0 bg-[#FF1744] opacity-[0.08] blur-[80px] rounded-full pointer-events-none" />

                <div className={`
                    w-full bg-white/4 backdrop-blur-[20px] 
                    border border-[rgba(255,107,157,0.2)] 
                    rounded-[24px] p-10 md:p-12
                    transition-all duration-500 ease-out
                    ${submitted ? 'opacity-0 scale-95 pointer-events-none absolute' : 'opacity-100 scale-100'}
                `}>
                    <div className="text-center mb-8">
                        <span className="text-[#FF1744] font-bold tracking-[0.2em] text-sm uppercase block mb-4">
                            STRAWBERRY
                        </span>
                        <h1 className="text-white text-3xl font-bold mb-2">Create your account</h1>
                        <p className="text-white/60 text-[0.95rem]">Join the premium experience</p>
                    </div>

                    <form onSubmit={handleSignUp} className="space-y-4">
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                className="w-full bg-white/6 border border-white/10 rounded-xl px-[18px] py-[14px] text-white placeholder-white/40 focus:outline-none focus:border-[#FF1744] focus:ring-3 focus:ring-[#FF1744]/15 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-white/6 border border-white/10 rounded-xl px-[18px] py-[14px] text-white placeholder-white/40 focus:outline-none focus:border-[#FF1744] focus:ring-3 focus:ring-[#FF1744]/15 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-white/6 border border-white/10 rounded-xl px-[18px] py-[14px] text-white placeholder-white/40 focus:outline-none focus:border-[#FF1744] focus:ring-3 focus:ring-[#FF1744]/15 transition-all"
                            />
                        </div>

                        {error && (
                            <p className="text-[#FF1744] text-sm animate-in fade-in duration-300">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className={`
                                w-full bg-gradient-to-br from-[#FF1744] to-[#FF6B9D] 
                                text-white font-bold py-4 rounded-xl mt-4
                                shadow-[0_0_0_rgba(255,23,68,0)] hover:shadow-[0_0_30px_rgba(255,23,68,0.4)]
                                hover:scale-[1.02] active:scale-[0.98]
                                transition-all duration-300 flex items-center justify-center
                                disabled:opacity-70 disabled:cursor-not-allowed
                            `}
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-white/60 text-sm">
                        Already have an account?{' '}
                        <a href="/login" className="text-[#FF6B9D] hover:underline font-medium transition-colors">
                            Sign in
                        </a>
                    </p>
                </div>

                {/* Confirmation Screen */}
                <div className={`
                    w-full bg-white/4 backdrop-blur-[20px] 
                    border border-[rgba(255,107,157,0.2)] 
                    rounded-[24px] p-10 md:p-12 text-center
                    transition-all duration-500 ease-out delay-100
                    ${submitted ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none absolute inset-0'}
                `}>
                    <div className="relative mb-6 flex justify-center">
                        <div className="absolute inset-0 bg-[#FF1744] opacity-20 blur-2xl rounded-full" />
                        <span className="text-[4rem] relative z-10">📧</span>
                    </div>
                    
                    <h2 className="text-white text-3xl font-bold mb-4">Account Created!</h2>
                    <p className="text-white/60 mb-2">We've sent a confirmation link to</p>
                    <p className="text-[#FF1744] font-bold mb-6">{email}</p>
                    
                    <p className="text-white/60 mb-8 text-sm">
                        Please check your inbox and click the link to verify your account.
                    </p>

                    <div className="h-px bg-white/10 w-full mb-8" />

                    <button
                        onClick={handleResend}
                        className="w-full border border-[rgba(255,107,157,0.3)] text-[#FF6B9D] py-3 rounded-xl hover:bg-[#FF6B9D]/5 transition-all font-medium mb-4"
                    >
                        {resendStatus || 'Resend confirmation email'}
                    </button>

                    <p className="text-white/30 text-xs">
                        Check your spam folder if you don't see it
                    </p>
                </div>
            </div>
        </main>
    );
}
