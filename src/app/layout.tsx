import type { Metadata } from "next";
import { Geist_Mono, Manrope, Newsreader } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Kalpana Traders | SPARS Electric · SPARS Battery · Killa Electronics",
  description:
    "Kalpana Traders — multi-brand manufacturing group. SPARS Electric, SPARS Battery, Killa Electronics from Noida, India.",
  icons: {
    icon: "/brands/kalpana-traders-logo.svg",
    apple: "/brands/kalpana-traders-logo.svg",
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
      className={`${geistMono.variable} ${manrope.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
