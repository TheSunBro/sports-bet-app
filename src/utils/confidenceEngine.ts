export interface GameData {
    id: string;
    homeTeam: string;
    awayTeam: string;
    historicalWinRate: number; // 0-100
    marketMovement: number; // 0-100 (Sharp money flow)
    sentimentScore: number; // 0-100 (Positive vibe/news)
}

export interface PredictionResult {
    game: GameData;
    confidenceScore: number;
    recommendation: "PROCEED" | "MONITOR";
}

export function calculateConfidence(game: GameData): number {
    // Weighted Variable Mapping
    const wHistorical = 0.40;
    const wMarket = 0.30;
    const wSentiment = 0.30;

    const score =
        (game.historicalWinRate * wHistorical) +
        (game.marketMovement * wMarket) +
        (game.sentimentScore * wSentiment);

    return Math.round(score); // Return integer 0-100
}

export function getTopPredictions(games: GameData[]): PredictionResult[] {
    const predictions = games.map(game => {
        const score = calculateConfidence(game);
        // Threshold for "PROCEED" could be arbitrary, e.g., > 75
        // But UI logic says: if top 1 < 68, show standby.
        return {
            game,
            confidenceScore: score,
            recommendation: score >= 75 ? "PROCEED" : "MONITOR"
        } as PredictionResult;
    });

    // Sort by confidence descending
    return predictions.sort((a, b) => b.confidenceScore - a.confidenceScore).slice(0, 3);
}
