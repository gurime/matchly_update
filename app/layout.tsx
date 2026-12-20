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
metadataBase: new URL("https://matchly.com"), // Update with your live domain

title: {
default: "Matchly | Find The Right One",
template: "%s | Matchly", // Subpages become e.g. "How It Works | Matchly"
},
description:
"Tired of endless swiping? Matchly connects you with dedicated dating coaches who guide you to the right match—no algorithms, just real support.",
keywords: [
"dating app",
"dating coach",
"matchmaking",
"find love",
"serious relationships",
"guided dating",
"matchly",
],

openGraph: {
type: "website",
locale: "en_US",
url: "/",
siteName: "Matchly",
title: "Matchly | Find The Right One",
description:
"Tired of endless swiping? Matchly connects you with dedicated dating coaches who guide you to the right match—no algorithms, just real support.",
images: [
{
url: "/og-image.png", // 1200x630px image placed in your /public folder
width: 1200,
height: 630,
alt: "Matchly - Find The Right One with Dedicated Dating Coaches",
},
],
},

twitter: {
card: "summary_large_image",
title: "Matchly | Find The Right One",
description:
"Tired of endless swiping? Matchly connects you with dedicated dating coaches who guide you to the right match—no algorithms, just real support.",
images: ["/og-image.png"],
},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
return (
<html
lang="en"
className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
<body className="min-h-full flex flex-col">{children}</body>
</html>
);
}
