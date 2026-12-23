import type { Viewport } from "next";
import { Commissioner, Instrument_Serif, Inter } from "next/font/google";
import { JsonLd, organizationLd, rootMetadata, websiteLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

/**
 * Display face for the blue comparison page (/preview/blue) only, so it is not preloaded:
 * Commissioner with its flare axis turned up, a light sans whose stroke ends widen slightly.
 * The weight and flare are set in globals.css.
 */
const display = Commissioner({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
  axes: ["FLAR", "VOLM"],
  display: "swap",
  preload: false,
});

export const metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

/**
 * Bare root: html, body, fonts, sitewide metadata and JSON-LD. Site chrome (skip
 * link, Nav, <main>, Footer) lives in src/app/(marketing)/layout.tsx so /admin
 * renders without it; not-found.tsx composes the chrome itself.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${display.variable}`}>
      <body className="flex min-h-svh flex-col">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        {children}
      </body>
    </html>
  );
}
