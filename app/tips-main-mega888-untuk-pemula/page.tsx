import TipsArticle, { Section, Faq } from "../ui/TipsArticle";

const URL_ = "https://tipsmega888.com/tips-main-mega888-untuk-pemula";
const TITLE = "Tips Main Mega888 Untuk Pemula: Langkah Demi Langkah";
const DESC =
  "Tips main Mega888 untuk pemula: langkah daftar dengan selamat, deposit kecil, pilih permainan ikut volatiliti, uji demo dan fahami syarat pengeluaran.";

const SECTIONS: Section[] = [
  {
    id: "langkah-1",
    heading: "Langkah 1: Pilih platform dengan betul",
    paras: [
      "Sebelum bercakap tentang permainan, selesaikan bahagian paling penting: siapa yang memegang wang anda. Logo yang sama boleh digunakan oleh pihak berbeza, jadi semak nama syarikat dan alamat laman secara berasingan.",
    ],
    bullets: [
      "Semak terma pengeluaran: minimum, tempoh proses, dokumen diperlukan.",
      "Pastikan sokongan pelanggan mempunyai saluran rasmi dan jawapan bertulis.",
      "Elak individu yang meminta deposit ke akaun peribadi.",
    ],
    links: [{ href: "/trusted", label: "Direktori ejen trusted" }],
  },
  {
    id: "langkah-2",
    heading: "Langkah 2: Mula dengan modal kecil yang anda sanggup hilang",
    paras: [
      "Pemula tidak perlu modal besar untuk belajar. Mulakan dengan jumlah yang jika habis, hidup anda tidak berubah. Anggap ia kos belajar, bukan pelaburan.",
      "Satu kesilapan biasa: pemula mengejar “bonus besar” yang mengunci wang dengan syarat turnover tinggi, kemudian terpaksa bermain jauh lebih lama daripada yang dirancang.",
    ],
    links: [{ href: "/blog/game-mega888-untuk-pemula-modal-kecil", label: "Panduan modal kecil" }],
  },
  {
    id: "langkah-3",
    heading: "Langkah 3: Pilih permainan ikut volatiliti",
    paras: [
      "Volatiliti rendah hingga sederhana memberi kemenangan lebih kerap dengan jumlah kecil — sesuai untuk belajar. Volatiliti tinggi memberi ayunan besar dengan ciri bonus jarang; sesuai hanya jika modal anda membenarkan.",
      "Baca info permainan sebelum bertaruh: paytable, ciri khas, dan tetapan pertaruhan minimum. Ini lima minit yang menjimatkan banyak ringgit.",
    ],
    links: [{ href: "/blog/volatiliti-slot-mega888", label: "Volatiliti slot" }],
  },
  {
    id: "langkah-4",
    heading: "Langkah 4: Uji dalam demo dahulu",
    paras: [
      "Mod demo atau ID ujian membolehkan anda melihat kekerapan bonus dan rentak permainan tanpa mempertaruhkan wang. Ia bukan ramalan, tetapi ia menjawab soalan mudah: adakah anda selesa dengan ayunan permainan ini?",
      "Amaran: demo juga boleh memberi rasa yakin berlebihan. Kredit demo bukan wang, dan tabiat semasa demo jarang sama dengan tabiat semasa bermain wang sebenar.",
    ],
    links: [{ href: "/blog/mega888-test-id-percuma-cara-guna-2026", label: "Cara guna test ID" }],
  },
  {
    id: "langkah-5",
    heading: "Langkah 5: Tetapkan had dan hormati ia",
    paras: ["Sebelum putaran pertama, tulis tiga perkara: modal sesi, had kerugian, had masa. Bila mana-mana satu dicapai, sesi tamat."],
    bullets: [
      "Modal sesi: jumlah yang sanggup hilang hari ini.",
      "Had kerugian: contohnya 30–50% daripada modal sesi.",
      "Had masa: 20–40 minit, kemudian rehat.",
    ],
    links: [{ href: "/blog/bankroll-management-slot", label: "Pengurusan bankroll" }],
  },
  {
    id: "langkah-6",
    heading: "Langkah 6: Fahami pengeluaran sebelum menang",
    paras: [
      "Menang di skrin tidak sama dengan wang di bank. Ketahui had minimum pengeluaran, tempoh proses dan dokumen yang mungkin diminta. Simpan bukti transaksi dan tangkap layar status.",
    ],
    links: [
      { href: "/blog/mega888-withdraw-cepat-malaysia-2026", label: "Panduan pengeluaran" },
      { href: "/blog/mega888-original-vs-fake", label: "Asli vs tiruan" },
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "Berapa modal minimum untuk mula?",
    a: "Tiada angka universal. Yang penting ialah jumlah yang anda sanggup hilang tanpa menjejaskan komitmen lain, dan saiz pertaruhan 1–2% daripada jumlah itu supaya sesi bertahan lebih lama.",
  },
  {
    q: "Pemula patut pilih permainan apa?",
    a: "Mula dengan permainan bervolatiliti rendah hingga sederhana yang anda faham selepas membaca paytable. Elak permainan jackpot progresif semasa belajar kerana sebahagian pertaruhan pergi ke kolam hadiah.",
  },
  {
    q: "Perlu ke ikut kumpulan WhatsApp untuk tips?",
    a: "Tidak wajib. Kebanyakan kumpulan sebegitu berfungsi sebagai saluran promosi. Jika anda menyertainya, anggap setiap pautan sebagai iklan sehingga dibuktikan sebaliknya.",
  },
];

export const metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["tips main mega888 untuk pemula", "cara main mega888", "mega888 untuk beginner", "tips mega888", "modal kecil mega888"],
  alternates: { canonical: URL_ },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL_,
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "article",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Tips main Mega888 untuk pemula" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <TipsArticle
      url={URL_}
      title={TITLE}
      description={DESC}
      h1="Tips Main Mega888 Untuk Pemula"
      keyword="tips main mega888 untuk pemula, cara main, volatiliti, had sesi"
      intro={[
        "Jika anda baru mula, tips paling berguna bukan tentang permainan — ia tentang urutan: pilih platform dengan betul, masukkan jumlah kecil, fahami permainan, kemudian tetapkan had. Halaman ini menyusun enam langkah itu satu demi satu.",
        "Semua langkah di sini boleh disemak dan diuji sendiri. Tiada satu pun bergantung pada janji orang lain.",
      ]}
      sections={SECTIONS}
      faqs={FAQS}
      related={[
        { href: "/tips-mega888", label: "Panduan penuh Tips Mega888" },
        { href: "/tips-mega888-hari-ini", label: "Tips Mega888 hari ini" },
        { href: "/tips-menang-mega888", label: "Apa yang boleh dikawal" },
        { href: "/blog/mega888-minimum-deposit", label: "Deposit minimum" },
      ]}
    />
  );
}
