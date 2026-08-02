import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Абдуллох Бойбеков | Frontend Developer",
  description:
    "Портфолио Frontend-разработчика Абдуллоха Бойбекова. React, TypeScript, Next.js и современные веб-приложения.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <link href="/AB.png" rel="icon" type="image/x-icon" />
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#030712] text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
