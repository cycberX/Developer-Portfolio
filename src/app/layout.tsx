import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Instrument_Sans,
  Source_Code_Pro,
} from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-label",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#A6330C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Sanskar Bandgar — Borderless Kinetic Portfolio",
  description:
    "Independent Full-Stack & AI Developer crafting production Next.js platforms, autonomous RAG agents, and high-velocity client software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
