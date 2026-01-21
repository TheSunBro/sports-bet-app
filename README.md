# SensAI: Video SEO & Predictive Intelligence

A "Cognitive Luxury" experience for Video SEO and Sports Prediction, built with Next.js 15, Tailwind CSS, and Framer Motion.

## 10x "Deep Intelligence" Architecture

The system decouples prediction into three autonomous agents:

### Agent A: The Historian (Structured Data)
*   **Source**: Sportmonks / Goalserve API.
*   **Focus**: xG, Injury Status, H2H, Referee Bias.
*   **Logic**: Poisson distribution & Elo ratings for "Base Probability".

### Agent B: The Sentinel (Unstructured "Vibe" Scrap (Structured Data)ing)
*   **Source**: Real-time scraping (Kicker, Bild, Sky Sport DE, r/bundesliga).
*   **Focus**: Tactical Noise, Manager Pressure, Locker Room Morale.
*   **Tech**: Scrapy + LLM (GPT-4o/Gemini) for "Contextual Sentiment Analysis".

### Agent C: The Oracle (The Algorithm)
*   **Logic**: Bayesian Updating. Combines Historian's Base Probability with Sentinel's Morale Score.
*   **Output**: Confidence Interval & Kelly Criterion "Optimal Stake".

## Tech Stack
*   **Framework**: Next.js 15 (App Router)
*   **Styling**: Tailwind CSS v3.4 (Matte Charcoal #121212 Theme)
*   **Animation**: Framer Motion (Scroll-linked Canvas)
*   **Scroll**: Lenis (Weighted/Luxury Feel)
*   **Visuals**: HTML5 Canvas (Image Sequences & Procedural Particles)

## Development
1.  `npm install`
2.  `npm run dev`
3.  Add image sequences to `public/sequence/`.
