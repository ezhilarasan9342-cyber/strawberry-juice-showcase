'use client';

import CanvasAnimation from '@/components/CanvasAnimation';
import FadeInSection from '@/components/FadeInSection';
import SplitTextReveal from '@/components/SplitTextReveal';
import MagneticButton from '@/components/MagneticButton';
import Tilt from 'react-parallax-tilt';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Droplet, LeafyGreen } from 'lucide-react';
import { useRef } from 'react';
import Footer from '@/components/Footer';

export default function Home() {
  const storyRef = useRef<HTMLElement>(null);

  // Parallax for Story Orb
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [-200, 200]);

  return (
    <main className="relative min-h-screen bg-[#050505] overflow-hidden">

      {/* HERO SECTION */}
      {/* CanvasAnimation handles its own pinning and 4000px height inside */}
      <CanvasAnimation />

      {/* Hero Tagline overlay */}
      <div className="absolute top-0 right-0 left-0 h-screen pointer-events-none z-[5] flex flex-col items-center justify-end pb-32">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-12 uppercase mix-blend-difference flex">
          <SplitTextReveal text="Pure." delay={8} className="text-white drop-shadow-[0_0_20px_rgba(255,23,68,0.5)]" />
          <SplitTextReveal text="Fresh." delay={12} className="text-[#FF1744] drop-shadow-[0_0_30px_rgba(255,23,68,0.8)] mx-4 md:mx-6" />
          <SplitTextReveal text="Premium." delay={16} className="text-white drop-shadow-[0_0_20px_rgba(255,23,68,0.5)]" />
        </h1>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="flex flex-col items-center justify-center opacity-60"
        >
          <span className="text-[10px] tracking-widest uppercase mb-4 text-white font-medium">Scroll to Discover</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"
          />
        </motion.div>
      </div>

      {/* STORY SECTION */}
      <section ref={storyRef} className="relative z-10 py-40 px-6 md:px-12 lg:px-24 flex items-center justify-center min-h-screen border-t border-white/5 bg-[#050505]">
        {/* Parallax ambient glow orb */}
        <motion.div
          style={{ y }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF1744] rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"
        />

        <div className="max-w-5xl text-center relative z-10">
          <SplitTextReveal
            text="Crafted with Love"
            className="text-6xl md:text-8xl font-black mb-12 text-white drop-shadow-[0_0_15px_rgba(255,107,157,0.4)] justify-center tracking-tight"
          />
          <FadeInSection delay={300} className="mt-8">
            <p className="text-2xl md:text-4xl text-gray-400 font-light leading-snug max-w-4xl mx-auto">
              Every bottle is cold-pressed from the freshest strawberries, delivering pure nutrition <span className="text-white font-medium">without compromise.</span>
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* INGREDIENTS SECTION */}
      <section className="relative z-20 py-40 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <FadeInSection delay={0}>
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={2000} className="h-full">
                <div className="glass-panel rounded-[2rem] p-12 h-full flex flex-col items-center text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#FF1744]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF1744]/20 to-transparent flex items-center justify-center mb-8 border border-white/10"
                  >
                    <span className="text-4xl">🍓</span>
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Fresh Origin</h3>
                  <p className="text-lg text-gray-400 font-light leading-relaxed">
                    Handpicked at peak ripeness for maximum flavor and an intensely vibrant color profile.
                  </p>
                </div>
              </Tilt>
            </FadeInSection>

            <FadeInSection delay={150}>
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={2000} className="h-full">
                <div className="glass-panel rounded-[2rem] p-12 h-full flex flex-col items-center text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#FF1744]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF1744]/20 to-transparent flex items-center justify-center mb-8 border border-white/10"
                  >
                    <Droplet className="w-10 h-10 text-[#FF1744]" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Pure Spring</h3>
                  <p className="text-lg text-gray-400 font-light leading-relaxed">
                    Sourced from untouched natural springs to provide a crisp, refreshing mineral balance.
                  </p>
                </div>
              </Tilt>
            </FadeInSection>

            <FadeInSection delay={300}>
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={2000} className="h-full">
                <div className="glass-panel rounded-[2rem] p-12 h-full flex flex-col items-center text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#FF1744]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF1744]/20 to-transparent flex items-center justify-center mb-8 border border-white/10"
                  >
                    <LeafyGreen className="w-10 h-10 text-[#FF1744]" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Zero Sugar</h3>
                  <p className="text-lg text-gray-400 font-light leading-relaxed">
                    No artificial additives. Just the authentic, sweet profile of pure fruit essence.
                  </p>
                </div>
              </Tilt>
            </FadeInSection>

          </div>
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="relative z-10 py-52 px-6 flex flex-col items-center justify-center min-h-screen">
        {/* Dynamic radial gradient background setup */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,23,68,0.15)_0%,transparent_70%)] pointer-events-none"></div>

        <FadeInSection className="text-center z-10 flex flex-col items-center">
          <SplitTextReveal
            text="Experience Perfection."
            className="text-5xl md:text-8xl font-black mb-12 text-white justify-center"
          />

          <MagneticButton className="rounded-full bg-gradient-to-r from-[#FF1744] to-[#FF6B9D] mt-8 text-white font-bold tracking-wider uppercase text-lg md:text-xl shadow-[0_0_50px_rgba(255,23,68,0.4)] hover:shadow-[0_0_80px_rgba(255,23,68,0.7)] flex items-center justify-center">
            <span className="px-16 py-6 block relative z-10">Start Your Journey</span>
          </MagneticButton>

          <p className="mt-8 text-gray-500 tracking-widest text-sm md:text-base font-medium uppercase">
            Exclusive early access
          </p>
        </FadeInSection>
      </section>

      <Footer />
    </main>
  );
}
