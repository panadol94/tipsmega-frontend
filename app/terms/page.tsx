import Link from "next/link";
import SharedPageNav from "../ui/SharedPageNav";

export const metadata = {
  title: "Terma Penggunaan Scanner dan Kandungan",
  description: "Baca terma penggunaan TipsMega888 mengenai akses akaun, simulasi scanner RTP, kandungan panduan, hak milik dan pautan ke laman pihak ketiga.",
  alternates: { canonical: "https://tipsmega888.com/terms" },
  openGraph: {
    title: "Terma Penggunaan Scanner dan Kandungan | TipsMega888",
    description: "Baca terma penggunaan TipsMega888 mengenai akses akaun, simulasi scanner RTP, kandungan panduan, hak milik dan pautan ke laman pihak ketiga.",
    url: "https://tipsmega888.com/terms",
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "website",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Terma Penggunaan Scanner dan Kandungan | TipsMega888" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Terma Penggunaan Scanner dan Kandungan | TipsMega888",
    description: "Baca terma penggunaan TipsMega888 mengenai akses akaun, simulasi scanner RTP, kandungan panduan, hak milik dan pautan ke laman pihak ketiga.",
    images: ["/og-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function TermsPage() {
  return (
    <SharedPageNav>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "2rem 1rem 5rem" }}>
      <nav style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "1rem" }}>
        <Link href="/" style={{ color: "#64748b" }}>Home</Link>
        {" › "}
        <span style={{ color: "#ef4444" }}>Terms of Use</span>
      </nav>

      <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.8rem" }}>Terms of Use</h1>
      <p style={{ color: "#94a3b8", lineHeight: 1.8 }}>
        Dengan mengakses atau menggunakan TipsMega888, anda bersetuju untuk mematuhi terma penggunaan asas ini.
        Tujuannya adalah untuk memastikan penggunaan laman yang teratur, selamat, dan adil untuk semua pengguna.
      </p>

      <div style={{ display: "grid", gap: "1rem", marginTop: "1.5rem" }}>
        {[
          ["Penggunaan laman", "Anda bertanggungjawab menggunakan laman secara sah dan tidak menyalahgunakan mana-mana fungsi, termasuk pendaftaran akaun berulang, spam, atau cubaan memintas sistem keselamatan dan had penggunaan."],
          ["Kandungan & panduan", "Semua artikel, tips, senarai rujukan, dan paparan analisis di laman ini disediakan untuk tujuan maklumat dan rujukan umum. Kandungan tidak boleh dianggap sebagai jaminan hasil, nasihat kewangan, atau jaminan kemenangan. Scanner memaparkan simulasi berdasarkan katalog permainan. Angka yang dipaparkan tidak mengesahkan transaksi atau baki akaun. Nama dalam direktori Trusted juga tidak menjamin pembayaran oleh pihak yang disenaraikan. Sebagai contoh, angka dalam katalog merujuk kepada simulasi. Ia tidak menunjukkan baki akaun, keberhasilan transaksi atau tempoh bayaran sebenar. Gunakan label yang dipaparkan bersama angka itu apabila membacanya di luar konteks halaman asal."],
          ["Akaun pengguna", "Jika anda mendaftar akaun, anda bertanggungjawab memastikan maklumat yang diberikan adalah betul dan tidak menyamar sebagai pihak lain. Kami berhak mengehadkan atau menamatkan akses jika berlaku penyalahgunaan."],
          ["Ketersediaan servis", "Kami boleh mengubah, menghentikan, atau mengemaskini mana-mana ciri laman pada bila-bila masa tanpa notis awal, termasuk scanner RTP, referral atau halaman komuniti. Jika scanner memaparkan tempoh menunggu, rujuk bahagian Help untuk penerangan penunjuk tersebut. Mesej berkaitan format ID pula merujuk kepada input pada laman ini. Ia tidak mengesahkan status akaun di tempat lain."],
          ["Hak milik kandungan", "Reka bentuk, kandungan editorial, susun atur, dan elemen penjenamaan laman adalah hak milik pemilik laman atau rakan kandungan masing-masing dan tidak boleh disalin semula tanpa kebenaran."],
          ["Had tanggungjawab", "Pemilik laman tidak bertanggungjawab ke atas sebarang kerugian, gangguan, kehilangan data, atau keputusan penggunaan pihak ketiga yang timbul daripada penggunaan laman atau kandungan yang dipaparkan. Nama yang serupa pada dua laman tidak menunjukkan bahawa kedua-duanya diurus oleh pihak yang sama. Semak identiti pihak yang dihubungi."],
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
