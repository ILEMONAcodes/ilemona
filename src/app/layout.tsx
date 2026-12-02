import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { WhatsAppLink } from "@/components/WhatsAppLink";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Solomon Ilemona Samuel | Software Developer",
  description: "Software Developer specializing in backend systems, full-stack web applications, AI/ML, and Web3. Building practical technology from requirements through deployment.",
  keywords: ["Software Developer", "Backend Developer", "Full-Stack Developer", "AI/ML Engineer", "Web3 Developer", "Portfolio"],
  authors: [{ name: "Solomon Ilemona Samuel" }],
  creator: "Solomon Ilemona Samuel",
  publisher: "Solomon Ilemona Samuel",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://solomonilemona.dev",
    title: "Solomon Ilemona Samuel | Software Developer",
    description: "Software Developer specializing in backend systems, full-stack web applications, AI/ML, and Web3.",
    siteName: "Solomon Ilemona Samuel",
    images: [
      {
        url: "https://solomonilemona.dev/og.svg",
        width: 1200,
        height: 630,
        alt: "Solomon Ilemona Samuel - Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solomon Ilemona Samuel | Software Developer",
    description: "Software Developer specializing in backend systems, full-stack web applications, AI/ML, and Web3.",
    images: ["https://solomonilemona.dev/og.svg"],
  },
  verification: {
    google: "TODO",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.svg" type="image/svg+xml" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen font-sans antialiased">
        {children}
        <WhatsAppLink floating />
      </body>
    </html>
  );
}
