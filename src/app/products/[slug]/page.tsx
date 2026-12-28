import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import AurumReel from "@/components/AurumReel";
import SplitWords from "@/components/SplitWords";
import { WhatsAppIcon } from "@/components/WhatsAppPicker";
import { waLink } from "@/lib/whatsapp";
import { catalog, pageProducts } from "../catalog";
import "../../home.css"; // only for the ORVA AURUM reel (its styles live with the homepage card)
import "./product.css";

/* Small, light product pages: /products/aurum, /insight, /flow, /guard. Content: ../catalog.ts */

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return pageProducts.map(p => ({ slug: p.slug }));
}
export const dynamicParams = false;

const find = (slug: string) => pageProducts.find(p => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  const url = `https://orvait.com${p.href}`;
  const title = `${p.name}: ${p.tagline}`;
  return {
    title,
    description: `${p.short} ${p.intro ?? ""}`.trim(),
    alternates: { canonical: url },
    openGraph: { title, description: p.short, url, type: "website" },
    twitter: { card: "summary_large_image", title, description: p.short },
  };
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default async function ProductPage({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();
  const others = catalog.filter(o => o.slug !== p.slug);
  const orbit = p.orbit ?? [];
  const wa = waLink(p.whatsapp ?? `Hi OrvaIT! I'd like to know more about ${p.name}.`);

  return (
    <div className="pp" style={{ "--acc": p.accent } as CSSProperties}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: p.name,
            description: p.short,
            applicationCategory: "BusinessApplication",
            url: `https://orvait.com${p.href}`,
            publisher: { "@type": "Organization", name: "OrvaIT", url: "https://orvait.com" },
          }),
        }}
      />

      {/* ── HERO: text + 3D orbiting emblem ── */}
      <section className="pp-hero">
        <div className="container pp-hero-grid">
          <div>
            <Link href="/products" className="pp-back">← All products</Link>
            <p className="pp-chip">
              <span className={p.status === "Available" ? "pp-dot" : "pp-dot is-soon"} aria-hidden="true" />
              {p.status} · {p.tag}
            </p>
            <h1><SplitWords text={p.name} /></h1>
            <p className="pp-tagline"><SplitWords text={p.tagline ?? ""} delay={180} /></p>
            <p className="pp-intro">{p.intro}</p>
            <div className="pp-actions">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-wa">
                <WhatsAppIcon /> {p.cta}
              </a>
              {p.slug === "aurum"
                ? <a href="#aurum-reel" className="pp-btn pp-btn-line">Watch the reel <Arrow /></a>
                : <Link href="/contact" className="pp-btn pp-btn-line">Contact us <Arrow /></Link>}
            </div>
          </div>

          <div className="pp-stage" data-tilt="10" data-loop aria-hidden="true">
            <div className="pp-scene">
              <span className="pp-ring" />
              <span className="pp-ring pp-ring-2" />
              <div className="pp-orbit" style={{ "--n": orbit.length } as CSSProperties}>
                {orbit.map((w, i) => (
                  <span key={w} style={{ "--i": i } as CSSProperties}>{w}</span>
                ))}
              </div>
              <div className="pp-core">
                {p.logo
                  ? <Image src={p.logo.src} alt="" width={p.logo.width} height={p.logo.height} sizes="160px" priority />
                  : <span>{p.monogram}</span>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ORVA AURUM reel ── */}
      {p.slug === "aurum" && (
        <section className="pp-section pp-section-tight">
          <div className="container">
            <div className="home pp-reel" data-scrub="tilt">
              <div className="home-flagship">
                <div className="home-flagship-media"><AurumReel /></div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FEATURES ── */}
      <section className="pp-section">
        <div className="container">
          <div className="pp-head" data-reveal>
            <p className="pp-label">What it does</p>
            <h2>Everything {p.name} gives you</h2>
          </div>
          <ul className="pp-features">
            {p.features?.map((f, i) => (
              <li key={f.title} data-reveal style={{ "--i": i % 3 } as CSSProperties}>
                <div className="pp-card" data-tilt="7">
                  <span className="pp-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── WHO IT'S FOR + PRICE ── */}
      <section className="pp-section pp-section-soft">
        <div className="container pp-split">
          <div data-reveal="left">
            <p className="pp-label">Made for</p>
            <h2>Who uses it</h2>
            <ul className="pp-for">
              {p.forWho?.map(w => <li key={w}>{w}</li>)}
            </ul>
          </div>
          <div className="pp-price" data-reveal="right">
            <p className="pp-label">Pricing</p>
            <p className="pp-price-big">{p.price}</p>
            {p.priceNote && <p className="pp-price-note">{p.priceNote}</p>}
            <a href={wa} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-wa pp-btn-block">
              <WhatsAppIcon /> {p.cta}
            </a>
            <p className="pp-price-note">Or call +94 71 451 6562 · Monday to Friday, 9am to 6pm (Sri Lanka time)</p>
          </div>
        </div>
      </section>

      {/* ── OTHER PRODUCTS ── */}
      <section className="pp-section">
        <div className="container">
          <p className="pp-label" data-reveal>More from OrvaIT</p>
          <ul className="pp-others">
            {others.map((o, i) => (
              <li key={o.slug} data-reveal style={{ "--i": i } as CSSProperties}>
                <Link href={o.href} className="pp-card" data-tilt="8">
                  <span className="pp-other-name">
                    {o.name}
                    {o.status !== "Available" && <em>{o.status}</em>}
                  </span>
                  <span className="pp-other-desc">{o.short}</span>
                  <span className="pp-more">View product <Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
