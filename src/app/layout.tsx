import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stillness Collective | Premium Meditation Community",
  description:
    "An exclusive meditation community offering transformative group experiences in extraordinary spaces. Join our curated gatherings for deep stillness and meaningful connection.",
  keywords: [
    "meditation",
    "mindfulness",
    "community",
    "wellness",
    "retreats",
    "stillness",
  ],
  openGraph: {
    title: "Stillness Collective | Premium Meditation Community",
    description:
      "An exclusive meditation community offering transformative group experiences in extraordinary spaces.",
    type: "website",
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
      className={`${cormorantGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-ivory">
        {children}
      </body>
    </html>
  );
}
