/** Site shell. Tokens live in globals.css. Copy lives in content/. */

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Rail } from "@/components/Rail";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-sans" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Xujun (Noah) Wang | Junior software developer",
  description:
    "Portfolio of Xujun (Noah) Wang, a junior software developer in Calgary. Calgary School Map, EcoSphere, cursor-prime, SharkRoom, and a voice-controlled drone command system.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Xujun (Noah) Wang | Junior software developer",
    description: "Projects and resume for a junior software developer in Calgary.",
    url: "/",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <div className="shell">
          <Rail />
          <div className="content">
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
