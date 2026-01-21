import { useState, useEffect } from "react";

export function useImageSequence({
    frameCount,
    pathPattern,
}: {
    frameCount: number;
    pathPattern: string; // e.g. "/sequence/frame_[index].webp"
}) {
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = new Array(frameCount);
        let hasError = false;

        // Helper to format index: 1 -> "001"
        const formatIndex = (i: number) => {
            return i.toString().padStart(3, "0");
        };

        for (let i = 1; i <= frameCount; i++) {
            if (hasError) break;

            const img = new Image();
            // Replace [index] with formatted number
            img.src = pathPattern.replace("[index]", formatIndex(i));

            img.onload = () => {
                loadedImages[i - 1] = img;
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImages(loadedImages);
                    setIsLoading(false);
                }
            };

            img.onerror = () => {
                // If even one image fails, we might mark as error (or just fallback)
                // For now, let's treat partial failure as full error to properly fallback to Sphere
                console.warn(`Failed to load frame ${i}`);
                hasError = true;
                setError(true);
                setIsLoading(false);
            };
        }
    }, [frameCount, pathPattern]);

    return { images, isLoading, error };
}
