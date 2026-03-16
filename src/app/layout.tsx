import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui-custom/FloatingWhatsApp";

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
    default: "Core Health Physiotherapy & Rehab Center | Advanced Care in Vapi",
    template: "%s | Core Health Physiotherapy"
  },
  description: "Get advanced physiotherapy & spine care in Vapi for back pain, knee pain, sciatica & sports injury recovery at Core Health Physiotherapy & Rehab Center.",
  keywords: ["Physiotherapy Vapi", "Core Health Physiotherapy", "Spinal Decompression Vapi", "Back Pain Treatment Vapi", "Sports Rehab Vapi", "Dr. Hemangi Patel", "Physiotherapist near me"],
  authors: [{ name: "Core Health Team" }],
  creator: "Core Health Physiotherapy & Rehab Center",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://corephysio.in",
    siteName: "Core Health Physiotherapy",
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
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
