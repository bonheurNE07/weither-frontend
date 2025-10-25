

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../providers/theme-provider";
import RootShell from "../components/layout";
import AppProviders from "../providers";
import { Footer } from "../components/footer";
import { InitMSW } from "./msw-init";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Weither — Modern Weather & Sensors",
  description: "A modern weather + sensors dashboard — prototype UI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppProviders>
          <ThemeProvider>
            <InitMSW />
            {children}
          </ThemeProvider>
        </AppProviders>
      </body>
    </html>
  );
}
