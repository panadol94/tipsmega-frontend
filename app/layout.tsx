import "./globals.css";
import type { Metadata } from "next";
import ClientLayout from "./ClientLayout";
import BackgroundMusic from "@/components/BackgroundMusic";

export const metadata: Metadata = {
  metadataBase: new URL("https://tipsmega888.com"),
  title: {
    default: "Scanner RTP Mega888 dan Direktori Malaysia | TipsMega888",
    template: "%s | TipsMega888"
  },
  description:
    "Simulasi bacaan RTP melalui katalog slot Mega888, panduan semakan dan direktori Trusted Company untuk pengguna Malaysia.",
  openGraph: {
    title: "Scanner RTP Mega888 dan Direktori Malaysia | TipsMega888",
    description:
      "Simulasi bacaan RTP melalui katalog slot Mega888, panduan semakan dan direktori Trusted Company untuk pengguna Malaysia.",
    url: "https://tipsmega888.com",
    siteName: "Tips Mega888",
    locale: "ms_MY",
    type: "website",
    images: [
      {
        url: "https://tipsmega888.com/wins/win-4.jpg",
        width: 1200,
        height: 630,
        alt: "Scanner RTP Mega888 dan katalog permainan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scanner RTP Mega888 dan Direktori Malaysia | TipsMega888",
    description:
      "Simulasi bacaan RTP melalui katalog slot Mega888, panduan semakan dan direktori Trusted Company untuk pengguna Malaysia.",
    images: ["https://tipsmega888.com/wins/win-4.jpg"],
  },
  alternates: {
    canonical: "https://tipsmega888.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "TipsMega888",
      url: "https://tipsmega888.com",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "TipsMega888",
      url: "https://tipsmega888.com",
      logo: "https://tipsmega888.com/mega888.webp",
      description: "Katalog permainan, simulasi RTP dan direktori syarikat untuk pengguna Malaysia.",
      sameAs: [
        "https://www.facebook.com/tipsmega888",
        "https://www.tiktok.com/@tipsmega888"
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+60108691034",
        contactType: "customer support",
        areaServed: "MY",
        availableLanguage: "ms"
      }
    }
  ];

  return (
    <html lang="ms">
      <head>
        <link rel="stylesheet" href="/racing-premium-20260925.css" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
        <BackgroundMusic />
      </body>
    </html>
  );
}
