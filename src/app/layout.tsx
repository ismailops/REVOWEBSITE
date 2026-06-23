import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "REVŌ | Laptop Diagnosis & System Recovery for Students in Qingdao",
    template: "%s | REVŌ",
  },
  description:
    "We diagnose and restore laptop performance for students in Qingdao. Transparent pricing, no repair without approval. ¥20 diagnosis.",
  keywords: [
    "laptop repair Qingdao",
    "laptop repair China student",
    "laptop overheating fix",
    "slow laptop fix Windows",
    "MacBook repair student China",
    "system optimization service",
    "student tech support Qingdao",
    "laptop diagnosis",
    "VPN setup China",
  ],
  openGraph: {
    title: "REVŌ | Your laptop should not slow down your life",
    description:
      "Professional laptop diagnosis and recovery for students in Qingdao. ¥20 diagnosis. Fix only after approval.",
    url: "https://revo.tech",
    siteName: "REVŌ",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://revo.tech"),
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "REVŌ",
  description:
    "Laptop diagnosis, system repair, and performance optimization service for students in Qingdao.",
  url: "https://revo.tech",
  telephone: "+86-177-6203-6814",
  priceRange: "¥20–¥180",
  areaServed: ["Qingdao", "Shandong"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Laptop Repair Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Laptop Diagnosis",
          description: "Complete system scan and detailed issue report",
          price: "20",
          priceCurrency: "CNY",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Software Fix",
          description: "OS optimization, driver fixes, malware removal",
          price: "50",
          priceCurrency: "CNY",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "VPN Setup",
          description: "Stable VPN configuration for international access",
          price: "60",
          priceCurrency: "CNY",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cooling Fix",
          description: "Thermal paste replacement, fan cleaning, ventilation",
          price: "80",
          priceCurrency: "CNY",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Deep System Recovery",
          description: "Full system restoration and performance tuning",
          price: "120",
          priceCurrency: "CNY",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh flex flex-col bg-background text-foreground antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
