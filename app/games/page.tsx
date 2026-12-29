import Link from "next/link";
import { GAME_PAGES } from "../data/gamePages";
import SharedPageNav from "../ui/SharedPageNav";

export const metadata = {
  title: "Katalog Slot Mega888 dan Julat RTP",
  description: "Rujuk katalog slot Mega888 mengikut kategori, simbol dan tahap volatiliti. Bandingkan julat simulasi RTP dengan penerangan bagi setiap permainan.",
  alternates: { canonical: "https://tipsmega888.com/games" },
  openGraph: {
    title: "Katalog Slot Mega888 dan Julat RTP",
    description: "Rujuk katalog slot Mega888 mengikut kategori, simbol dan tahap volatiliti. Bandingkan julat simulasi RTP dengan penerangan bagi setiap permainan.",
    url: "https://tipsmega888.com/games",
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "website",
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

// Group games by category
function groupByCategory(games: typeof GAME_PAGES) {
  const groups: Record<string, typeof GAME_PAGES> = {};
  games.forEach((g) => {
    if (!groups[g.category]) groups[g.category] = [];
    groups[g.category].push(g);
  });
  return groups;
}

export default function GamesPage() {
  const grouped = groupByCategory(GAME_PAGES);
  const categories = Object.keys(grouped);

  return (
    <SharedPageNav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Semua Game Mega888",
            description: "Katalog permainan Mega888 mengikut kategori.",
            url: "https://tipsmega888.com/games",
            numberOfItems: GAME_PAGES.length,
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://tipsmega888.com" },
              { "@type": "ListItem", position: 2, name: "Games", item: "https://tipsmega888.com/games" },
            ],
          }),
        }}
      />

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "2rem 1rem" }}>
        <header style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem" }}>
            🎮 Semua Game Mega888
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1.05rem" }}>
            {GAME_PAGES.length} permainan dengan julat RTP katalog dan kategori volatiliti
          </p>
        </header>

        <div
          style={{
            marginBottom: "1.5rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "0.75rem",
          }}
        >
          {[
            {
              href: "/",
              title: "Simulasi RTP",
              note: "Lihat bacaan simulasi mengikut julat katalog.",
            },
            {
              href: "/mega888",
              title: "Mega888 Malaysia Hub",
              note: "Panduan login, download, trusted agent dan withdraw.",
            },
            {
              href: "/trusted",
              title: "Trusted Company",
              note: "Rujuk direktori syarikat dan had semakan.",
            },
            {
              href: "/blog",
              title: "Blog Tips & Strategi",
              note: "Panduan download, withdraw, trusted agent & more.",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                textDecoration: "none",
                color: "inherit",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                padding: "0.95rem 1rem",
              }}
            >
              <div style={{ fontWeight: 800, color: "#e2e8f0", marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: "0.82rem", color: "#94a3b8" }}>{item.note}</div>
            </Link>
          ))}
        </div>

        {categories.map((cat) => (
          <section key={cat} style={{ marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 8 }}>
              {grouped[cat][0].icon} {cat} ({grouped[cat].length} game)
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: "0.75rem",
              }}
            >
              {grouped[cat].map((game) => (
                <Link
                  key={game.slug}
                  href={`/games/${game.slug}`}
                  style={{
                    display: "block",
                    padding: "0.75rem 1rem",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    textDecoration: "none",
                    color: "inherit",
                    transition: "border-color 0.2s",
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: 4 }}>
                    {game.icon} {game.name}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    Julat: {game.rtpMin}%-{game.rtpMax}% &nbsp;|&nbsp; {game.volatility}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link href="/blog" style={{ color: "#ef4444", fontWeight: 600 }}>
            📝 Baca Tips & Strategi →
          </Link>
          <span style={{ margin: "0 1rem", color: "#334155" }}>|</span>
          <Link href="/" style={{ color: "#3b82f6", fontWeight: 600 }}>
            🏠 Kembali ke Halaman Utama
          </Link>
        </div>
      </div>
    </SharedPageNav>
  );
}
