import type { Metadata, Viewport } from "next";
import { Permanent_Marker, Bitter, Inter } from "next/font/google";
import "./globals.css";
import { BackgroundAudio } from "@/components/BackgroundAudio";
import { SoundProvider } from "@/components/SoundContext";

const permanentMarker = Permanent_Marker({
  variable: "--font-permanent-marker",
  subsets: ["latin"],
  weight: "400",
});

const bitter = Bitter({
  variable: "--font-bitter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Travel Personality Quiz",
  description: "Discover your travel personality type",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${permanentMarker.variable} ${bitter.variable} ${inter.variable} antialiased`}
      >
        <SoundProvider>
          <BackgroundAudio />
          {children}
        </SoundProvider>
      </body>
    </html>
  );
}
