import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Inter, Space_Grotesk } from "next/font/google";
import { siteMetadata } from "@/lib/seo";
import { buildStructuredData } from "@/lib/structuredData";
import { AnimationProvider } from "@/providers/AnimationProvider";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import IntroCurtain from "@/components/loading/IntroCurtain";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import "./globals.scss";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: "#050608",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildStructuredData();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AnimationProvider>
          <SmoothScrollProvider>
            <IntroCurtain />
            <Navigation />
            <main id="main-content">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </AnimationProvider>
      </body>
    </html>
  );
}
