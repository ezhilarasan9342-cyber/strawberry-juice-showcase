'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import { ReactNode, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function SmoothScrolling({ children }: { children: ReactNode }) {

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
    }, []);

    return (
        <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothWheel: true }}>
            {children}
        </ReactLenis>
    );
}
