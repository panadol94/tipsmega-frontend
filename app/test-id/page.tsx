import TestIdClient from "./TestIdClient";
import SharedPageNav from "../ui/SharedPageNav";

export const metadata = {
  title: "Test ID Mega888 dan Had Akaun Demo",
  description: "Lihat contoh paparan Test ID Mega888, maksud label status dan perbezaan antara kredit demo, ID scanner dan maklumat akaun sebenar.",
  alternates: { canonical: "https://tipsmega888.com/test-id" },
  openGraph: {
    title: "Test ID Mega888 dan Had Akaun Demo | TipsMega888",
    description: "Lihat contoh paparan Test ID Mega888, maksud label status dan perbezaan antara kredit demo, ID scanner dan maklumat akaun sebenar.",
    url: "https://tipsmega888.com/test-id",
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "website",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Test ID Mega888 dan Had Akaun Demo | TipsMega888" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Test ID Mega888 dan Had Akaun Demo | TipsMega888",
    description: "Lihat contoh paparan Test ID Mega888, maksud label status dan perbezaan antara kredit demo, ID scanner dan maklumat akaun sebenar.",
    images: ["/og-image.webp"],
  },
};

export default function TestIdPage() {
  return (
    <SharedPageNav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://tipsmega888.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Test ID Mega888",
                item: "https://tipsmega888.com/test-id",
              },
            ],
          }),
        }}
      />
      
      <TestIdClient />
    </SharedPageNav>
  );
}
