import { notFound } from "next/navigation";
import { GAME_PAGES, getGameBySlug, type GamePageData } from "../../data/gamePages";
import GameDetailClient, { type Game } from "./GameDetailClient";

export async function generateStaticParams() {
  return GAME_PAGES.map((g) => ({ slug: g.slug }));
}

function summary(game: GamePageData) {
  return {
    title: `${game.name} Mega888 | Julat RTP`,
    url: `https://tipsmega888.com/games/${game.slug}`,
    description: `Kenali ${game.name} dalam katalog Mega888. Semak julat simulasi RTP ${game.rtpMin}–${game.rtpMax}%, maksud volatiliti ${game.volatility.toLowerCase()} dan istilah ciri permainan.`,
  };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return {};
  const { title, description, url } = summary(game);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url,
      siteName: "TipsMega888",
      locale: "ms_MY",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: {
      index: true, follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

// Explain the catalogue labels without attributing unverified rules to a game version.
const meanings: Record<string, string> = {
  "Free Spins": "Putaran tambahan yang tertakluk pada syarat ciri bonus.",
  "Free Games": "Siri permainan tambahan. Bilangan pusingan boleh berbeza mengikut versi.",
  "Wild Symbol": "Simbol yang boleh menggantikan simbol lain. Pengecualian dinyatakan dalam jadual simbol.",
  "Scatter Bonus": "Ciri bonus yang dikaitkan dengan kemunculan simbol Scatter di ruang permainan.",
  "Scatter Pays": "Ganjaran yang dikira melalui simbol Scatter dan boleh bergantung pada bilangan simbol.",
  "Multiplier": "Faktor pengganda yang hanya terpakai pada hasil yang ditetapkan dalam peraturan.",
  "Expanding Wild": "Simbol Wild yang boleh meluas ke beberapa petak pada gelendong.",
  "Gamble Feature": "Ciri yang boleh menyebabkan kehilangan ganjaran sedia ada. Peraturannya bergantung pada versi.",
  "Stacked Symbols": "Beberapa simbol yang sama disusun berturut-turut pada satu gelendong.",
  "Bonus Round": "Pusingan khas yang menggunakan peraturan tersendiri di luar permainan asas.",
  "Progressive Jackpot": "Istilah bagi hadiah terkumpul yang nilainya boleh berubah. Katalog tidak menjejak nilai semasa.",
  "Wild Reel": "Gelendong yang berfungsi sebagai Wild apabila syarat tertentu dipenuhi.",
  "Re-Spins": "Putaran semula sebahagian atau semua gelendong mengikut peraturan ciri.",
  "Multiplier Trail": "Paparan tahap pengganda sepanjang satu siri peristiwa dalam permainan.",
  "Cascading Wins": "Simbol dalam kombinasi tertentu digantikan dengan simbol baharu dalam pusingan yang sama.",
  "Bonus Game": "Permainan tambahan dengan aturan berasingan daripada permainan utama.",
  "Mega Spin": "Nama ciri putaran khas. Maksud dan syarat tepatnya bergantung pada versi permainan.",
};

function catalogueEntry(source: GamePageData): Game {
  // Only pass fields used in this page to the client. Older generated copy is not a data source.
  const { slug, name, icon, originalName, category, rtpMin, rtpMax, volatility, features } = source;
  const relatedGames = source.relatedGames.flatMap((id) => {
    const match = getGameBySlug(id);
    return match ? [{ slug: match.slug, name: match.name, icon: match.icon }] : [];
  });
  const tips = features.map((feature) =>
    `${feature} — ${meanings[feature] ?? "Rujuk peraturan versi permainan untuk maksud ciri ini."}`
  );
  tips.push(`Padankan nama dan versi ${name} dengan jadual simbol dalam permainan. Nama ciri yang sama boleh mempunyai syarat berlainan.`);
  return {
    slug, name, icon, originalName, category, rtpMin, rtpMax, volatility, features, relatedGames, tips,
    description: `TipsMega888 menyenaraikan ${name} dalam kategori ${category}. Scanner menggunakan julat ${rtpMin}% hingga ${rtpMax}% untuk simulasi katalog. Ia tidak mengakses pelayan operator, sejarah pusingan atau penjana nombor rawak permainan.`,
    faq: [
      {
        q: `Adakah ${rtpMin}–${rtpMax}% kadar rasmi ${name}?`,
        a: "Itu ialah julat tetapan simulasi. Untuk menyemak kadar teori rasmi, cari maklumat RTP bagi versi yang sepadan dalam peraturan permainan atau dokumen penerbit.",
      },
      {
        q: `Mengapa dua bacaan ${name} boleh berbeza?`,
        a: `Scanner boleh memaparkan nilai berbeza dalam julat katalog seluas ${rtpMax - rtpMin} mata peratusan. Perbezaan itu tidak menunjukkan perubahan pada sistem operator.`,
      },
      {
        q: `Bolehkah scanner meramal bila ciri ${features[0]} akan muncul?`,
        a: "Tidak. Senarai ciri hanya menerangkan istilah dalam katalog. Masa semakan dan bacaan scanner tidak menentukan hasil pusingan seterusnya.",
      },
    ],
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = getGameBySlug(slug);
  if (!source) return notFound();
  const game = catalogueEntry(source);
  const { title, description, url } = summary(source);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      url,
      description,
      inLanguage: "ms-MY",
      about: {
        "@type": "Game",
        name: game.name,
        genre: game.category,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://tipsmega888.com/" },
        { "@type": "ListItem", position: 2, name: "Games", item: "https://tipsmega888.com/games" },
        { "@type": "ListItem", position: 3, name: game.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "ms-MY",
      mainEntity: game.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      ))}
      <GameDetailClient game={game} />
    </>
  );
}
