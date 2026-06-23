import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "REVŌ | Laptop Diagnosis & System Stability for Students, Qingdao",
    template: "%s | REVŌ",
  },
  description:
    "Diagnostic-first laptop service for international students in Qingdao. We find the exact issue before any repair. ¥20 diagnosis. No fix without your approval.",
  keywords: [
    "laptop repair Qingdao students",
    "laptop overheating fix China",
    "slow laptop fix Windows student",
    "MacBook repair student China",
    "laptop diagnosis service",
    "student tech support Qingdao",
    "VPN setup international students China",
    "laptop repair near me student",
    "Qingdao laptop repair English speaking",
    "university laptop repair service",
    "Shandong University laptop help",
    "system stability service",
  ],
  openGraph: {
    title: "REVŌ | Diagnostic-first laptop service for students in Qingdao",
    description:
      "We diagnose your laptop before any repair. ¥20. No fix without your approval. Built by a student for students.",
    url: "https://revo.tech",
    siteName: "REVŌ",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "REVŌ | Laptop Diagnosis for Students in Qingdao",
    description:
      "Diagnostic-first laptop service. ¥20 diagnosis. No fix without your approval.",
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

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "REVŌ",
    description:
      "Diagnostic-first system stability service for international students in Qingdao.",
    url: "https://revo.tech",
    telephone: "+86-177-6203-6814",
    priceRange: "¥20–¥180",
    areaServed: ["Qingdao", "Shandong"],
    founder: {
      "@type": "Person",
      name: "Ismail Chekrouni",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Laptop Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "System Diagnosis",
            description: "Complete 80-point diagnostic scan and detailed report",
            price: "20",
            priceCurrency: "CNY",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Stability Fix",
            description: "Software optimization, cooling repair, VPN configuration",
            price: "50",
            priceCurrency: "CNY",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Emergency Recovery",
            description: "Full system restoration with 30-day stability guarantee",
            price: "120",
            priceCurrency: "CNY",
          },
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I know you won't overcharge me?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You see the full diagnosis report and pricing before approving any fix. We only charge for work you explicitly approve.",
        },
      },
      {
        "@type": "Question",
        name: "What if you cannot fix my laptop?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If we cannot resolve your issue, there is no charge for the diagnosis. We only charge for successful fixes.",
        },
      },
      {
        "@type": "Question",
        name: "How long does a diagnosis take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most diagnoses take 20–30 minutes. We send you a full report with findings and recommended fixes within the same session.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to bring my laptop to you?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We operate in Qingdao and can work on your laptop at your location or a nearby meeting point. Contact us to arrange the best option.",
        },
      },
      {
        "@type": "Question",
        name: "Can you fix any laptop brand?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we work with all major brands including MacBook, Dell, HP, Lenovo, ASUS, Acer, and Huawei.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a warranty on your work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Deep system recovery services include a 30-day stability guarantee. If the same issue returns within 30 days, we fix it at no extra cost.",
        },
      },
    ],
  },
];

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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        {schemas.map((s, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))}
      </head>
      <body className="flex min-h-dvh flex-col bg-background text-foreground antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
