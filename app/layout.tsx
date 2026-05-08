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
  title: {
    default: "HomeFix - Your Trusted Home Services",
    template: "%s | HomeFix",
  },

  description:
    "HomeFix provides trusted home services like cleaning, plumbing, electrician, and repair at your doorstep.",

  keywords: [
    "home services",
    "cleaning",
    "plumber",
    "electrician",
    "repair services",
    "homefix",
  ],

  authors: [{ name: "Sameer" }],
  creator: "Sameer",
  publisher: "HomeFix",

  metadataBase: new URL("https://yourwebsite.com"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "HomeFix - Home Services Platform",
    description:
      "Book trusted professionals for cleaning, plumbing, electrician and more.",
    url: "https://yourwebsite.com",
    siteName: "HomeFix",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HomeFix Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "HomeFix - Home Services",
    description:
      "Get professional home services at your doorstep with HomeFix.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  category: "services",

  verification: {
    google: "your-google-site-verification-code",
  },

  other: {
    "theme-color": "#ffffff",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
