import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coding Studio - Jasa Pembuatan Website, Dashboard & Sistem Internal",
  description: "Coding Studio Software House menyediakan jasa pembuatan website kustom, landing page premium, dashboard admin, dan sistem internal untuk UMKM, sekolah, instansi, dan startup. Pengerjaan profesional, cepat, & responsif.",
  keywords: "jasa website, pembuatan website, software house, landing page, dashboard admin, sistem internal, umkm, sekolah, startup, coding studio, coding studio software house",
  authors: [{ name: "Coding Studio" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="bg-white text-slate-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
