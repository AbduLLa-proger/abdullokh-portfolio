import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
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
        className={`${manrope.variable} min-h-screen bg-[#030712] text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
