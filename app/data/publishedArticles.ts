import { BLOG_ARTICLES as source, type BlogArticle as Original } from './blogArticles';
import { BLOG_REDIRECTS, BLOG_NOINDEX_SLUGS } from './blogRedirects';
import revisions from './articleRevisions.json';
import { GAME_PAGES } from './gamePages';

// Older records contain optional cover images even when the generator omits the field from its interface.
declare module './blogArticles' {
  interface BlogArticle { featuredImage?: string }
}
export type BlogArticle = Original & { searchTitle?: string };
const revisionsBySlug: Record<string, Pick<BlogArticle, 'title' | 'description' | 'content' | 'faq'>> = revisions;
const searchTitles: Record<string,string> = {
  "cara-menang-mega888": "Mega888 dan Mitos Peluang Menang Setiap Spin",
  "apa-itu-rtp-mega888": "Apa Itu RTP Mega888 dan Bagaimana Ia Dikira?",
  "mega888-scam-elak": "Scam Mega888 di WhatsApp dan Bukti Bayaran",
  "mega888-download-panduan-lengkap-2026": "Panduan Mega888 untuk Android, iOS dan PC",
  "mega888-download-ios-terbaru-2026": "Mega888 iOS dan Semakan Aplikasi iPhone",
  "mega888-download-android-apk-terbaru-2026": "Panduan APK Mega888 untuk Android",
  "mega888-free-credit-no-deposit-2026": "Kredit Percuma Mega888 dan Syarat Tawaran",
  "mega888-register-akaun-baru-2026": "Pendaftaran Akaun Mega888 dan Semakan ID",
  "mega888-withdraw-cepat-malaysia-2026": "Status Withdraw Mega888 dan Bukti Transaksi",
  "mega888-test-id-percuma-cara-guna-2026": "Test ID Mega888 dan Batas Kredit Demo",
  "game-mega888-untuk-pemula-modal-kecil": "Mega888 dan Risiko Mengejar Kerugian",
  "mega888-deposit-cara-ewallet-malaysia-2026": "Rekod Deposit Mega888 dan E-Wallet",
  "group-whatsapp-mega888-malaysia-2026": "Cara Menilai Testimoni WhatsApp Mega888",
  "mega888-trusted-agent-checklist-malaysia-2026": "Senarai Semak Trusted Agent Mega888",
  "download-mega888-apk-selamat-malaysia-2026": "Cara Menilai Sumber APK Mega888 Malaysia"
};
const gameSlugs = new Set(GAME_PAGES.map(game => game.slug));
const canonicalArticle = (slug: string) => BLOG_REDIRECTS[slug] || slug;
const validArticles = new Set(source.map(a => a.slug).filter(s => !BLOG_NOINDEX_SLUGS.has(s) && !BLOG_REDIRECTS[s]));

// Correct links in authored HTML as well as related cards. Keep fragments and query strings.
function directLinks(body: string) {
  return body.replace(/(href=["'])(?:https?:\/\/(?:www\.)?tipsmega888\.com)?\/(blog\/[a-zA-Z0-9-]+|scan)(?=["'?#])/g,
    (_, start: string, path: string) => {
      if (path === 'scan') return start + '/';
      if (path === 'blog/mega888-login-link-terkini-2026') return start + '/mega888';
      return start + '/blog/' + canonicalArticle(path.slice(5));
    });
}

export const BLOG_ARTICLES: BlogArticle[] = source.map(article => {
  const revision = revisionsBySlug[article.slug];
  const revised = revision && article.updatedAt <= '2026-12-30' ? revision : null;
  const entry = {...article, ...revised};
  const description = entry.slug === 'group-whatsapp-mega888-malaysia-2026'
    ? 'Nilai testimoni kumpulan WhatsApp Mega888. Semak sumber tangkap layar, pendedahan komisen dan perkara yang tidak dapat dibuktikan oleh pujian.'
    : entry.description;
  const content = directLinks(entry.content);
  const relatedArticles = Array.from(new Set(entry.relatedArticles.map(canonicalArticle)))
    .filter(slug => validArticles.has(slug) && slug !== entry.slug);
  const relatedGames = entry.relatedGames.filter(slug => gameSlugs.has(slug));
  const modified = revised || content !== article.content || relatedArticles.join() !== article.relatedArticles.join() ||
    relatedGames.length !== article.relatedGames.length || description !== article.description;
  return {...entry, description, content, relatedGames, relatedArticles,
    searchTitle: revised ? revised.title : searchTitles[entry.slug] || entry.title,
    updatedAt: modified && article.updatedAt < '2026-12-30' ? '2026-12-30' : article.updatedAt };
});

export const getArticleBySlug = (slug: string) => BLOG_ARTICLES.find(a => a.slug === slug);
