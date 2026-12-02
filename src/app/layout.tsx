import type { Metadata, Viewport } from "next";
import { Anton, Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { asset } from "@/lib";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", preload: false });
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-instrument", display: "swap", preload: false });

const title = `${profile.name} :: ${profile.role}`;
const description = `${profile.name}, ${profile.role}. ${profile.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://itsdavidmea.github.io"),
  title,
  description,
  authors: [{ name: profile.name }],
  icons: {
    icon: [
      { url: asset("/favicon.svg"), type: "image/svg+xml" },
      { url: asset("/favicon-32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: asset("/apple-touch-icon.png"),
  },
  alternates: { canonical: "/my_portfolio/" },
  openGraph: {
    title,
    description,
    url: "/my_portfolio/",
    siteName: profile.name,
    type: "website",
    locale: "en_CA",
    images: [{ url: "/my_portfolio/og.jpg", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/my_portfolio/og.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2F0EA" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0C" },
  ],
};

// Runs before paint: saved theme (else OS preference) and the motion flag, so there is no flash.
const bootScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');var k=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;d.classList.toggle('dark',k);}catch(e){}d.classList.add('js');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');setTimeout(function(){if(!d.classList.contains('hydrated'))d.classList.remove('motion');},6000);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${mono.variable} ${display.variable} ${serif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
