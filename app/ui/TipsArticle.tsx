import Link from "next/link";
import SharedPageNav from "./SharedPageNav";

export type Section = {
  id: string;
  heading: string;
  paras?: string[];
  bullets?: string[];
  links?: { href: string; label: string }[];
};

export type Faq = { q: string; a: string };

type Props = {
  url: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  sections: Section[];
  faqs: Faq[];
  related: { href: string; label: string }[];
  keyword: string;
};

const card = {
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,0.08)",
  background: "rgba(255,255,255,0.03)",
  padding: "1rem",
} as const;
const h2 = { fontSize: "1.35rem", fontWeight: 800, marginTop: "2rem", marginBottom: "0.6rem" } as const;
const p = { color: "#94a3b8", lineHeight: 1.85, marginBottom: "0.9rem" } as const;
const li = { color: "#94a3b8", lineHeight: 1.8, marginBottom: "0.45rem" } as const;

export default function TipsArticle({ url, title, description, h1, intro, sections, faqs, related, keyword }: Props) {
  return (
    <SharedPageNav>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "2rem 1rem 5rem" }}>
        <nav style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "1rem" }}>
          <Link href="/" style={{ color: "#64748b" }}>Home</Link>
          {" › "}
          <Link href="/tips-mega888" style={{ color: "#64748b" }}>Tips Mega888</Link>
          {" › "}
          <span style={{ color: "#ef4444" }}>{h1}</span>
        </nav>

        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.8rem" }}>{h1}</h1>
        {intro.map((t, i) => (
          <p key={i} style={p}>{t}</p>
        ))}

        <div style={{ ...card, marginTop: "1.2rem", marginBottom: "0.5rem" }}>
          <div style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "0.5rem" }}>Kandungan</div>
          <ol style={{ paddingLeft: "1.2rem", margin: 0 }}>
            {sections.map((s) => (
              <li key={s.id} style={li}>
                <a href={`#${s.id}`} style={{ color: "#e2e8f0" }}>{s.heading}</a>
              </li>
            ))}
            <li style={li}><a href="#faq" style={{ color: "#e2e8f0" }}>Soalan lazim</a></li>
          </ol>
        </div>

        {sections.map((s) => (
          <section key={s.id}>
            <h2 id={s.id} style={h2}>{s.heading}</h2>
            {(s.paras || []).map((t, i) => (
              <p key={i} style={p}>{t}</p>
            ))}
            {s.bullets ? (
              <ul style={{ paddingLeft: "1.2rem" }}>
                {s.bullets.map((b, i) => (
                  <li key={i} style={li}>{b}</li>
                ))}
              </ul>
            ) : null}
            {s.links ? (
              <p style={p}>
                {s.links.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 ? " · " : ""}
                    <Link href={l.href} style={{ color: "#ef4444" }}>{l.label}</Link>
                  </span>
                ))}
              </p>
            ) : null}
          </section>
        ))}

        <h2 id="faq" style={h2}>Soalan lazim</h2>
        <div style={{ display: "grid", gap: "0.8rem" }}>
          {faqs.map((f) => (
            <section key={f.q} style={card}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.35rem", color: "#e2e8f0" }}>{f.q}</h3>
              <p style={{ ...p, marginBottom: 0 }}>{f.a}</p>
            </section>
          ))}
        </div>

        <h2 style={h2}>Baca seterusnya</h2>
        <div style={{ display: "grid", gap: "0.6rem" }}>
          {related.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{ ...card, display: "block", color: "#e2e8f0", textDecoration: "none", fontSize: "0.95rem" }}
            >
              {l.label} →
            </Link>
          ))}
        </div>

        <div style={{ ...card, marginTop: "1.5rem" }}>
          <p style={{ ...p, marginBottom: "0.6rem", fontSize: "0.85rem" }}>
            Kandungan ini untuk pembaca dewasa di Malaysia dan bertujuan pendidikan. Bermain melibatkan risiko
            kewangan. Jika bermain mengganggu kewangan atau hubungan anda, berhenti dan dapatkan bantuan.
          </p>
          <p style={{ ...p, marginBottom: 0, fontSize: "0.85rem" }}>
            Buka <Link href="/tips-mega888" style={{ color: "#ef4444" }}>panduan Tips Mega888</Link> untuk gambaran
            penuh, atau <Link href="/" style={{ color: "#ef4444" }}>scanner RTP katalog</Link> di halaman utama.
          </p>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Article",
                  headline: title,
                  description,
                  inLanguage: "ms-MY",
                  keywords: keyword,
                  mainEntityOfPage: { "@type": "WebPage", "@id": url },
                  author: { "@type": "Organization", name: "TipsMega888" },
                  publisher: { "@type": "Organization", name: "TipsMega888" },
                  dateModified: "2026-12-31",
                },
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://tipsmega888.com/" },
                    { "@type": "ListItem", position: 2, name: "Tips Mega888", item: "https://tipsmega888.com/tips-mega888" },
                    { "@type": "ListItem", position: 3, name: h1, item: url },
                  ],
                },
                {
                  "@type": "FAQPage",
                  mainEntity: faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                },
              ],
            }),
          }}
        />
      </div>
    </SharedPageNav>
  );
}
