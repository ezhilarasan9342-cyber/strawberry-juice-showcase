'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from '@/components/Preloader';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 136;
const START_FRAME = 57;

const CanvasAnimation = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const [isAnimationReady, setIsAnimationReady] = useState(false);

    const currentFrame = (index: number) => {
        const frameNumber = index + START_FRAME;
        const paddedNumber = frameNumber.toString().padStart(5, '0');
        return `/frames/${paddedNumber}.png`;
    };

    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loaded = 0;

        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loaded++;
                setLoadedCount(loaded);
                if (loaded === FRAME_COUNT) {
                    setImages(loadedImages);
                    // Slight delay for visual loader completion
                    setTimeout(() => setIsAnimationReady(true), 800);
                }
            };
            loadedImages.push(img);
        }
    }, []);

    useEffect(() => {
        if (!isAnimationReady || images.length === 0) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        const renderImage = (index: number) => {
            const img = images[index];
            if (!img) return;

            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = canvas.width / 2 - (img.width / 2) * scale;
            const y = canvas.height / 2 - (img.height / 2) * scale;

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = (window.innerHeight); // Fill exact viewport height
            renderImage(playhead.frame);
        };

        const playhead = { frame: 0 };
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // GSAP ScrollTrigger Sequence
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container,
                start: "top top",
                end: "+=4000",
                scrub: 0.5, // 0.5s smooth scrubbing catchup
                pin: true,
                anticipatePin: 1
            }
        });

        tl.to(playhead, {
            frame: FRAME_COUNT - 1,
            snap: "frame",
            ease: "none",
            onUpdate: () => renderImage(playhead.frame)
        });

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            tl.kill(); // Cleanup GSAP ScrollTrigger timeline on unmount
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, [isAnimationReady, images]);

    const loadPercentage = Math.round((loadedCount / FRAME_COUNT) * 100);

    return (
        <>
            <Preloader loadPercentage={loadPercentage} isReady={isAnimationReady} />

            {/* Container mapping directly to the 4000px height for GSAP to grab */}
            <div ref={containerRef} className="h-screen w-full relative -z-10 bg-[#050505] overflow-hidden">
                <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full object-cover opacity-80" />

                {/* Subtle radial gradient overlay to fade edges */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_90%)] mix-blend-multiply pointer-events-none z-10"></div>
            </div>
        </>
    );
};

export default CanvasAnimation;
