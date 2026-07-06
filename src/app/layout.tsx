import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Shining Pearl Industrial Co., Ltd. | Premium Building Materials Saudi Arabia",
  description: "Shining Pearl Industrial Co., Ltd. - Premium WPC doors, aluminum windows, and office partitions supplier in Riyadh, Saudi Arabia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body
        className={geistSans.variable + " " + geistMono.variable + " h-full antialiased"}
      >
        {children}
      </body>
    </html>
  );
}