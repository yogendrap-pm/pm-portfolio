import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yogendra's Portfolio — Product Manager | Fintech & Lending",
  description:
    "Product Manager specializing in fintech, lending systems, and AI-powered automation. Built STP engines and shipped products that move money faster.",
  keywords: [
    "Product Manager",
    "Fintech",
    "Lending",
    "STP",
    "API",
    "Mumbai",
    "PM Portfolio",
  ],
  openGraph: {
    title: "PM Portfolio — Fintech Product Manager",
    description:
      "Building products that move money faster. STP engines, AI automation, 40+ lender partnerships.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable} bg-bg text-slate-100 font-dm antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
