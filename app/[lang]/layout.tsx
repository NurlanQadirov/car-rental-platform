import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@/app/globals.css"; 
import SmoothScroll from "@/app/components/SmoothScroll";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap', 
});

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
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}