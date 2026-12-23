import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
variable: "--font-geist-sans",
subsets: ["latin"],
});

const geistMono = Geist_Mono({
variable: "--font-geist-mono",
subsets: ["latin"],
});

export const metadata: Metadata = {
metadataBase: new URL("https://Matchli.com"), // Update with your live domain

title: {
default: "Matchli | Find The Right One",
template: "%s | Matchli", // Subpages become e.g. "How It Works | Matchli"
},
description:
"Tired of endless swiping? Matchli connects you with dedicated dating coaches who guide you to the right match—no algorithms, just real support.",
keywords: [
"dating app",
"dating coach",
"matchmaking",
"find love",
"serious relationships",
"guided dating",
"Matchli",
],

openGraph: {
type: "website",
locale: "en_US",
url: "/",
siteName: "Matchli",
title: "Matchli | Find The Right One",
description:
"Tired of endless swiping? Matchli connects you with dedicated dating coaches who guide you to the right match—no algorithms, just real support.",
images: [
{
url: "/og-image.png", // 1200x630px image placed in your /public folder
width: 1200,
height: 630,
alt: "Matchli - Find The Right One with Dedicated Dating Coaches",
},
],
},

twitter: {
card: "summary_large_image",
title: "Matchli | Find The Right One",
description:
"Tired of endless swiping? MatcMatchlihly connects you with dedicated dating coaches who guide you to the right match—no algorithms, just real support.",
images: ["/og-image.png"],
},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
return (
<html
lang="en"
className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
<body className="min-h-full flex flex-col">{children}<Toaster position="top-center" /></body>
</html>
);
}
