"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GameData, getTopPredictions, PredictionResult } from "@/utils/confidenceEngine";

// Mock Data - Football (Champions League & Bundesliga)
const MOCK_GAMES: GameData[] = [
    { id: "1", homeTeam: "BAYERN", awayTeam: "DORTMUND", historicalWinRate: 85, marketMovement: 92, sentimentScore: 89 }, // High Confidence (Der Klassiker)
    { id: "2", homeTeam: "REAL MADRID", awayTeam: "MAN CITY", historicalWinRate: 55, marketMovement: 88, sentimentScore: 90 }, // UCL High Interest
    { id: "3", homeTeam: "LEVERKUSEN", awayTeam: "LEIPZIG", historicalWinRate: 72, marketMovement: 65, sentimentScore: 78 }, // Bundesliga
    { id: "4", homeTeam: "ARSENAL", awayTeam: "PSG", historicalWinRate: 60, marketMovement: 58, sentimentScore: 70 }, // UCL Mid
    { id: "5", homeTeam: "BARCELONA", awayTeam: "INTER", historicalWinRate: 45, marketMovement: 70, sentimentScore: 55 }, // UCL Low
];

export default function SportOracle() {
    const [predictions, setPredictions] = useState<PredictionResult[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate calculation delay
        const timer = setTimeout(() => {
            const top3 = getTopPredictions(MOCK_GAMES);
            setPredictions(top3);
            setIsLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) return null; // Or a loader, but invisible for now until reveal

    // Hick's Law Check
    if (predictions.length > 0 && predictions[0].confidenceScore < 68) {
        return (
            <div className="w-full text-center p-8 bg-[#1a1a1a]">
                <h3 className="text-xl text-white/50 tracking-widest font-light animate-pulse">
                    ANALYZING MARKET... STANDBY
                </h3>
            </div>
        );
    }

    // Stagger container
    const containerVars = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const cardVars = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <motion.div
            className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4"
            variants={containerVars}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
        >
            {predictions.map((pred) => (
                <OracleCard key={pred.game.id} prediction={pred} />
            ))}
        </motion.div>
    );
}

function OracleCard({ prediction }: { prediction: PredictionResult }) {
    const { game, confidenceScore, recommendation } = prediction;

    // Calculate specific vibration/glow based on score
    const pulseDuration = confidenceScore > 85 ? 1.5 : 2.5;
    const glowOpacity = confidenceScore / 100; // 0.85 etc.

    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
            }}
            className="group relative flex flex-col items-center justify-between p-8 bg-[#1a1a1a] rounded-none overflow-hidden hover:bg-[#1e1e1e] transition-colors duration-500"
        >
            {/* 3000K Hover Glow (Behind) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,210,125,0.0)_0%,transparent_70%)] group-hover:bg-[radial-gradient(circle_at_center,rgba(255,210,125,0.05)_0%,transparent_70%)] transition-all duration-700 pointer-events-none" />

            {/* Teams */}
            <div className="relative z-10 w-full text-center space-y-1 mb-8">
                <p className="text-white/40 text-xs tracking-widest font-medium">
                    {game.homeTeam} <span className="text-white/20 mx-1">vs</span> {game.awayTeam}
                </p>
            </div>

            {/* Probability Sphere */}
            <div className="relative z-10 mx-auto w-24 h-24 flex items-center justify-center mb-8">
                {/* Core Sphere */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1), rgba(255,210,125,${glowOpacity * 0.5}))`,
                        boxShadow: `0 0 20px rgba(255,210,125,${glowOpacity * 0.3})`
                    }}
                    animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.8, 1, 0.8]
                    }}
                    transition={{
                        duration: pulseDuration,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                {/* Score Text */}
                <span className="relative z-20 text-4xl font-bold text-white/90 tracking-tighter">
                    {confidenceScore}%
                </span>
            </div>

            {/* Recommendation */}
            <div className="relative z-10 text-center">
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/60 group-hover:text-[#FFD27D] transition-colors">
                    {recommendation}
                </p>
            </div>

            {/* Subtle border line at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-[#FFD27D]/30 transition-all duration-500" />
        </motion.div>
    );
}
