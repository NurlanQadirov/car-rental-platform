import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@/app/globals.css";

/**
 * Admin panelin KÖK layoutu.
 *
 * Sayt (`app/[lang]`) və admin panel ayrı-ayrı kök layoutlara sahibdir, çünki
 * saytın `<html lang>` atributu URL-dəki dilə görə dəyişməlidir.
 * Admin panel həmişə azərbaycan dilindədir və axtarış sistemlərinə bağlıdır.
 */

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RentCar Admin",
  // Admin panel heç bir halda indekslənməməlidir.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
