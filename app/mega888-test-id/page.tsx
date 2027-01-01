import TipsArticle, { Section, Faq } from "../ui/TipsArticle";

const URL_ = "https://tipsmega888.com/mega888-test-id";
const TITLE = "Mega888 Test ID: Akaun Demo (test1–test10000) & Had Ia";
const DESC =
  "Mega888 test ID ialah akaun demo dikongsi (test1–test10000, kata laluan Aa1234). Ini cara login, apa yang boleh diuji, dan had penting: kredit demo tak boleh dikeluarkan.";

const SECTIONS: Section[] = [
  {
    id: "apa-itu",
    heading: "Apa itu Mega888 test ID",
    paras: [
      "Test ID ialah akaun demo yang dikongsi ramai orang. Ia dimuatkan dengan kredit mainan (tiada nilai tunai) dan diberikan oleh ejen atau laman rujukan supaya orang boleh melihat bahagian dalam aplikasi tanpa deposit.",
      "Kerana ia dikongsi, akaun itu bukan milik anda: sesiapa boleh menggunakannya pada masa sama, dan pemiliknya boleh menukar kata laluan atau mematikannya bila-bila masa.",
    ],
  },
  {
    id: "username",
    heading: "Username dan kata laluan yang biasa dipaparkan",
    paras: [
      "Corak yang sama muncul di banyak laman ejen dan rujukan: username daripada test1 hingga test10000, dengan kata laluan Aa1234. Sesetengah laman memaparkan huruf kecil (aa1234) — kata laluan adalah sensitif huruf besar/kecil.",
    ],
    bullets: [
      "Username: test1 hingga test10000 (contoh test5390)",
      "Kata laluan: Aa1234",
      "Jika satu nombor gagal, cuba nombor lain dalam julat yang sama.",
    ],
  },
  {
    id: "cara-login",
    heading: "Cara login",
    bullets: [
      "Pasang aplikasi Mega888 yang asli untuk peranti anda (Android APK, iOS, atau Windows).",
      "Buka skrin login dan taip username testN dalam ruangan USER NAME.",
      "Taip Aa1234 dalam ruangan PASSWORD.",
      "Tekan LOGIN — lobi permainan akan dibuka.",
      "Jika gagal, cuba nombor lain; akaun dikongsi mungkin sedang digunakan atau dikosongkan.",
    ],
    links: [{ href: "/test-id", label: "Halaman Test ID (versi ringkas)" }],
  },
  {
    id: "had",
    heading: "Had penting yang ramai terlepas",
    bullets: [
      "Kredit demo tidak boleh dikeluarkan — tiada wang sebenar di dalamnya.",
      "Jangan masukkan maklumat peribadi atau pembayaran pada akaun demo yang dikongsi.",
      "Keputusan demo tidak meramal keputusan wang sebenar; kedua-duanya RNG yang sama, tetapi sesi pendek boleh berbeza banyak.",
      "Jangan kongsi kata laluan akaun sebenar anda dengan sesiapa yang mendakwa boleh “aktifkan” kemenangan.",
    ],
  },
  {
    id: "guna-dengan-baik",
    heading: "Cara guna Test ID dengan baik",
    paras: [
      "Gunakan ia untuk tiga perkara sahaja: melihat rentak permainan (kekerapan bayaran kecil), menguji sama ada telefon anda lancar dengan permainan berat, dan memahami paytable sebelum bermain wang sebenar.",
      "Jangan gunakan ia untuk “mencari corak” — 50 putaran demo tidak membuktikan apa-apa tentang putaran seterusnya.",
    ],
    links: [
      { href: "/tips-main-mega888-untuk-pemula", label: "Panduan pemula: 6 langkah" },
      { href: "/cara-menang-mega888", label: "Cara menang yang boleh diuji" },
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: "Apakah username dan kata laluan test ID Mega888?",
    a: "Corak yang biasa dipaparkan ialah username test1 hingga test10000 dengan kata laluan Aa1234 (huruf A besar). Nilai ini diterbitkan oleh banyak laman ejen dan boleh berubah; cuba nombor lain jika satu gagal.",
  },
  {
    q: "Boleh ke keluarkan wang dari test ID?",
    a: "Tidak. Kredit test ID ialah kredit mainan tanpa nilai tunai. Untuk mengeluarkan wang, anda perlu akaun sebenar dan memenuhi syarat pengeluaran platform.",
  },
  {
    q: "Test ID sama ke dengan free credit?",
    a: "Tidak. Test ID ialah akaun demo dikongsi. Free credit biasanya ditambah pada akaun sebenar anda sendiri dan tertakluk kepada syarat turnover.",
  },
  {
    q: "Kenapa test ID saya tak boleh login?",
    a: "Kerana akaun itu dikongsi: mungkin sedang digunakan, kreditnya habis, atau dimatikan. Cuba nombor lain dalam julat test1-test10000, dan pastikan aplikasi yang dipasang ialah versi asli.",
  },
];

export const metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["mega888 test id", "id test mega888", "mega888 demo", "test1 test10000 mega888", "cara login test id mega888"],
  alternates: { canonical: URL_ },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL_,
    siteName: "TipsMega888",
    locale: "ms_MY",
    type: "article",
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: "Mega888 Test ID" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <TipsArticle
      url={URL_}
      title={TITLE}
      description={DESC}
      h1="Mega888 Test ID"
      keyword="mega888 test id, akaun demo, test1-test10000, Aa1234, cara login"
      intro={[
        "Mega888 test ID ialah akaun demo yang dikongsi — biasanya username test1 hingga test10000 dengan kata laluan Aa1234. Ia membolehkan anda melihat bahagian dalam aplikasi tanpa deposit, tetapi kreditnya tiada nilai tunai.",
        "Halaman ini menerangkan cara login, apa yang boleh diuji, dan had yang ramai pemain terlepas.",
      ]}
      sections={SECTIONS}
      faqs={FAQS}
      related={[
        { href: "/test-id", label: "Test ID — halaman ringkas" },
        { href: "/tips-main-mega888-untuk-pemula", label: "Panduan pemula" },
        { href: "/cara-hack-mega888", label: "Kenapa hack tak berfungsi" },
        { href: "/tips-mega888", label: "Panduan Tips Mega888" },
      ]}
    />
  );
}
