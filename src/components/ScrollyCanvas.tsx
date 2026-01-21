"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import BundesligaEngine from "./BundesligaEngine";
import { useImageSequence } from "@/utils/useImageSequence";

const FRAME_COUNT = 120; // 120 frames in the sequence

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isInView = useInView(containerRef);

    // Load Sequence
    const { images, isLoading, error } = useImageSequence({
        frameCount: FRAME_COUNT,
        pathPattern: "/sequence/frame_[index].webp" // Expects frame_001.webp etc.
    });

    // Scroll Progress (0 to 1) attached to the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Smooth out the scroll value for smoother animation
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        let animationFrameId: number;

        const render = () => {
            const progress = smoothProgress.get();

            // Clear Canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const maxRadius = Math.min(canvas.width, canvas.height) * 0.25;

            // --- RENDER LOGIC ---
            // If images are loaded and no error, render the sequence.
            // Otherwise, render the Placeholder Sphere.

            if (!isLoading && !error && images.length === FRAME_COUNT) {
                // SEQUENCE MODE
                // Map progress 0-1 to frame index 0-119
                const frameIndex = Math.min(
                    FRAME_COUNT - 1,
                    Math.floor(progress * FRAME_COUNT)
                );

                const img = images[frameIndex];
                if (img) {
                    // Draw Image Centered (Cover-like behavior)
                    const scale = Math.max(canvas.width / img.width, canvas.height / img.height) * 0.8; // Scale down slightly to keep it contained or cover? 
                    // Let's keep it contained nicely or "cover" the central area.
                    // User requested "Lens" / "Eye" type feel.

                    const w = img.width * scale;
                    const h = img.height * scale;
                    const x = (canvas.width - w) / 2;
                    const y = (canvas.height - h) / 2;

                    // Add subtle scale based on scroll for "zoom" effect
                    const zoom = 1 + progress * 0.1; // 10% zoom in

                    ctx.save();
                    ctx.translate(centerX, centerY);
                    ctx.scale(zoom, zoom);
                    ctx.translate(-centerX, -centerY);

                    ctx.drawImage(img, x, y, w, h);
                    ctx.restore();
                }

            } else {
                // FALLBACK SPHERE MODE (Procedural)
                const currentRadius = maxRadius * (0.2 + progress * 0.8);
                const opacity = Math.min(progress * 2, 1);

                // Draw Outer Glow
                const gradient = ctx.createRadialGradient(centerX, centerY, currentRadius * 0.5, centerX, centerY, currentRadius * 1.5);
                gradient.addColorStop(0, `rgba(255, 210, 125, ${opacity * 0.8})`);
                gradient.addColorStop(1, "rgba(255, 210, 125, 0)");

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(centerX, centerY, currentRadius * 1.5, 0, Math.PI * 2);
                ctx.fill();

                // Draw "Core" Sphere with "Assembly" lines
                ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.9})`;
                ctx.lineWidth = 2;

                const numLines = 12;
                const rotationOffset = progress * Math.PI * 2;

                for (let i = 0; i < numLines; i++) {
                    const angle = (i / numLines) * Math.PI * 2 + rotationOffset;
                    const arcLength = (Math.PI * 2 * progress) / numLines;

                    ctx.beginPath();
                    ctx.arc(centerX, centerY, currentRadius, angle, angle + arcLength);
                    ctx.stroke();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        handleResize();
        window.addEventListener("resize", handleResize);

        render();

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [smoothProgress, images, isLoading, error]);

    // --- Typography Sync (REORDERED) ---
    // 0-20%: Headline Fade Out 
    // 20-45%: Feature 1 (Semantic) Fade In/Out
    // 45-70%: Feature 3 (Rank Mastery) Fade In/Out (Moved UP)
    // 70-100%: Feature 2 (Oracle) Fade In (Moved to BOTTOM)

    const opacityHeadline = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const yHeadline = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

    const opacityF1 = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.45], [0, 1, 1, 0]);
    const yF1 = useTransform(scrollYProgress, [0.15, 0.45], [50, -50]);

    // Rank Mastery (Feature 3) - NOW SECOND FEATURE
    const opacityF3 = useTransform(scrollYProgress, [0.45, 0.55, 0.60, 0.70], [0, 1, 1, 0]);
    const yF3 = useTransform(scrollYProgress, [0.45, 0.70], [50, -50]);

    // Oracle (Feature 2) - NOW LAST FEATURE (The Finale)
    const opacityF2 = useTransform(scrollYProgress, [0.70, 0.80, 1], [0, 1, 1]);
    const yF2 = useTransform(scrollYProgress, [0.70, 1], [50, 0]);

    const blurAmount = useTransform(scrollYProgress, [0, 1], ["2px", "0px"]);

    return (
        <div ref={containerRef} className="relative h-[400vh] w-full bg-[#121212]">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                <motion.canvas
                    ref={canvasRef}
                    className="absolute inset-0 z-0"
                    style={{ imageRendering: "pixelated", filter: `blur(${blurAmount})` }}
                />

                {/* --- Text Overlays --- */}
                {/* HEADLINE */}
                <motion.div
                    className="relative z-10 text-center pointer-events-none px-4"
                    style={{ opacity: opacityHeadline, y: yHeadline }}
                >
                    <h1 className="text-5xl md:text-8xl font-light tracking-[-0.03em] leading-tight text-white/90">
                        SensAI
                    </h1>
                    <p className="mt-4 text-sm md:text-base tracking-[0.2em] text-white/50 uppercase">
                        Predictive Intelligence
                    </p>
                </motion.div>

                {/* FEATURE 1 */}
                <motion.div
                    className="absolute z-10 text-center pointer-events-none px-4"
                    style={{ opacity: opacityF1, y: yF1 }}
                >
                    <h2 className="text-4xl md:text-6xl font-extralight tracking-tight text-white/90">
                        Semantic Indexing
                    </h2>
                    <p className="mt-2 text-white/40 font-light">Deep context understanding.</p>
                </motion.div>

                {/* FEATURE 3 (Rank Mastery) - Now 2nd */}
                <motion.div
                    className="absolute z-10 text-center pointer-events-none px-4"
                    style={{ opacity: opacityF3, y: yF3 }}
                >
                    <h2 className="text-4xl md:text-6xl font-extralight tracking-tight text-white/90">
                        Rank Mastery
                    </h2>
                    <p className="mt-2 text-white/40 font-light">Dominate the algorithm.</p>
                </motion.div>

                {/* FEATURE 2 (Oracle) - Now Last */}
                <motion.div
                    className="absolute z-10 w-full flex flex-col items-center justify-center px-4"
                    style={{ opacity: opacityF2, y: yF2 }}
                >
                    <div className="pointer-events-auto w-full">
                        <BundesligaEngine />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
