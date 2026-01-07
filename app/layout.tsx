import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Elton Souza | Software Engineer",
    template: "%s | Elton Souza",
  },
  description:
    "Portfolio of Elton Souza, a Software Engineer focused on Front-end, scalability and performance.",
  keywords: [
    "Software Engineer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Performance",
    "Scalability",
    "Elton Souza",
  ],
  authors: [{ name: "Elton Souza" }],
  creator: "Elton Souza",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://elton-souza.com",
    title: "Elton Souza | Software Engineer",
    description:
      "Portfolio of Elton Souza, a Software Engineer focused on Front-end, scalability and performance.",
    siteName: "Elton Souza Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elton Souza | Software Engineer",
    description:
      "Portfolio of Elton Souza, a Software Engineer focused on Front-end, scalability and performance.",
    creator: "@eltossouza",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="antialiased bg-background text-text font-sans"
        suppressHydrationWarning
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
