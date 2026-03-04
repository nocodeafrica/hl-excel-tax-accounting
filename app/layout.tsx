import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Excel Tax & Accounting | Precision Financial Services in Durban",
  description: "Expert tax strategy, flawless bookkeeping, and SARS compliance for Durban businesses. We bring clarity to your numbers so you can focus on growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${jakarta.variable} ${inter.variable} font-body antialiased selection:bg-champagne selection:text-oxford`}>
        {children}
      </body>
    </html>
  );
}
