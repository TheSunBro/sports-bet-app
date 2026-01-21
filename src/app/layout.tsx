import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Requested Inter font
import "./globals.css";
import BackgroundEnvironment from "@/components/BackgroundEnvironment";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SensAI - Video SEO & Predictive Intelligence",
  description: "Cognitive Luxury for Video SEO.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#121212] text-white/90 antialiased overflow-x-hidden selection:bg-[#FFD27D] selection:text-[#121212]`}>
        <SmoothScroll>
          <BackgroundEnvironment />
          {/* Main Layout Wrapper with Negative Space */}
          <main className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8 sm:p-24">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
