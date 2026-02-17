import type { Metadata } from "next";
import { Fredoka, Poppins } from "next/font/google";
import { GameProvider } from "@/context/GameContext";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GenerationGap",
  description: "The generational trivia game - learn about each other's era!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fredoka.variable} ${poppins.variable} antialiased`}
      >
        <GameProvider>
          <div className="gradient-bg min-h-dvh flex flex-col items-center">
            <div className="w-full max-w-lg mx-auto px-4 py-6 flex-1 flex flex-col">
              {children}
            </div>
          </div>
        </GameProvider>
      </body>
    </html>
  );
}
