import Link from "next/link";
import SharedPageNav from "../ui/SharedPageNav";

export const metadata = {
  title: "Bantuan Scanner RTP Mega888 dan Format ID",
  description: "Semak format ID 12 digit, punca butang START SCAN belum aktif, tempoh menunggu dan cara membaca simulasi RTP berdasarkan katalog permainan.",
  alternates: { canonical: "https://tipsmega888.com/help" },
  openGraph: {
    title: "Bantuan Scanner RTP Mega888 dan Format ID | TipsMega888",
    description: "Semak format ID 12 digit, punca butang START SCAN belum aktif, tempoh menunggu dan cara membaca simulasi RTP berdasarkan katalog permainan.",
    url: "https://tipsmega888.com/help",
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "website",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Bantuan Scanner RTP Mega888 dan Format ID | TipsMega888" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Bantuan Scanner RTP Mega888 dan Format ID | TipsMega888",
    description: "Semak format ID 12 digit, punca butang START SCAN belum aktif, tempoh menunggu dan cara membaca simulasi RTP berdasarkan katalog permainan.",
    images: ["/og-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const HELP_FAQS = [
  {
    q: "Apa itu RTP?",
    a: "RTP (Return to Player) menerangkan purata pulangan teori bagi jumlah pertaruhan dalam jangka panjang. Misalnya, RTP teori 95% tidak bermakna 95 daripada setiap 100 putaran akan menang. Kekerapan menang dan nilai setiap bayaran ialah dua ukuran berbeza. Dua permainan dengan purata teori yang sama juga boleh mempunyai agihan pulangan yang berlainan.",
  },
  {
    q: "Dari mana datangnya bacaan scanner?",
    a: "Scanner menggunakan katalog permainan untuk menghasilkan simulasi rujukan. Ia tidak menerima data langsung daripada operator atau membaca keputusan putaran pada akaun anda. Perubahan bacaan tidak menunjukkan bahawa seseorang akan menang dan tidak menentukan waktu untuk bermain. Perhatikan nama permainan dan julat rujukannya. Jika anda membandingkan dua tangkap layar, semak bahawa kedua-duanya memaparkan tajuk yang sama. Masa pada tangkap layar hanya menunjukkan bila paparan itu dilihat.",
  },
  {
    q: "Mengapa butang START SCAN belum aktif?",
    a: "Butang kekal tidak aktif jika format ID belum lengkap, imbasan masih berjalan atau tempoh menunggu dua minit belum tamat. Semak kiraan digit di sebelah medan ID. Jika pemasa dipaparkan, tunggu sehingga kiraan tamat. Anda tidak perlu menekan butang berulang kali. Jika masalah kekal, catat jenis pelayar, waktu kejadian dan teks ralat pada skrin. Lindungi nombor ID dalam tangkap layar sebelum berkongsi maklumat dengan sokongan.",
  },
];

export default function HelpPage() {
    return (
        <SharedPageNav>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: HELP_FAQS.map((item) => ({
                    "@type": "Question",
                    name: item.q,
                    acceptedAnswer: { "@type": "Answer", text: item.a },
                  })),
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
                    { "@type": "ListItem", position: 2, name: "Help & Panduan", item: "https://tipsmega888.com/help" },
                  ],
                }),
              }}
            />
            <div className="app-wrap">
                <div className="app-shell">
                    {/* Page Header */}
                    <div className="page-header">
                        <div
                            className="page-header-eyebrow"
                            style={{
                                border: "1px solid rgba(123,215,255,0.25)",
                                background: "rgba(123,215,255,0.08)",
                                color: "#fca5a5",
                            }}
                        >
                            <span>❓</span> Panduan
                        </div>
                        <h1
                            className="text-transparent bg-clip-text bg-gradient-to-r from-red-200 via-white to-red-300"
                            style={{ fontStyle: "italic", fontWeight: 900 }}
                        >
                            Help &amp; Panduan
                        </h1>
                        <p>
                            Semak syarat input di halaman utama dan lihat cara mentafsir bacaan scanner RTP Mega888.
                        </p>
                    </div>

                    {/* Scanner Guide */}
                    <section
                        className="section-card"
                        style={{ borderColor: "rgba(123,215,255,0.2)", background: "linear-gradient(180deg, rgba(123,215,255,0.05), rgba(8,15,30,0.4))" }}
                    >
                        <h2
                            className="text-lg font-bold mb-4 flex items-center gap-2"
                            style={{ color: "#fca5a5" }}
                        >
                            📡 Cara Guna Scanner RTP
                        </h2>
                        <ol className="space-y-3" style={{ color: "rgba(255,255,255,0.75)" }}>
                            <li className="flex gap-3 items-start">
                                <span
                                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                                    style={{
                                        background: "rgba(123,215,255,0.15)",
                                        border: "1px solid rgba(123,215,255,0.3)",
                                        color: "#fca5a5",
                                    }}
                                >
                                    1
                                </span>
                                <div>
                                    <p className="font-semibold text-white">Masukkan ID Mega888 Anda</p>
                                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                                        Gunakan 12 digit bermula dengan 1, 2 atau 09. Kekalkan sifar pertama jika ID bermula dengan 09. Jangan masukkan kata laluan atau kod pengesahan.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-3 items-start">
                                <span
                                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                                    style={{
                                        background: "rgba(123,215,255,0.15)",
                                        border: "1px solid rgba(123,215,255,0.3)",
                                        color: "#fca5a5",
                                    }}
                                >
                                    2
                                </span>
                                <div>
                                    <p className="font-semibold text-white">Tekan &ldquo;START SCAN&rdquo;</p>
                                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                                        Tunggu sehingga imbasan selesai. Status Ready menunjukkan format ID diterima. Status ini tidak mengesahkan identiti pemilik akaun.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-3 items-start">
                                <span
                                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                                    style={{
                                        background: "rgba(123,215,255,0.15)",
                                        border: "1px solid rgba(123,215,255,0.3)",
                                        color: "#fca5a5",
                                    }}
                                >
                                    3
                                </span>
                                <div>
                                    <p className="font-semibold text-white">Baca simulasi RTP</p>
                                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                                        Bacaan keseluruhan dan angka bagi setiap permainan merujuk kepada simulasi katalog. Jika dua permainan menunjukkan nilai yang sama, keputusan setiap sesi masih boleh berbeza.
                                    </p>
                                </div>
                            </li>
                        </ol>
                    </section>

                    {/* FAQ */}
                    <section
                        className="section-card"
                        style={{ borderColor: "rgba(168,85,247,0.2)", background: "linear-gradient(180deg, rgba(168,85,247,0.05), rgba(8,15,30,0.4))" }}
                    >
                        <h2
                            className="text-lg font-bold mb-4"
                            style={{ color: "#c084fc" }}
                        >
                            ❓ Soalan Lazim
                        </h2>
                        <div className="space-y-3">
                            {HELP_FAQS.map((faq) => (
                                <details
                                    key={faq.q}
                                    className="group"
                                    style={{
                                        borderRadius: "12px",
                                        border: "1px solid rgba(255,255,255,0.06)",
                                        background: "rgba(0,0,0,0.2)",
                                        padding: "0.75rem 1rem",
                                    }}
                                >
                                    <summary
                                        className="flex items-center justify-between cursor-pointer font-semibold"
                                        style={{ color: "rgba(255,255,255,0.88)" }}
                                    >
                                        {faq.q}
                                        <span
                                            className="text-xs transition-transform group-open:rotate-180"
                                            style={{ color: "rgba(255,255,255,0.4)" }}
                                        >
                                            ▼
                                        </span>
                                    </summary>
                                    <p
                                        className="mt-2 text-sm leading-relaxed"
                                        style={{ color: "rgba(255,255,255,0.6)" }}
                                    >
                                        {faq.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </section>

                    {/* Links */}
                    <section className="grid grid-cols-2 gap-3">
                        {[
                            { href: "/disclaimer", emoji: "⚠️", label: "Disclaimer", border: "rgba(239,68,68,0.3)" },
                            { href: "/privacy-policy", emoji: "🔒", label: "Privacy Policy", border: "rgba(59,130,246,0.3)" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="section-card text-center transition-colors"
                                style={{ borderColor: item.border }}
                            >
                                <div className="text-2xl mb-1.5">{item.emoji}</div>
                                <div className="font-bold text-sm text-white">{item.label}</div>
                            </Link>
                        ))}
                    </section>
                </div>
            </div>
        </SharedPageNav>
    );
}
