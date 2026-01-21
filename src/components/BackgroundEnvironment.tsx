"use client";

import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

export default function BackgroundEnvironment() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Move hooks to top level to avoid React Hook ordering errors
    const backgroundX = useMotionTemplate`calc(${mouseX}px - 400px)`;
    const backgroundY = useMotionTemplate`calc(${mouseY}px - 400px)`;

    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const handleMouseMove = (e: MouseEvent) => {
            // Direct assignment for performance
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    if (!isClient) return null;

    return (
        <>
            {/* Matte Charcoal Background is handled by body global CSS, but we can enforce it or add texture here if needed.
          For now, we just rely on global CSS #121212. */}

            {/* Walnut Slats - Left */}
            <div
                className="fixed top-0 left-0 bottom-0 w-[150px] z-0 pointer-events-none"
                style={{
                    background: `repeating-linear-gradient(
            90deg,
            #1a1a1a,
            #1a1a1a 30px,
            transparent 30px,
            transparent 35px
          )`,
                    maskImage: "linear-gradient(to right, black, transparent)"
                }}
            />

            {/* Walnut Slats - Right */}
            <div
                className="fixed top-0 right-0 bottom-0 w-[150px] z-0 pointer-events-none"
                style={{
                    background: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 5px,
            #1a1a1a 5px,
            #1a1a1a 35px
          )`,
                    maskImage: "linear-gradient(to left, black, transparent)"
                }}
            />

            {/* 3000K Glow - Mouse Follow */}
            <motion.div
                className="fixed top-0 left-0 w-[800px] h-[800px] rounded-full pointer-events-none z-0 mix-blend-screen"
                style={{
                    background: "radial-gradient(circle, rgba(255, 210, 125, 0.15) 0%, rgba(255, 210, 125, 0) 70%)",
                    x: backgroundX,
                    y: backgroundY,
                }}
            />
        </>
    );
}
