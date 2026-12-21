import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { StickyCallBar } from "@/components/StickyCallBar/StickyCallBar";
import { AnalyticsTracker } from "@/components/AnalyticsTracker/AnalyticsTracker";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nartechnique.com'),
  title: "Nar Technique | Bay Area Handyman Services",
  description: "Expert TV mounting, appliance installation, and handyman services in San Mateo & the Bay Area.",
  openGraph: {
    title: "Nar Technique | Bay Area Handyman Services",
    description: "Expert TV mounting, appliance installation, and handyman services in San Mateo & the Bay Area.",
    url: "https://www.nartechnique.com/",
    type: "website",
    images: [{ url: "/hero_handyman_tv_clean.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nar Technique | Bay Area Handyman Services",
    description: "Expert TV mounting, appliance installation, and handyman services in San Mateo & the Bay Area.",
    images: ["/hero_handyman_tv_clean.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Nar Technique",
  "image": "https://www.nartechnique.com/logo.svg",
  "url": "https://www.nartechnique.com",
  "telephone": "+16507409472",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Burlingame",
    "addressRegion": "CA",
    "addressCountry": "US"
  },
  "areaServed": ["Burlingame", "San Mateo", "San Bruno", "Millbrae", "Foster City", "Belmont", "San Carlos", "Redwood City", "Daly City", "San Francisco"],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:30",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:30",
      "closes": "18:00"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
          <meta name="impact-site-verification" content="c401fef9-3567-4522-b633-45f54ee139fd" />
          <link rel="icon" href="/nar-favicon.svg?v=6" type="image/svg+xml" />
          <link rel="shortcut icon" href="/nar-favicon.svg?v=6" type="image/svg+xml" />
        <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
  />
  <script
    async
    src="https://www.googletagmanager.com/gtag/js?id=G-T4KSN0CHBP"
  />
  <script
    dangerouslySetInnerHTML={{
      __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-T4KSN0CHBP');`,
    }}
  />
      </head>
      <body>
        <AnalyticsTracker />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
