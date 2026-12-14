import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NEXORA AI — AI automation for businesses that want their time back",
    template: "%s · NEXORA AI",
  },
  description:
    "NEXORA AI designs practical AI agents and connected automations that remove repetitive work, connect your tools, and give your team more time to grow.",
  keywords: [
    "AI automation agency",
    "workflow automation",
    "AI agents",
    "CRM automation",
    "AI chatbots",
    "AI voice assistants",
    "business process automation",
  ],
  openGraph: {
    type: "website",
    title: "NEXORA AI — Your business. On autopilot.",
    description:
      "Intelligent AI systems that eliminate repetitive work, connect your tools, and keep humans in control.",
    siteName: "NEXORA AI",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXORA AI — Your business. On autopilot.",
    description:
      "Intelligent AI systems that eliminate repetitive work, connect your tools, and keep humans in control.",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#09090F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
