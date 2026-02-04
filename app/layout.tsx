import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["700"],
});

const baseUrl = "https://hybrid-hub.uk";

export const metadata: Metadata = {
  title: "365 | THE HYBRID HUB",
  description:
    "Performance wear for the modern athlete. Fitter. Faster. Stronger.",
  openGraph: {
    siteName: "HYBRID HUB",
    url: baseUrl,
    title: "365 | THE HYBRID HUB",
    type: "website",
    description:
      "Performance wear for the modern athlete. Fitter. Faster. Stronger.",
    images: [
      {
        url: `${baseUrl}/cdn/shop/files/HH_ICON_-01.jpg?v=1757583876`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "365 | THE HYBRID HUB",
    description:
      "Performance wear for the modern athlete. Fitter. Faster. Stronger.",
  },
  icons: {
    icon: `${baseUrl}/cdn/shop/files/HH_ICON_WHITE_ON_BLACK.jpg?crop=center&height=32&v=1757581939&width=32`,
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
        className={`${inter.variable} ${bricolage.variable} antialiased color-scheme-5`}
      >
        {children}
      </body>
    </html>
  );
}
