import TipsArticle, { Section, Faq } from "../ui/TipsArticle";

const URL_ = "https://tipsmega888.com/mega888-casino";
const TITLE = "Mega888 Casino: Permainan, Deposit & Pengeluaran";
const DESC =
  "Gambaran Mega888 casino di Malaysia: jenis permainan, deposit minimum lazim, tempoh pengeluaran, bonus dan terma turnover. Semak ejen sebelum daftar.";

const SECTIONS: Section[] = [
  {
    id: "jenis",
    heading: "Jenis permainan yang ada",
    bullets: [
      "Slot — koleksi terbesar: klasik (Great Blue, Panther Moon, Highway Kings), video slot dan jackpot progresif.",
      "Tembak ikan (fishing) — Jackpot Fishing, Da Sheng Nao Hai dan seumpamanya; kos setiap tembakan berbeza.",
      "Permainan meja — Baccarat, Blackjack, Roulette, Sic Bo, Dragon Tiger.",
      "Arcade dan permainan ringan — sesi pendek, sesuai untuk rehat antara permainan berat.",
    ],
    links: [{ href: "/games", label: "Senarai penuh permainan" }],
  },
  {
    id: "deposit",
    heading: "Deposit dan pengeluaran: apa yang lazim",
    paras: [
      "Nilai di bawah ialah julat yang biasa diiklankan oleh platform Mega888 di Malaysia. Setiap platform menetapkan syarat sendiri — sahkan pada halaman terma sebelum deposit.",
    ],
    bullets: [
      "Deposit minimum: sekitar RM10 hingga RM30 (bergantung platform).",
      "Kaedah: FPX perbankan, Touch 'n Go, GrabPay, Boost, ShopeePay, kad bank.",
      "Pengeluaran: lazimnya beberapa minit hingga beberapa jam jika tiada semakan tambahan.",
      "Syarat bonus: turnover biasanya 5x hingga 25x — baca sebelum menuntut.",
    ],
    links: [
      { href: "/blog/mega888-minimum-deposit", label: "Deposit minimum" },
      { href: "/blog/mega888-withdraw-cepat-malaysia-2026", label: "Panduan pengeluaran" },
    ],
  },
  {
    id: "bonus",
    heading: "Bonus: cara menilai tanpa tertipu",
    paras: [
      "Bonus yang kelihatan besar selalunya mengunci wang anda dengan syarat turnover yang tinggi. Peraturan mudah: 5x atau lebih rendah = munasabah; 20x ke atas = jarang sesuai untuk modal kecil.",
      "Sebelum menuntut, tanya tiga soalan: berapa turnover, permainan mana yang layak, dan berapa had pengeluaran.",
    ],
  },
  {
    id: "semak-ejen",
    heading: "Semak ejen sebelum daftar",
    bullets: [
      "Nama syarikat dan alamat laman yang tepat.",
      "Terma pengeluaran: minimum, tempoh, dokumen.",
      "Saluran sokongan rasmi (bukan WhatsApp peribadi sahaja).",
      "Rekod aduan di forum awam tentang pengeluaran.",
    ],
    links: [
      { href: "/trusted", label: "Direktori trusted" },
      { href: "/company-mega888", label: "Siapa di sebalik jenama ini" },
    ],
  },
  {
    id: "ingat",
    heading: "Ingat sebelum daftar",
    paras: [
      "Mega888 casino ialah jenama permainan yang banyak digunakan di Malaysia, tetapi anda tidak bermain dengan “Mega888” secara langsung — anda bermain dengan platform yang memegang akaun anda.",
      "Bermain hanya dengan wang yang anda sanggup hilang, tetapkan had masa, dan berhenti bila had dicapai. Jika bermain sudah mengganggu kewangan anda, berhenti dan dapatkan bantuan.",
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "Mega888 casino ada di Malaysia?",
    a: "Mega888 ialah jenama permainan yang popular di Malaysia melalui platform dan ejen tempatan. Anda bermain melalui platform yang memegang akaun anda, bukan terus dengan syarikat permainan.",
  },
  {
    q: "Berapa deposit minimum Mega888?",
    a: "Lazimnya sekitar RM10 hingga RM30 bergantung platform. Semak halaman deposit platform anda untuk nilai tepat dan kaedah pembayaran yang disokong.",
  },
  {
    q: "Berapa lama pengeluaran?",
    a: "Ramai platform mengiklankan beberapa minit hingga beberapa jam. Masa sebenar bergantung pada kaedah, bank dan semakan tambahan (contohnya jika anda ada bonus aktif).",
  },
  {
    q: "Mega888 ada lesen?",
    a: "Dakwaan lesen berbeza antara laman dan sukar disahkan secara terbuka. Semak nombor lesen yang boleh disemak pada pengawal selia jika anda mahu kepastian.",
  },
];

export const metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["mega888 casino", "mega888 casino malaysia", "mega888 deposit minimum", "mega888 withdrawal", "mega888 bonus"],
  alternates: { canonical: URL_ },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL_,
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "article",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Mega888 Casino" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <TipsArticle
      url={URL_}
      title={TITLE}
      description={DESC}
      h1="Mega888 Casino"
      keyword="mega888 casino, permainan, deposit, pengeluaran, bonus"
      intro={[
        "Mega888 casino merujuk kepada rangkaian permainan jenama Mega888 yang ditawarkan melalui platform dan ejen di Malaysia. Halaman ini memberikan gambaran keseluruhan: jenis permainan, deposit dan pengeluaran lazim, bonus, dan cara menyemak ejen.",
        "Semua angka di bawah ialah julat yang biasa diiklankan — sahkan pada halaman terma platform anda sebelum deposit.",
      ]}
      sections={SECTIONS}
      faqs={FAQS}
      related={[
        { href: "/trusted", label: "Direktori ejen trusted" },
        { href: "/company-mega888", label: "Company Mega888" },
        { href: "/mega888-test-id", label: "Mega888 Test ID" },
        { href: "/tips-mega888", label: "Panduan Tips Mega888" },
      ]}
    />
  );
}
