
import Link from "next/link";
import SharedPageNav from "../ui/SharedPageNav";

export const metadata = {
  title: "Tentang Scanner RTP dan Direktori Mega888",
  description: "Kenali fungsi TipsMega888 di Malaysia, cara membaca simulasi RTP berasaskan katalog dan batas maklumat dalam senarai syarikat kasino.",
  alternates: { canonical: "https://tipsmega888.com/about" },
  openGraph: {
    title: "Tentang Scanner RTP dan Direktori Mega888 | TipsMega888",
    description: "Kenali fungsi TipsMega888 di Malaysia, cara membaca simulasi RTP berasaskan katalog dan batas maklumat dalam senarai syarikat kasino.",
    url: "https://tipsmega888.com/about",
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "website",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Tentang Scanner RTP dan Direktori Mega888 | TipsMega888" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Tentang Scanner RTP dan Direktori Mega888 | TipsMega888",
    description: "Kenali fungsi TipsMega888 di Malaysia, cara membaca simulasi RTP berasaskan katalog dan batas maklumat dalam senarai syarikat kasino.",
    images: ["/og-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function AboutPage() {
  return (
    <SharedPageNav>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "2rem 1rem 5rem" }}>
      <nav style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "1rem" }}>
        <Link href="/" style={{ color: "#64748b" }}>Home</Link>
        {" › "}
        <span style={{ color: "#ef4444" }}>About</span>
      </nav>

      <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.8rem" }}>About TipsMega888</h1>
      <p style={{ color: "#94a3b8", lineHeight: 1.8 }}>
        TipsMega888 menghimpunkan scanner RTP slot Mega888, panduan pengguna dan direktori syarikat kasino untuk pembaca di Malaysia.
        Setiap bahagian menjawab soalan berbeza. Kenali sumber bacaan scanner dan maksud label dalam direktori sebelum menggunakan maklumat ini.
      </p>

      <div style={{ display: "grid", gap: "1rem", marginTop: "1.5rem" }}>
        {[
          ["Apa yang ada di sini", "Di halaman utama, scanner memaparkan simulasi daripada katalog permainan. Halaman Games menyenaraikan permainan mengikut nama. Gunakan nama yang sama apabila membandingkan maklumat pada kedua-dua halaman. Versi atau tetapan permainan yang berbeza boleh mempunyai angka teori yang berlainan. Sebagai contoh, dua judul yang berkongsi tema laut mungkin menggunakan simbol dan nama yang berlainan. Rujuk tajuk penuh pada halaman permainan untuk membezakan kedua-duanya."],
          ["Cara membaca angka RTP", "RTP ialah peratus pulangan teori dalam jangka panjang. Angka pada scanner ialah bacaan indikatif berasaskan katalog. Scanner tidak membaca transaksi operator, baki akaun atau keputusan putaran berikutnya. Perubahan angka pada skrin tidak membuktikan bahawa peluang menang telah berubah. Jika dua tangkap layar menunjukkan peratusan yang berlainan, perhatikan label paparan dan sumber angkanya. Perbezaan antara kedua-dua skrin tidak menerangkan untung rugi seseorang."],
          ["Cara guna laman", "Untuk isu format ID atau tempoh menunggu antara imbasan, buka Help. Untuk memahami perbezaan antara pulangan teori dan keputusan satu sesi, lihat panduan RTP di Blog. Jika masalah melibatkan log masuk, catat mesej ralat tanpa menyertakan kata laluan atau kod pengesahan. Untuk membezakan masalah paparan dengan masalah akaun, catat halaman yang dibuka dan mesej ralat yang tepat. Padamkan ID pengguna sebelum berkongsi gambar skrin untuk tujuan bantuan."],
          ["Maksud senarai Trusted", "Bahagian Trusted memaparkan nama dan maklumat rujukan syarikat. Label itu tidak mengesahkan lesen, identiti wakil atau pembayaran. Dua akaun yang menggunakan logo yang sama boleh dikendalikan oleh pihak berbeza. Semak nama syarikat dan alamat laman secara berasingan sebelum berkongsi maklumat. Semak nama pada profil, alamat destinasi dan tarikh maklumat yang dipetik. Jika butirannya bercanggah, jangan gunakan skor pada kad sebagai pengganti bukti."],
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
