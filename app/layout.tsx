import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll"; // <--- 1. İMPORT ET

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RentCarBaku",
  description: "Bakının ən eksklüziv avtomobil icarəsi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className={inter.className}>
        <SmoothScroll /> 
        {children}
      </body>
    </html>
  );
}