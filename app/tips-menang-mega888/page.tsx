import TipsArticle, { Section, Faq } from "../ui/TipsArticle";

const URL_ = "https://tipsmega888.com/tips-menang-mega888";
const TITLE = "Tips Menang Mega888: Apa Yang Boleh Dikawal";
const DESC =
  "Tips menang Mega888 yang jujur: bezakan perkara yang anda kawal (modal, saiz bet, masa) daripada yang tidak (keputusan putaran), dan cara mengelak mitos.";

const SECTIONS: Section[] = [
  {
    id: "dua-kumpulan",
    heading: "Dua kumpulan perkara: dikawal vs tidak dikawal",
    paras: [
      "Setiap panduan menang yang serius bermula dengan pengasingan ini. Jika anda campurkan kedua-duanya, anda akan percaya pada janji yang tidak mungkin ditunaikan.",
      "Yang anda kawal: jumlah wang dimasukkan, saiz pertaruhan, tempoh bermain, permainan yang dipilih, dan sama ada platform membayar. Yang tidak anda kawal: keputusan setiap putaran, kitaran bonus dan “nasib” hari itu.",
    ],
    bullets: [
      "Dikawal → boleh dioptimumkan dengan disiplin.",
      "Tidak dikawal → tidak boleh diramal oleh sesiapa, termasuk penjual tips.",
    ],
  },
  {
    id: "matematik",
    heading: "Matematik asas yang menentukan hasil jangka panjang",
    paras: [
      "RTP 96% bermaksud secara teori RM4 hilang bagi setiap RM100 yang dipertaruhkan dalam tempoh sangat panjang. Dalam sesi pendek, angka sebenar boleh jauh lebih tinggi atau lebih rendah — itu turun naik biasa, bukan tanda “server panas” atau “server sejuk”.",
      "Kesimpulan praktikal: yang menentukan sama ada anda masih ada wang selepas 30 minit bukan pemilihan permainan ajaib, tetapi berapa banyak anda pertaruhkan setiap putaran dan berapa lama anda bermain.",
    ],
    links: [
      { href: "/blog/apa-itu-rtp-mega888", label: "Apa itu RTP" },
      { href: "/blog/volatiliti-slot-mega888", label: "Volatiliti slot" },
    ],
  },
  {
    id: "saiz-bet",
    heading: "Saiz pertaruhan: formula 1–2%",
    paras: [
      "Guna peratus daripada modal sesi, bukan nombor bulat. Modal RM100 → RM1 hingga RM2 satu putaran. Bila modal turun 50%, turunkan saiz bet atau berhenti.",
      "Menaikkan bet selepas kekalahan berturut-turut ialah cara paling biasa modal habis dalam beberapa minit. Ia kelihatan seperti strategi, tetapi sebenarnya emosi yang diberi nama.",
    ],
    links: [{ href: "/blog/bankroll-management-slot", label: "Pengurusan bankroll" }],
  },
  {
    id: "mitos",
    heading: "Mitos yang perlu dibuang",
    bullets: [
      "“Tekan stop pada masa tepat boleh tukar hasil” — animasi bukan keputusan.",
      "“Slot ini sudah lama kosong, mesti keluar” — setiap putaran bebas.",
      "“Ada setting dalaman untuk menang” — tiada akses sedemikian untuk orang luar.",
      "“Kumpulan VIP beri pola menang setiap hari” — jika benar, ia tidak akan dijual.",
    ],
    paras: [
      "Mitos ini bertahan kerana ia memberi rasa kawalan. Rasa kawalan yang salah lebih berbahaya daripada ketiadaan kawalan, sebab ia membuatkan anda bertaruh lebih lama.",
    ],
    links: [{ href: "/blog/cara-menang-mega888", label: "Ujian resit RM500" }],
  },
  {
    id: "pengeluaran",
    heading: "Menang di skrin bukan menang di bank",
    paras: [
      "Ramai pemain berjaya dalam permainan tetapi gagal pada peringkat pengeluaran: terma turnover, had minimum, dokumen, atau ejen yang meminta bayaran tambahan sebelum “melepaskan” kemenangan.",
      "Sebelum deposit, pastikan anda tahu syarat pengeluaran. Selepas menang, keluarkan sebahagian dan simpan bukti transaksi.",
    ],
    links: [
      { href: "/trusted", label: "Semak ejen trusted" },
      { href: "/blog/mega888-withdraw-cepat-malaysia-2026", label: "Panduan pengeluaran" },
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "Boleh ke menang Mega888 secara konsisten?",
    a: "Anda boleh mengurus modal supaya sesi bertahan lebih lama dan mengelak kerugian besar, tetapi anda tidak boleh mengubah kebarangkalian setiap putaran. Sesiapa yang mendakwa sebaliknya sedang menjual sesuatu.",
  },
  {
    q: "Permainan mana paling mudah menang?",
    a: "Tiada permainan “paling mudah menang”. Yang berbeza ialah volatiliti dan kekerapan bayaran. Pilih mengikut saiz modal dan tempoh sesi anda, bukan mengikut dakwaan orang lain.",
  },
  {
    q: "Perlu ke ikut pola orang lain?",
    a: "Tidak. Pola yang dikongsi dalam kumpulan WhatsApp tidak mengubah RNG. Yang berguna ialah had modal, had masa dan senarai permainan yang anda faham.",
  },
];

export const metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["tips menang mega888", "cara menang mega888", "strategi mega888", "tips mega888", "modal kecil mega888"],
  alternates: { canonical: URL_ },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL_,
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "article",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Tips menang Mega888" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <TipsArticle
      url={URL_}
      title={TITLE}
      description={DESC}
      h1="Tips Menang Mega888"
      keyword="tips menang mega888, strategi, saiz bet, mitos slot"
      intro={[
        "Kebanyakan “tips menang Mega888” di internet menjanjikan sesuatu yang tidak mungkin: meramal putaran. Halaman ini mengambil arah bertentangan — memisahkan perkara yang benar-benar boleh anda kawal daripada yang tidak, kemudian mengoptimumkan bahagian yang anda kawal.",
        "Hasilnya bukan jaminan menang. Hasilnya ialah kawalan kos: sesi yang tidak menghabiskan modal dalam sepuluh minit, dan keputusan yang tidak dibuat kerana emosi.",
      ]}
      sections={SECTIONS}
      faqs={FAQS}
      related={[
        { href: "/tips-mega888", label: "Panduan penuh Tips Mega888" },
        { href: "/tips-mega888-hari-ini", label: "Tips Mega888 hari ini" },
        { href: "/tips-main-mega888-untuk-pemula", label: "Tips main untuk pemula" },
        { href: "/blog/top-slot-mega888", label: "Senarai slot popular" },
      ]}
    />
  );
}
