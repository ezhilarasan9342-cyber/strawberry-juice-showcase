'use client';

import MagneticButton from './MagneticButton';
import SplitTextReveal from './SplitTextReveal';

export default function Footer() {
    return (
        <footer className="relative bg-[#050505] pt-32 pb-12 px-6 md:px-12 lg:px-24 overflow-hidden border-t border-white/10 z-20">
            {/* Background Texture/Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,23,68,0.1)_0%,transparent_50%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
                <div className="w-full flex justify-between items-end mb-24 border-b border-white/10 pb-12 flex-wrap gap-12">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6">
                            Stay Fresh.<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF1744] to-[#FF6B9D]">Stay Pure.</span>
                        </h2>
                        <p className="text-gray-400 font-light max-w-sm mb-8">
                            Join our exclusive newsletter to get early access to new seasonal blends and limited-edition releases.
                        </p>
                        <div className="flex w-full max-w-md">
                            <input
                                type="email"
                                placeholder="ENTER YOUR EMAIL"
                                className="bg-transparent border-b border-white/20 text-white px-0 py-3 w-full focus:outline-none focus:border-[#FF1744] transition-colors placeholder:text-gray-600 font-medium tracking-widest text-sm"
                            />
                            <button className="ml-4 text-sm tracking-widest uppercase font-bold text-[#FF1744] hover:text-white transition-colors">
                                Submit
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-16 md:gap-32 text-right md:text-left">
                        <div className="flex flex-col gap-4">
                            <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-4">Socials</h4>
                            <MagneticButton className="inline-block"><a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a></MagneticButton>
                            <MagneticButton className="inline-block"><a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a></MagneticButton>
                            <MagneticButton className="inline-block"><a href="#" className="text-gray-400 hover:text-white transition-colors">TikTok</a></MagneticButton>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-4">Company</h4>
                            <MagneticButton className="inline-block"><a href="#" className="text-gray-400 hover:text-white transition-colors">Our Story</a></MagneticButton>
                            <MagneticButton className="inline-block"><a href="#" className="text-gray-400 hover:text-white transition-colors">Sustainability</a></MagneticButton>
                            <MagneticButton className="inline-block"><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></MagneticButton>
                        </div>
                    </div>
                </div>

                <div className="w-full relative flex items-center justify-center py-20 overflow-hidden">
                    {/* Big Footer Logo */}
                    <SplitTextReveal
                        text="STRAWBERRY"
                        delay={0}
                        className="text-[14vw] md:text-[16vw] font-black tracking-tighter text-white/5 select-none text-center"
                    />
                </div>

                <div className="w-full flex flex-col md:flex-row justify-between items-center text-gray-600 text-xs font-medium uppercase tracking-widest mt-8 gap-4">
                    <p>© 2026 STRAWBERRY JUICE INC. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
                        <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
