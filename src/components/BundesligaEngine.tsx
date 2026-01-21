
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SentinelDeepScan } from "./SentinelDeepScan";

// --- Types ---
type AnalysisState = "IDLE" | "ANALYZING" | "REVEAL";

interface AgentLog {
    id: string;
    agent: "HISTORIAN" | "SENTINEL" | "ORACLE";
    message: string;
}

interface Match {
    id: string;
    home: string;
    away: string;
    confidence: number;
    prediction: "HOME" | "DRAW" | "AWAY";
    insight: string;
    isTopPick?: boolean;
    context: 'Bayern' | 'Frankfurt' | 'StPauli' | 'General';
}

// --- Mock Data: Bundesliga Matchday 19 (24.01.2026) ---
const MATCH_DAY_DATA: Match[] = [
    {
        id: "1", home: "E. FRANKFURT", away: "HOFFENHEIM",
        confidence: 84, prediction: "AWAY",
        insight: "Toppmöller-Entlassung (18.01.) erzeugt taktisches Vakuum. Hoffenheim 'Value Pick'.",
        isTopPick: true,
        context: "Frankfurt"
    },
    { id: "2", home: "FC BAYERN", away: "AUGSBURG", confidence: 92, prediction: "HOME", insight: "Dominanz-Loop: Musiala & Neuer zurück. xG > 3.5 erwartet.", context: "Bayern" },
    { id: "3", home: "ST. PAULI", away: "HSV", confidence: 60, prediction: "DRAW", insight: "Derby-Paralyse. 'Hicks Law der Angst' dominiert Offensiven.", context: "StPauli" },
    { id: "4", home: "LEVERKUSEN", away: "STUTTGART", confidence: 74, prediction: "HOME", insight: "Wirtz-Formkurve zeigt +15% Resonanz.", context: "General" },
    { id: "5", home: "MAINZ 05", away: "WOLFSBURG", confidence: 51, prediction: "DRAW", insight: "Hohe Volatilität im Abstiegskampf.", context: "General" },
    { id: "6", home: "WERDER BREMEN", away: "UNION BERLIN", confidence: 66, prediction: "HOME", insight: "Heimvorteil taktisch signifikant.", context: "General" },
];

const SENTIMENT_KEYWORD = "ENTLASSUNG";
const SENTIMENT_PENALTY = 25;

export default function BundesligaEngine() {
    const [state, setState] = useState<AnalysisState>("ANALYZING");
    const [logs, setLogs] = useState<AgentLog[]>([]);
    const [showDeepScan, setShowDeepScan] = useState(false);
    const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

    // Top Pick (Default Focus)
    const topPick = MATCH_DAY_DATA[0];

    const handleDeepScan = (match: Match) => {
        setSelectedMatch(match);
        setShowDeepScan(true);
    };

    useEffect(() => {
        // Sequence generator
        let timeouts: NodeJS.Timeout[] = [];

        const addLog = (agent: AgentLog["agent"], message: string, delay: number) => {
            const t = setTimeout(() => {
                setLogs((prev) => [...prev.slice(-4), { id: Math.random().toString(), agent, message }]);
            }, delay);
            timeouts.push(t);
        };

        if (state === "ANALYZING") {
            // 1. Historian starts
            addLog("HISTORIAN", "Lade Bundesliga Spieltag 19 Daten...", 200);
            addLog("HISTORIAN", `Analysiere ${MATCH_DAY_DATA.length} kommende Partien...`, 800);
            addLog("HISTORIAN", "Prüfe H2H: Frankfurt vs Hoffenheim...", 1500);

            // 2. Sentinel starts
            addLog("SENTINEL", "Scanne BILD+/Kicker.de Schlagzeilen...", 2200);
            addLog("SENTINEL", "Filtere Social Media (Instagram/X)...", 2800);
            addLog("SENTINEL", `MUSTER ERKANNT: "${SENTIMENT_KEYWORD}" (Trainer-Chaos).`, 3500);

            // 3. Oracle Synthesis
            addLog("ORACLE", "Bayes-Update initiiert...", 4200);
            addLog("ORACLE", "Berechne Value-Edge vs Buchmacher...", 4800);

            // 4. Reveal
            const tReveal = setTimeout(() => {
                setState("REVEAL");
            }, 5500);
            timeouts.push(tReveal);
        }

        return () => timeouts.forEach((t) => clearTimeout(t));
    }, [state]);

    return (
        <div className="relative w-full max-w-5xl mx-auto min-h-[600px] flex items-center justify-center p-6">

            <AnimatePresence>
                {showDeepScan && selectedMatch && (
                    <SentinelDeepScan
                        matchup={`${selectedMatch.home} vs ${selectedMatch.away}`}
                        onClose={() => setShowDeepScan(false)}
                        context={selectedMatch.context}
                    />
                )}
            </AnimatePresence>

            {/* Background with Slats */}
            <div
                className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none border border-white/5"
                style={{
                    background: `
            linear-gradient(90deg, 
              #121212 0%, 
              #121212 45%, 
              #1a1008 50%, 
              #121212 55%, 
              #121212 100%
            ),
            repeating-linear-gradient(
              90deg, 
              rgba(0,0,0,0.8), 
              rgba(0,0,0,0.8) 28px, 
              rgba(60, 40, 20, 0.1) 29px, 
              rgba(60, 40, 20, 0.1) 30px
            )
          `,
                    backgroundBlendMode: 'overlay'
                }}
            />

            {/* Main Content Card */}
            <div className="relative z-10 w-full bg-[#161616] border border-white/10 p-8 shadow-2xl backdrop-blur-md">

                {/* Header */}
                <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-4">
                    <div>
                        <h2 className="text-xl text-white/90 font-light tracking-wide">
                            Bundesliga <span className="text-[#FFD27D] font-normal">Intelligence</span>
                        </h2>
                        <p className="text-xs text-white/40 uppercase tracking-widest mt-1">
                            Live Oracle Feed (Spieltag 19)
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${state === "ANALYZING" ? "bg-green-500 animate-pulse" : "bg-white/20"}`} />
                        <span className="text-[10px] text-white/50">{state === "ANALYZING" ? "SCAN LÄUFT" : "BEREIT"}</span>
                    </div>
                </div>

                <AnimatePresence mode="wait">

                    {/* STATE: ANALYZING */}
                    {state === "ANALYZING" && (
                        <motion.div
                            key="analyzing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-3 font-mono text-sm min-h-[300px] flex flex-col justify-center"
                        >
                            {logs.map((log) => (
                                <motion.div
                                    key={log.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-center space-x-3"
                                >
                                    <span className={`text-[10px] px-1 py-0.5 rounded ${log.agent === "HISTORIAN" ? "bg-blue-900/30 text-blue-400" :
                                        log.agent === "SENTINEL" ? "bg-red-900/30 text-red-400" :
                                            "bg-[#FFD27D]/20 text-[#FFD27D]"
                                        }`}>
                                        {log.agent}
                                    </span>
                                    <span className="text-white/70">
                                        {log.message}
                                    </span>
                                </motion.div>
                            ))}
                            <div className="w-2 h-4 bg-white/50 animate-pulse ml-1 inline-block" />
                        </motion.div>
                    )}

                    {/* STATE: REVEAL */}
                    {state === "REVEAL" && (
                        <motion.div
                            key="reveal"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: "spring", stiffness: 100, damping: 20 }}
                            className="flex flex-col gap-8"
                        >
                            {/* Top Section: The Big Insight */}
                            <div className="flex flex-col md:flex-row gap-8 bg-[#121212] p-6 border border-white/5">
                                {/* Confidence */}
                                <div className="flex-1 flex flex-col items-center justify-center text-center relative pointer-events-none">
                                    <h3 className="text-white/40 text-xs tracking-widest mb-2 text-[#FFD27D]">TOP VALUE PICK</h3>
                                    <h4 className="text-white/70 text-lg font-light mb-4">{topPick.home} vs {topPick.away}</h4>
                                    <div className="relative">
                                        <span className="text-6xl font-bold text-white tracking-tighter">
                                            {topPick.confidence}%
                                        </span>
                                        <span className="absolute -top-2 -right-6 text-red-500 text-xs font-mono">
                                            -{SENTIMENT_PENALTY}%
                                        </span>
                                    </div>
                                    <p className="text-[#FFD27D] text-sm font-bold tracking-widest mt-2">{topPick.prediction} WIN</p>
                                </div>

                                {/* Narrative */}
                                <div className="flex-[1.5] flex flex-col justify-center border-l border-white/5 pl-8">
                                    <p className="text-white/80 text-lg leading-relaxed font-light mb-4">
                                        "{topPick.insight}"
                                    </p>
                                    <div className="flex space-x-4">
                                        <IconLabel label="MATH" active={true} />
                                        <IconLabel label="MONEY" active={true} />
                                        <IconLabel label="SENTIMENT" active={true} color="text-red-400" />
                                    </div>

                                    <button
                                        onClick={() => handleDeepScan(topPick)}
                                        className="mt-6 flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFD27D] hover:bg-[#FFD27D]/10 transition-colors border border-[#FFD27D]/20 self-start"
                                    >
                                        <span>⚡ Deep Scan Starten</span>
                                    </button>
                                </div>
                            </div>

                            {/* Bottom Section: The Board (List View) */}
                            <div>
                                <h3 className="text-white/30 text-xs uppercase tracking-widest mb-4">Kommende Partien (Klicken für Deep Scan)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {MATCH_DAY_DATA.slice(1).map((match) => (
                                        <div
                                            key={match.id}
                                            onClick={() => handleDeepScan(match)}
                                            className="flex items-center justify-between bg-[#1a1a1a] p-3 border border-white/5 hover:bg-[#202020] hover:border-[#FFD27D]/30 transition-all cursor-pointer group"
                                        >
                                            <div className="flex flex-col">
                                                <span className="text-white/80 text-sm font-medium group-hover:text-[#FFD27D] transition-colors">{match.home} <span className="text-white/30">vs</span> {match.away}</span>
                                                <span className="text-white/40 text-xs truncate max-w-[200px] group-hover:text-white/60 transition-colors">{match.insight}</span>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] text-white/30 font-bold">{match.prediction}</span>
                                                    <span className={`text-sm font-bold ${match.confidence > 70 ? 'text-[#FFD27D]' : 'text-white/50'}`}>
                                                        {match.confidence}%
                                                    </span>
                                                </div>
                                                <span className="text-[10px] text-white/30 tracking-wider group-hover:text-[#FFD27D] transition-colors">SCAN</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </motion.div>
                    )}

                </AnimatePresence>

            </div>
        </div>
    );
}

function IconLabel({ label, active, color = "text-white/40" }: { label: string, active: boolean, color?: string }) {
    return (
        <div className="flex flex-col items-center space-y-1">
            <div className={`w-2 h-2 rounded-full ${active ? "bg-[#FFD27D] shadow-[0_0_8px_#FFD27D]" : "bg-white/10"}`} />
            <span className={`text-[8px] tracking-wider ${active ? color.replace("/40", "/90") : "text-white/20"}`}>{label}</span>
        </div>
    );
}
