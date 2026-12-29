

import InfoClient from "./InfoClient";
import SharedPageNav from "../ui/SharedPageNav";

export const metadata = {
  title: "Cara Baca Scanner RTP Mega888",
  description: "Fahami sumber julat RTP, cara membaca keputusan simulasi dan sebab ID atau masa semakan tidak boleh meramal hasil permainan.",
  openGraph: {
    title: "Cara Baca Scanner RTP Mega888",
    description: "Fahami sumber julat RTP, cara membaca keputusan simulasi dan sebab ID atau masa semakan tidak boleh meramal hasil permainan.",
    url: "https://tipsmega888.com/info",
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "article",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Panduan AI Scanner TipsMega888",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cara Baca Scanner RTP Mega888",
    description: "Fahami sumber julat RTP, cara membaca keputusan simulasi dan sebab ID atau masa semakan tidak boleh meramal hasil permainan.",
    images: ["/og-image.webp"],
  },
  alternates: {
    canonical: "https://tipsmega888.com/info",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Page() {
  return (
    <SharedPageNav>
      {/* SEO Meta Tags via JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Panduan Guna RTP Scanner TipsMega888",
            "description": "Panduan ringkas tentang cara guna scanner, cara baca keputusan RTP, dan perkara penting yang perlu difahami sebelum menggunakan RTP Scanner di TipsMega888.",
            "url": "https://tipsmega888.com/info",
            "inLanguage": "ms-MY",
            "publisher": {
              "@type": "Organization",
              "name": "TipsMega888",
              "url": "https://tipsmega888.com"
            }
          })
        }}
      />
      <InfoClient />
    </SharedPageNav>
  );
}