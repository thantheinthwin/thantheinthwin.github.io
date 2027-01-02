import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Inter, Noto_Sans_Myanmar } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import StructuredData from "./structured-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Burmese text only. Not preloaded: browsers fetch it when a page has Burmese
// on it, so every other page costs nothing extra.
const notoSansMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "600", "700"],
  variable: "--font-myanmar",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thantheinthwin.vercel.app"),
  // every page's title ends with the name, so search results and tabs say
  // whose site it is; the home page sets its own full title
  title: {
    default: "Thant Hein Thwin · Lead Full Stack & AI Engineer",
    template: "%s · Thant Hein Thwin",
  },
  description:
    "Portfolio of Thant Hein Thwin, a Lead Full Stack & AI Engineer building production web, mobile and AI platforms with TypeScript, React, Node.js, Python, Golang and AWS",
  manifest: "/manifest.json",
  keywords: [
    "Thant Hein Thwin",
    "Lead Full Stack & AI Engineer",
    "AI Engineering",
    "TypeScript",
    "Python",
    "React",
    "Next.js",
    "Node.js",
    "Golang",
    "AWS",
    "Portfolio",
    "Software Development",
    "Web Development",
    "Frontend",
    "Backend",
  ],
  authors: [{ name: "Thant Hein Thwin" }],
  creator: "Thant Hein Thwin",
  publisher: "Thant Hein Thwin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thantheinthwin.vercel.app",
    siteName: "Thant Hein Thwin Portfolio",
    title: "Thant Hein Thwin · Lead Full Stack & AI Engineer",
    description:
      "Portfolio of Thant Hein Thwin, a Lead Full Stack & AI Engineer building production web, mobile and AI platforms with TypeScript, React, Node.js, Python, Golang and AWS",
  },
  alternates: {
    canonical: "https://thantheinthwin.vercel.app",
  },
  category: "technology",
  classification: "Portfolio",
  other: {
    "theme-color": "#000000",
    "color-scheme": "dark",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <head>
        <meta name="google-site-verification" content="Zh346iq0FXIQFjBIzq1aaZupSsFofgjosbkEMbgmzNQ" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${notoSansMyanmar.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        <StructuredData />
        {children}
        <Analytics />
        <SpeedInsights />
        <Toaster />
      </body>
    </html>
  );
}
