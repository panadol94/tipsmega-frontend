import SharedPageNav from "../ui/SharedPageNav";

export const metadata = {
  title: "Penafian Scanner RTP dan Senarai Syarikat",
  description: "Fahami had simulasi RTP, maksud penyenaraian syarikat serta tanggungjawab pengguna ketika membaca panduan dan mengikuti pautan pihak ketiga.",
  alternates: { canonical: "https://tipsmega888.com/disclaimer" },
  openGraph: {
    title: "Penafian Scanner RTP dan Senarai Syarikat | TipsMega888",
    description: "Fahami had simulasi RTP, maksud penyenaraian syarikat serta tanggungjawab pengguna ketika membaca panduan dan mengikuti pautan pihak ketiga.",
    url: "https://tipsmega888.com/disclaimer",
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "website",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Penafian Scanner RTP dan Senarai Syarikat | TipsMega888" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Penafian Scanner RTP dan Senarai Syarikat | TipsMega888",
    description: "Fahami had simulasi RTP, maksud penyenaraian syarikat serta tanggungjawab pengguna ketika membaca panduan dan mengikuti pautan pihak ketiga.",
    images: ["/og-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function DisclaimerPage() {
  return (
    <SharedPageNav>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "2rem 1rem 5rem" }}>
        {/* Breadcrumb */}
        <nav style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "1rem" }}>
          <a href="/" style={{ color: "#64748b", textDecoration: "none" }}>Home</a>
          {" › "}
          <span style={{ color: "#ef4444" }}>Disclaimer</span>
        </nav>

        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.8rem" }}>Disclaimer</h1>
        <p style={{ color: "#94a3b8", lineHeight: 1.8 }}>
          Semua maklumat di TipsMega888 disediakan untuk tujuan rujukan umum, pendidikan kandungan, dan panduan penggunaan laman.
          Kami tidak memberi jaminan terhadap hasil tertentu, keputusan menang, atau prestasi mana-mana platform pihak ketiga.
        </p>

        <div style={{ display: "grid", gap: "1rem", marginTop: "1.5rem" }}>
          {[
            ["Tiada jaminan keputusan", "Sebarang tips, analisis, atau kandungan yang diterbitkan tidak menjamin kemenangan, keuntungan, atau pulangan tertentu. Scanner menghasilkan simulasi rujukan berasaskan katalog. Nilai yang berubah antara dua imbasan tidak menunjukkan transaksi sebenar pada pelayan operator atau keputusan putaran yang akan datang. Pengguna bertanggungjawab sepenuhnya terhadap keputusan sendiri. Contohnya, perbezaan dua mata peratusan antara dua bacaan hanya menunjukkan perubahan angka paparan. Ia tidak memberitahu berapa banyak pusingan berlaku atau berapa jumlah wang yang diterima oleh sesiapa."],
            ["Maklumat pihak ketiga", "Laman mungkin memaut kepada sumber, komuniti, atau penyedia pihak ketiga. Nama dalam direktori Trusted tidak mengesahkan identiti wakil, status lesen atau keupayaan syarikat membuat bayaran. Kami tidak mengawal dan tidak menjamin kandungan, operasi, atau polisi pihak ketiga tersebut. Jika nama profil dan nama pada halaman tujuan berbeza, jangan andaikan kedua-duanya dikendalikan oleh syarikat yang sama. Catat alamat yang anda lihat dan semak sumber asal kenyataan itu."],
            ["Kandungan boleh berubah", "Artikel, senarai, metadata, dan kandungan panduan boleh berubah dari semasa ke semasa. Kami berusaha memastikan kandungan relevan, tetapi tidak menjamin semua maklumat sentiasa lengkap atau terkini. Semak tarikh terbit dan tarikh pindaan secara berasingan. Gambar yang dikongsi semula hari ini mungkin diambil daripada artikel lama atau versi aplikasi yang berlainan."],
            ["Tiada hubungan rasmi", "Melainkan dinyatakan secara jelas, halaman ini tidak semestinya mewakili, dimiliki, atau dioperasikan oleh mana-mana jenama pihak ketiga yang disebut dalam artikel atau halaman rujukan. Sebutan sesuatu jenama dalam contoh atau perbandingan bertujuan mengenal pasti subjek yang dibincangkan. Gambar dan logo pada paparan itu sahaja tidak membuktikan hubungan perniagaan."],
            ["Penggunaan atas risiko sendiri", "Dengan menggunakan halaman ini, anda memahami bahawa semua penggunaan kandungan, pautan, dan ciri yang tersedia adalah atas risiko dan pertimbangan anda sendiri."],
          ].map(([title, body]) => (
            <section
              key={title}
              style={{
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                padding: "1rem",
              }}
            >
              <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 8 }}>{title}</h2>
              <p style={{ color: "#cbd5e1", lineHeight: 1.8, margin: 0 }}>{body}</p>
            </section>
          ))}
        </div>
      </div>
    </SharedPageNav>
  );
}
