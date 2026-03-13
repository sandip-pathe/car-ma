import type { Metadata } from "next";
import { Syne, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Carbon Matter | Industrial Decarbonisation",
  description:
    "Carbon Matter builds modular retrofit carbon capture plants for steel, cement and aluminium sites.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body
        className="font-sans bg-furnace-black text-mineral-off-white antialiased selection:bg-mineral-teal selection:text-furnace-black"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
