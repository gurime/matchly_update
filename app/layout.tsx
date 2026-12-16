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
  title: "Matchly | Find The Right One",
  description: "Matchly is a dating app that helps you find the right match based on your preferences and interests.",
  keywords: ["dating app", "matchmaking", "find love", "relationships", "dating","coaching","matchly"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">{children}</body>
    </html>
  );
}
