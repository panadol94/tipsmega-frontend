import TipsArticle, { Section, Faq } from "../ui/TipsArticle";

const URL_ = "https://tipsmega888.com/company-mega888";
const TITLE = "Company Mega888: Siapa Di Sebalik Jenama Ini?";
const DESC =
  "Company Mega888: apa yang diketahui umum — pengeluar permainan sejak 2017/2018, model B2B kepada platform dan ejen, jenama berbeza di setiap laman. Panduan semak sebelum percaya.";

const SECTIONS: Section[] = [
  {
    id: "apa-yang-diketahui",
    heading: "Apa yang diketahui umum tentang syarikat Mega888",
    paras: [
      "Mega888 diperkenalkan sebagai pembangun perisian permainan (game provider) yang berpangkalan di Asia Tenggara, mula beroperasi sekitar 2017-2018 mengikut laman-laman yang mengaku mewakilinya. Ia membangunkan permainan slot, tembak ikan dan permainan meja, kemudian membekalkannya kepada platform dan ejen yang menawarkan permainan itu kepada pemain.",
      "Perlu dijelaskan: laman-laman “rasmi” yang berbeza memberikan butiran yang berbeza (tahun penubuhan 2017 atau 2018, struktur syarikat, lesen). Tiada pendaftaran syarikat tunggal yang boleh disahkan secara terbuka untuk semua laman tersebut.",
    ],
  },
  {
    id: "model",
    heading: "Model perniagaan: B2B, bukan kasino terus",
    paras: [
      "Mega888 berfungsi sebagai pembekal permainan. Pemain biasanya bermain melalui platform atau ejen pihak ketiga — dan platform itulah yang memegang akaun, deposit dan pengeluaran anda.",
      "Maksud praktikalnya: jika berlaku masalah pembayaran, pihak yang bertanggungjawab ialah platform/ejen, bukan “Mega888” sebagai jenama permainan.",
    ],
    links: [{ href: "/trusted", label: "Direktori ejen trusted" }],
  },
  {
    id: "jenama-sama",
    heading: "Banyak laman guna nama yang sama",
    paras: [
      "Terdapat banyak domain yang menggunakan nama Mega888 — ada yang mendakwa “rasmi”, ada yang mendakwa “kumpulan”. Logo yang sama boleh digunakan oleh pengendali berbeza.",
      "Jadi jangan sesekali menggunakan nama domain atau logo sebagai bukti kesahihan. Semak perkara yang boleh disahkan: siapa yang menerima deposit anda, syarat pengeluaran, dan siapa yang menjawab apabila ada masalah.",
    ],
    bullets: [
      "Semak nama syarikat pada halaman terma & syarat.",
      "Semak alamat laman yang tepat (ejaan domain).",
      "Semak tempoh dan kaedah pengeluaran sebelum deposit.",
      "Elak individu yang meminta deposit ke akaun peribadi.",
    ],
    links: [{ href: "/blog/mega888-original-vs-fake", label: "Asli vs tiruan" }],
  },
  {
    id: "semak",
    heading: "Cara menyemak “company” yang anda berurusan",
    bullets: [
      "Adakah halaman terma menyatakan nama entiti dan bidang kuasa?",
      "Adakah sokongan pelanggan mempunyai saluran rasmi (bukan hanya WhatsApp peribadi)?",
      "Adakah ada aduan berulang tentang pengeluaran di forum awam?",
      "Adakah mereka meminta bayaran tambahan sebelum “melepaskan” kemenangan? Jika ya, berhenti.",
    ],
    paras: [
      "Jika mana-mana jawapan tidak memuaskan, jangan deposit. Tiada “company” yang boleh dipercayai hanya kerana namanya popular.",
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "Siapa pemilik Mega888?",
    a: "Tidak ada satu sumber awam yang boleh disahkan untuk pemilikan. Laman-laman yang mengaku wakil menyebut syarikat pembangun perisian yang bermula sekitar 2017-2018 di Asia Tenggara, tetapi butiran entiti berbeza antara laman.",
  },
  {
    q: "Mega888 ada lesen?",
    a: "Dakwaan lesen berbeza antara laman dan sukar disahkan secara terbuka. Anggap ia belum disahkan sehingga anda melihat nombor lesen yang boleh disemak pada pengawal selia yang berkaitan.",
  },
  {
    q: "Kenapa ada banyak laman “Mega888” berbeza?",
    a: "Kerana jenama ini digunakan oleh banyak pengendali dan ejen bebas. Logo dan nama yang sama tidak bermakna pengendali yang sama — sentiasa semak siapa yang memegang akaun dan wang anda.",
  },
  {
    q: "Siapa yang uruskan pengeluaran saya?",
    a: "Platform atau ejen tempat anda mendaftar, bukan pembangun permainan. Itu sebabnya semakan terma pengeluaran sebelum deposit adalah langkah paling penting.",
  },
];

export const metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["company mega888", "syarikat mega888", "pemilik mega888", "mega888 company", "mega888 rasmi"],
  alternates: { canonical: URL_ },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL_,
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "article",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Company Mega888" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <TipsArticle
      url={URL_}
      title={TITLE}
      description={DESC}
      h1="Company Mega888"
      keyword="company mega888, syarikat, pemilik, lesen, ejen"
      intro={[
        "Banyak laman mengaku “rasmi” dan menggunakan nama Mega888. Persoalan sebenar bukan siapa yang mendakwa dirinya Mega888, tetapi siapa yang menerima deposit anda dan siapa yang membayar semula.",
        "Halaman ini menerangkan apa yang diketahui umum tentang syarikat di sebalik jenama ini, model perniagaannya, dan cara menyemak sebelum anda percaya mana-mana pihak.",
      ]}
      sections={SECTIONS}
      faqs={FAQS}
      related={[
        { href: "/trusted", label: "Direktori ejen trusted" },
        { href: "/mega888-casino", label: "Mega888 casino: gambaran keseluruhan" },
        { href: "/blog/mega888-original-vs-fake", label: "Asli vs tiruan" },
        { href: "/tips-mega888", label: "Panduan Tips Mega888" },
      ]}
    />
  );
}
