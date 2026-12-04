
import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ayra Shelters | Building Beyond Boundaries",
    template: "%s | Ayra Shelters",
  },
  description:
    "Discover Ayra Shelters, a real estate and construction company focused on quality, innovation and system-driven development.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" id="top">
      <body
        className={`${manrope.variable} ${inter.variable} antialiased`}
        suppressHydrationWarning
      >
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
