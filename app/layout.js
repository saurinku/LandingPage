import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

// TODO: set NEXT_PUBLIC_SITE_URL after you choose the domain.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://saurinku.com";

const description =
  "Saurinku is one group of businesses built for movement: logistics, data, autos, foods and properties.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saurinku — Your Speed",
    template: "%s — Saurinku",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Saurinku",
    title: "Saurinku — Your Speed",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saurinku — Your Speed",
    description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
