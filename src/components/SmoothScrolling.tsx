'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import { ReactNode } from 'react';

export default function SmoothScrolling({ children }: { children: ReactNode }) {
    return (
        <ReactLenis root options={{ lerp: 0.05, duration: 2, smoothWheel: true }}>
            {children}
        </ReactLenis>
    );
}
