import TipsArticle, { Section, Faq } from "../ui/TipsArticle";

const URL_ = "https://tipsmega888.com/cara-hack-mega888";
const TITLE = "Cara Hack Mega888: Kenapa Semua “Hack” Itu Scam";
const DESC =
  "Cara hack Mega888 yang dijual di Telegram dan TikTok tidak berfungsi. Ini sebabnya — RNG di pelayan, bukan di telefon — dan 6 jenis scam yang perlu anda elak.";

const SECTIONS: Section[] = [
  {
    id: "kenapa-tak-boleh",
    heading: "Kenapa hack tidak boleh berfungsi",
    paras: [
      "Bila anda tekan SPIN, telefon anda menghantar permintaan ke pelayan permainan. Pelayan yang menjana keputusan menggunakan RNG, kemudian menghantar semula apa yang perlu dipaparkan. Tiada apa di dalam telefon anda — tiada aplikasi, skrip atau APK yang diubah suai — boleh masuk ke pelayan itu untuk memilih kemenangan.",
      "Ini bukan pendapat. Ia seni bina asas permainan dalam talian: peranti anda ialah cermin, pelayan ialah sumber kebenaran.",
    ],
  },
  {
    id: "enam-scam",
    heading: "Enam jenis “hack” yang anda akan jumpa",
    bullets: [
      "Aplikasi atau skrip hack — biasanya malware yang mencuri nama pengguna dan kata laluan anda.",
      "Penjual pola — “bet 0.5 lima kali, kemudian 5.0 pada 9 malam”. Anda bayar untuk nasihat rawak.",
      "ID menang — “ID ini sudah disetkan untuk menang, bayar RM100”. Tiada ID mempunyai peluang lebih baik.",
      "Ejen palsu — minta top-up melalui mereka untuk “bonus kredit”; wang lesap, kredit tidak masuk.",
      "Scam pemulihan — “saya boleh dapatkan balik wang anda”. Ini scam kedua yang menyasarkan mangsa.",
      "APK mod — nampak menang di skrin (modifikasi visual), tetapi baki sebenar di pelayan tidak berubah.",
    ],
  },
  {
    id: "risiko",
    heading: "Risiko sebenar jika anda cuba",
    paras: [
      "Memasang APK tidak sah bermakna anda memberi akses kepada fail yang tidak disemak. Dalam kes yang dilaporkan, fail sedemikian mengandungi perakam kekunci (mencuri kata laluan termasuk aplikasi bank), skrip penculikan sesi (mengosongkan baki selepas anda deposit) dan bot iklan yang menggunakan data anda.",
      "Selain itu, akaun anda boleh digantung oleh platform kerana melanggar terma — dan anda tidak akan mendapat semula baki.",
    ],
  },
  {
    id: "yang-boleh",
    heading: "Yang boleh anda buat sebagai ganti",
    bullets: [
      "Guna Test ID atau mod demo untuk belajar permainan tanpa wang sebenar.",
      "Pilih permainan dengan RTP lebih tinggi dan volatiliti yang sesuai dengan modal.",
      "Tetapkan had kerugian, sasaran cuci dan had masa sebelum mula.",
      "Muat turun aplikasi hanya daripada sumber yang anda percaya — bukan pautan rawak dalam kumpulan.",
      "Jika akaun digodam, tukar kata laluan serta-merta dan hubungi sokongan platform.",
    ],
    links: [
      { href: "/mega888-test-id", label: "Panduan Test ID" },
      { href: "/blog/mega888-scam-elak", label: "Tanda scam Mega888" },
      { href: "/cara-menang-mega888", label: "Cara menang yang boleh diuji" },
    ],
  },
  {
    id: "soalan-siasat",
    heading: "Soalan yang patut anda tanya kepada penjual “hack”",
    bullets: [
      "Kalau betul boleh menang, kenapa dijual kepada anda dan bukan digunakan sendiri?",
      "Boleh tunjuk rekod penuh (termasuk kerugian), bukan hanya tangkapan layar menang?",
      "Adakah alat itu memerlukan kata laluan akaun anda? Jika ya, itu amaran besar.",
      "Adakah anda perlu bayar “yuran pelepasan” sebelum kemenangan dikeluarkan?",
    ],
    paras: [
      "Jika mana-mana jawapan tidak jelas, anggap ia scam sehingga dibuktikan sebaliknya.",
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "Ada ke hack Mega888 yang betul-betul berfungsi?",
    a: "Tidak. Keputusan dijana oleh RNG di pelayan operator. Tiada aplikasi, skrip atau mod APK pada telefon anda boleh mengubah keputusan itu. Yang wujud hanyalah modifikasi paparan atau scam.",
  },
  {
    q: "Kenapa ada video nampak berjaya?",
    a: "Video boleh direkod berulang kali sehingga dapat satu keputusan menang, atau disunting. Rekod yang dipilih (hanya kemenangan ditunjuk) tidak membuktikan apa-apa tentang alat tersebut.",
  },
  {
    q: "Apa risiko guna APK mod?",
    a: "APK mod selalunya meminta kebenaran berlebihan dan boleh mengandungi malware — perakam kekunci, pencuri kata laluan, atau skrip yang mengosongkan baki. Akaun juga boleh digantung kerana melanggar terma.",
  },
  {
    q: "Kalau saya dah kena scam, apa perlu buat?",
    a: "Hentikan semua pembayaran, tukar kata laluan akaun (termasuk e-mel dan bank jika sama), simpan bukti transaksi, dan laporkan kepada platform serta pihak berkuasa. Jangan bayar sesiapa yang menawarkan “pulihkan wang”.",
  },
];

export const metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["cara hack mega888", "hack mega888", "mega888 hack", "script jackpot mega888", "apk mod mega888", "mega888 scam"],
  alternates: { canonical: URL_ },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL_,
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "article",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Cara hack Mega888" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <TipsArticle
      url={URL_}
      title={TITLE}
      description={DESC}
      h1="Cara Hack Mega888"
      keyword="cara hack mega888, scam, rng, apk mod, script jackpot"
      intro={[
        "Taip “cara hack mega888” dan anda akan jumpa ratusan halaman, video TikTok dan saluran Telegram yang menjual APK mod, “pola VIP” atau “ID menang”. Tiada satu pun berfungsi — dan halaman ini menerangkan sebabnya dengan jelas.",
        "Jika anda sedang mempertimbangkan untuk membayar RM100-RM300 untuk “alat”, baca ini dahulu. Wang itu boleh disimpan.",
      ]}
      sections={SECTIONS}
      faqs={FAQS}
      related={[
        { href: "/tips-mega888", label: "Panduan penuh Tips Mega888" },
        { href: "/cara-menang-mega888", label: "Cara menang yang boleh diuji" },
        { href: "/mega888-test-id", label: "Test ID: cara guna dengan selamat" },
        { href: "/blog/mega888-scam-elak", label: "Cara elak scam Mega888" },
      ]}
    />
  );
}
