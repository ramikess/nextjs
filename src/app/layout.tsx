import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mon App",
  description: "App Next.js + API Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <nav style={{ padding: "1rem 2rem", borderBottom: "1px solid #ddd", display: "flex", gap: 16 }}>
          <Link href="/">Accueil</Link>
          <Link href="/users">Utilisateurs</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}