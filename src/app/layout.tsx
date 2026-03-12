import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CorePhysio | Advanced Physiotherapy & Spine Care in Ahmedabad",
    template: "%s | CorePhysio"
  },
  description: "Get advanced physiotherapy & spine care in Ahmedabad for back pain, neck pain, sciatica & post-surgery recovery at CoreHealth Physiotherapy Center.",
  keywords: ["Physiotherapy Ahmedabad", "Spinal Decompression Ahmedabad", "Back Pain Treatment", "Sports Rehab", "Physiotherapist near me"],
  authors: [{ name: "CorePhysio Team" }],
  creator: "CorePhysio",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://corephysio.in",
    siteName: "CorePhysio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
