
'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { getLogStream, runSentinelAnalysis, SentinelReport } from '@/utils/sentinelLogic';

interface SentinelDeepScanProps {
    onClose: () => void;
    matchup: string;
    context?: 'Bayern' | 'Frankfurt' | 'StPauli' | 'General';
}

export const SentinelDeepScan: React.FC<SentinelDeepScanProps> = ({ onClose, matchup, context = 'General' }) => {
    const [logs, setLogs] = useState<string[]>([]);
    const [report, setReport] = useState<SentinelReport | null>(null);
    const [complete, setComplete] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Run the "Scan"
    useEffect(() => {
        const stream = getLogStream(context);
        let index = 0;

        const interval = setInterval(() => {
            if (index < stream.length) {
                setLogs((prev) => [...prev, stream[index]]);

                // Auto-scroll
                if (scrollRef.current) {
                    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                }

                index++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    // Generate "Report"
                    const result = runSentinelAnalysis("Home", "Away", context);
                    setReport(result);
                    setComplete(true);
                }, 800);
            }
        }, 150); // Fast log speed

        return () => clearInterval(interval);
    }, [context]);

    // Determine Glow Color based on Signal
    const glowColor = report?.signal === 'VALUE DETECTED' ? '#FFD27D' : '#FF4500';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl"
        >
            <div className="relative w-full max-w-2xl p-6">

                {/* Glow Effect */}
                <motion.div
                    className="absolute -inset-10 rounded-full blur-[100px] opacity-20 transition-colors duration-1000"
                    style={{ backgroundColor: glowColor }}
                />

                <div className="relative z-10 w-full overflow-hidden rounded-xl border border-white/10 bg-[#121212] shadow-2xl">

                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/5 bg-white/5 px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className={`h-2 w-2 rounded-full ${complete ? 'bg-green-500' : 'animate-pulse bg-yellow-500'}`} />
                            <h3 className="font-mono text-xs uppercase tracking-widest text-white/60">
                                {complete ? 'SENTINEL INTELLIGENCE' : 'NEURAL SCAN RUNNING'}
                            </h3>
                        </div>
                        <button
                            onClick={onClose}
                            className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/40 hover:bg-white/10 hover:text-white"
                        >
                            CLOSE
                        </button>
                    </div>

                    {/* Content Area */}
                    <div className="min-h-[400px] p-8 font-mono text-sm">

                        {/* State 1: Terminal Logs */}
                        {!complete && (
                            <div ref={scrollRef} className="h-[300px] overflow-y-auto font-mono text-xs text-[#50fa7b]">
                                {logs.map((log, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="mb-1"
                                    >
                                        <span className="opacity-50 mr-2">{`>`}</span>
                                        {log}
                                    </motion.div>
                                ))}
                                <div className="h-4 w-2 animate-pulse bg-[#50fa7b]" />
                            </div>
                        )}

                        {/* State 2: Report Card */}
                        {complete && report && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-8"
                            >
                                {/* Header Info */}
                                <div className="text-center">
                                    <h2 className="text-2xl font-bold text-white tracking-tight mb-1">{matchup}</h2>
                                    <p className="text-white/40 text-xs uppercase tracking-widest">Kognitives Profil & Dark Data</p>
                                </div>

                                {/* The Core Logic Breakdown */}
                                <div className="grid grid-cols-3 gap-4 border-y border-white/5 py-6">
                                    <div className="text-center">
                                        <div className="text-xs text-white/40 mb-1">BASIS (ELO/xG)</div>
                                        <div className="text-xl text-white font-medium">{(report.base_probability * 100).toFixed(0)}%</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-xs text-orange-400 mb-1">HUMAN FACTOR</div>
                                        <div className="text-xl text-orange-400 font-bold">
                                            {((report.final_probability - report.base_probability) * 100).toFixed(0)}%
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-xs text-white/40 mb-1">MARKT-IMPLIZIT</div>
                                        <div className="text-xl text-white/60 font-medium">{(report.market_implied_probability * 100).toFixed(0)}%</div>
                                    </div>
                                </div>

                                {/* Findings / Evidence */}
                                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                                    <h4 className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider mb-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                                        Dark Data Anomalien
                                    </h4>
                                    {report.findings.map((f, i) => (
                                        <div key={i} className="text-sm text-white/80">
                                            <span className="text-white font-semibold">{f.player}</span>: {f.context}
                                        </div>
                                    ))}
                                </div>

                                {/* Final Signal */}
                                <div className="text-center space-y-2">
                                    <div className="text-white/30 text-[10px] uppercase tracking-[0.2em]">Empfehlung</div>
                                    <div
                                        className={`text-xl font-bold tracking-widest ${report.signal === 'VALUE DETECTED' ? 'text-green-400' : 'text-orange-400'}`}
                                    >
                                        {report.signal}
                                    </div>
                                    <p className="text-white/50 text-xs italic max-w-sm mx-auto">
                                        "{report.narrative}"
                                    </p>
                                </div>

                            </motion.div>
                        )}

                    </div>

                </div>
            </div>
        </motion.div>
    );
};
