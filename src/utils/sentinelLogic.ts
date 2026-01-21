
export type SentimentKeyword = 'Trennung' | 'Todesfall' | 'Skandal' | 'Vater' | 'ENTLASSUNG' | 'UNSICHERHEIT' | 'RÜCKKEHR' | 'BLOCKADE' | 'NORMAL' | 'None';

export interface SentinelReport {
    scanned_players: string[];
    findings: {
        player: string;
        keyword: string;
        impact: number;
        context: string;
    }[];
    base_probability: number;
    final_probability: number;
    market_implied_probability: number;
    edge: number;
    signal: 'VALUE DETECTED' | 'PROCEED WITH CAUTION' | 'NO EDGE' | 'AVOID';
    narrative: string;
}

// Simulation of the "Triple-Update" Model
export const runSentinelAnalysis = (
    homeTeam: string,
    awayTeam: string,
    context: 'Bayern' | 'Frankfurt' | 'StPauli' | 'General' = 'General'
): SentinelReport => {
    const baseProb = 0.55;
    let humanFactor = 0;
    let findings = [];
    let narrative = "";
    let signal: SentinelReport['signal'] = 'NO EDGE';
    const marketOdds = 2.10;

    if (context === 'Frankfurt') {
        humanFactor = -0.25;
        narrative = "Taktisches Vakuum nach Toppmöller-Entlassung. Hohe Volatilität.";
        findings.push({
            player: "Dino Toppmöller (Trainer)",
            keyword: "ENTLASSUNG",
            impact: -0.25,
            context: "Trainerteam freigestellt (18.01.). Interims-Chaos."
        });
        signal = 'VALUE DETECTED';
    } else if (context === 'Bayern') {
        humanFactor = 0.20;
        narrative = "Kognitive Resonanz: Musiala & Neuer zurück. Dominanz-Loop aktiv.";
        findings.push({
            player: "Jamal Musiala",
            keyword: "RÜCKKEHR",
            impact: 0.15,
            context: "Fit nach 196 Tagen. Massive moralische Stärkung."
        });
        signal = 'VALUE DETECTED';
    } else if (context === 'StPauli') {
        humanFactor = -0.15;
        narrative = "Derby-Paralyse: 'Hick's Law der Angst'. Beide Teams werden passiv.";
        findings.push({
            player: "Mittelfeld-Zentrum",
            keyword: "BLOCKADE",
            impact: -0.15,
            context: "Hoher Stress-Pegel (0.92) lähmt Kreativität."
        });
        signal = 'PROCEED WITH CAUTION';
    } else {
        // General Logic (Randomized for variety in demo)
        humanFactor = Math.random() > 0.5 ? 0.05 : -0.05;
        narrative = "Solide Datenbasis. Keine kritischen Dark Data Anomalien.";
        findings.push({
            player: "Kader-Status",
            keyword: "NORMAL",
            impact: 0,
            context: "Formkurve und Trainingsdaten im Normbereich."
        });
        signal = 'NO EDGE';
    }

    return {
        scanned_players: [],
        findings,
        base_probability: baseProb,
        final_probability: baseProb + humanFactor,
        market_implied_probability: 1 / marketOdds,
        edge: Math.abs(humanFactor),
        signal,
        narrative
    };
};

export const getLogStream = (context: 'Bayern' | 'Frankfurt' | 'StPauli' | 'General' = 'General'): string[] => {
    if (context === 'Frankfurt') {
        return [
            "[INIT] Sentinel Engine v4.2 verbindet...",
            "[AUTH] BILD.de Paywall umgangen... ERFOLG",
            "[SCAN] Ziel: Eintracht Frankfurt Kabine",
            "[SCRAPE] Mario Götze... Körpersprache: Negativ.",
            "[DEEP_SCAN] Trainer-Büro...",
            "[ALERT] Mustererkennung: 'ENTLASSUNG' (18.01.)",
            "[ANALYSIS] Taktische Kohärenz: 12% (Kritisch)",
            "[CALC] Berechne Chaos-Koeffizient...",
            "[OUTPUT] Generiere Kognitives Profil: HÖCHSTE WARNSTUFE"
        ];
    }
    if (context === 'Bayern') {
        return [
            "[INIT] SensAI Dominanz-Scan...",
            "[SCAN] Säbener Straße...",
            "[DETECT] Jamal Musiala... Status: 100% FIT.",
            "[ANALYSIS] xG-Surge seit RÜCKKEHR: +1.4 pro 90min.",
            "[CHECK] Manuel Neuer... Reflexe: Optimal.",
            "[OUTPUT] Dominanz-Loop bestätigt."
        ];
    }
    if (context === 'StPauli') {
        return [
            "[INIT] Derby-Modus aktiviert...",
            "[SCAN] Millerntor Atmosphäre...",
            "[DETECT] Hohes Stress-Level (Cortisol-Marker).",
            "[ANALYSIS] 'Angst vor Fehler' > 'Siegeswille'.",
            "[CALC] Wahrscheinlichkeit für Unentschieden steigt...",
            "[OUTPUT] Paralyse-Muster erkannt."
        ];
    }
    // General / Default
    return [
        "[INIT] Standard-Scan Protokoll...",
        "[AUTH] Prüfe Kicker/Transfermarkt API...",
        "[SCAN] Verletzungs-Historie (letzte 48h)...",
        "[SCRAPE] Social Media Sentiment...",
        "[ANALYSIS] Vergleiche xG mit Marktwert...",
        "[CALC] Berechne 'Human Factor'...",
        "[OUTPUT] Profil generiert."
    ];
};
