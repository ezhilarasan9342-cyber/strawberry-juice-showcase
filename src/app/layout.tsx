import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import ParticlesBackground from '@/components/ParticlesBackground';
import SmoothScrolling from '@/components/SmoothScrolling';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Premium Strawberry Juice',
  description: 'Pure. Fresh. Premium. Cold-pressed strawberry juice.',
};

import CustomCursor from '@/components/CustomCursor';
import Header from '@/components/Header';
import ScrollProgress from '@/components/ScrollProgress';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} font-sans antialiased bg-[#050505] text-white selection:bg-[#FF1744] selection:text-white`}>
        <div className="noise-overlay" />
        <Header />
        <ScrollProgress />
        <ParticlesBackground />
        <SmoothScrolling>{children}</SmoothScrolling>
      </body>
    </html>
  );
}
