import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Orbit from "@/components/Orbit";
import SplitWords from "@/components/SplitWords";
import { WhatsAppIcon } from "@/components/WhatsAppPicker";
import { waLink } from "@/lib/whatsapp";
import { catalog } from "./catalog";
import "../light.css";

/* /products: light listing. Product data comes from ./catalog.ts (shared with the product pages). */

export const metadata: Metadata = {
  title: "Products: ORVA AURUM, Recruit, Insight, Flow and Guard",
  description:
    "Software products made and run by OrvaIT: ORVA AURUM virtual jewellery try-on, OrvaIt Recruit candidate assessments, Insight dashboards, Flow workflow automation and Guard security monitoring.",
  keywords: [
    "ORVA AURUM", "virtual jewellery try-on", "recruitment software Sri Lanka", "candidate assessment software",
    "business intelligence dashboards", "workflow automation software", "security monitoring small business", "OrvaIT products",
  ],
  alternates: { canonical: "https://orvait.com/products" },
  openGraph: {
    title: "OrvaIT Products",
    description: "ORVA AURUM, Recruit, Insight, Flow and Guard: software we make, run and maintain ourselves.",
    url: "https://orvait.com/products",
    siteName: "OrvaIT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrvaIT Products",
    description: "ORVA AURUM, Recruit, Insight, Flow and Guard: software we make, run and maintain ourselves.",
  },
};

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Tick = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);

const promises = [
  { title: "Set up for you", desc: "We install it, load your data and train your team. No setup project on your side." },
  { title: "Run by the people who built it", desc: "Questions go straight to the team that wrote the software, on WhatsApp or a call." },
  { title: "Easy to reach", desc: "A team in Colombo you can message on WhatsApp, Monday to Friday, 9am to 6pm." },
];

export default function ProductsPage() {
  const aurum = catalog.find(p => p.slug === "aurum")!;
  const others = catalog.filter(p => p.slug !== "aurum");

  return (
    <div className="pp" style={{ "--acc": "#00c9a7" } as CSSProperties}>
      {/* ── HERO ── */}
      <section className="pp-hero">
        <div className="container pp-hero-grid">
          <div>
            <p className="pp-chip"><span className="pp-dot" aria-hidden="true" />{catalog.length} products · made and run by OrvaIT</p>
            <h1><SplitWords text="Software we make, run and look after ourselves." /></h1>
            <p className="pp-intro">
              Alongside client projects, we build our own products for jewellery shops, hiring teams and growing businesses. Each one is set up for you and supported by the people who built it.
            </p>
            <div className="pp-actions">
              <a href={waLink("Hi OrvaIT! I'd like to know more about your products.")} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-wa">
                <WhatsAppIcon /> Ask about a product
              </a>
              <a href="#all" className="pp-btn pp-btn-line">See all products <Arrow /></a>
            </div>
          </div>
          <Orbit center="ORVA" words={["AURUM", "Recruit", "Insight", "Flow", "Guard", "Try-on", "Hiring", "Automation"]} />
        </div>
      </section>

      {/* ── FLAGSHIP: ORVA AURUM ── */}
      <section className="pp-section pp-section-tight" id="all">
        <div className="container">
          <article className="pl-flag" data-scrub="tilt">
            <Link href={aurum.href} className="pl-flag-media" aria-label="Watch the ORVA AURUM reel">
              <Image src="/orva-aurum-poster.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 60vw" />
              <span className="pl-play" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
              </span>
            </Link>
            <div className="pl-flag-body">
              <p className="pl-flag-chip">Flagship product</p>
              <div className="pl-flag-brand">
                <Image src={aurum.logo!.src} alt="ORVA AURUM logo" width={aurum.logo!.width} height={aurum.logo!.height} sizes="88px" />
                <h2>ORVA <span>AURUM</span></h2>
              </div>
              <p className="pl-flag-desc">{aurum.short}</p>
              <ul className="pp-ticks">
                {aurum.features?.slice(0, 4).map(f => <li key={f.title}><span><Tick /></span>{f.title}</li>)}
              </ul>
              <div className="pp-actions">
                <a href={waLink(aurum.whatsapp!)} target="_blank" rel="noopener noreferrer" className="pp-btn pl-btn-gold">
                  <WhatsAppIcon /> Book a demo
                </a>
                <Link href={aurum.href} className="pp-btn pl-btn-ghost">View product <Arrow /></Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ── ALL OTHER PRODUCTS ── */}
      <section className="pp-section">
        <div className="container">
          <div className="pp-head" data-reveal>
            <p className="pp-label">More products</p>
            <h2>Tools for hiring, reporting, automation and security</h2>
          </div>
          <ul className="pl-grid">
            {others.map((p, i) => (
              <li key={p.slug} data-reveal style={{ "--i": i % 2 } as CSSProperties}>
                <Link href={p.href} className="pp-card pl-card" data-tilt="6">
                  <span className="pl-card-top">
                    <span className="pl-tag">{p.tag}</span>
                    <span className={p.status === "Available" ? "pl-status" : "pl-status is-soon"}>{p.status}</span>
                  </span>
                  <span className="pl-name">{p.name}</span>
                  <span className="pl-short">{p.short}</span>
                  <span className="pp-ticks pl-ticks">
                    {p.features?.slice(0, 3).map(f => <span key={f.title}><span><Tick /></span>{f.title}</span>)}
                  </span>
                  <span className="pl-foot">
                    <strong>{p.price}</strong>
                    <span className="pp-more">View product <Arrow /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── HOW OUR PRODUCTS WORK ── */}
      <section className="pp-section pp-section-soft">
        <div className="container">
          <div className="pp-head" data-reveal>
            <p className="pp-label">With every product</p>
            <h2>You get the software and the team behind it</h2>
          </div>
          <ol className="sv-steps">
            {promises.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--i": i } as CSSProperties}>
                <span className="pp-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pp-section">
        <div className="container">
          <div className="pp-band" data-reveal="zoom">
            <div>
              <p className="pp-label">Need something else?</p>
              <h2>We also build software around your business.</h2>
              <p>Websites, apps, POS systems and custom tools, built for you and looked after once they&apos;re live.</p>
            </div>
            <div className="pp-band-actions">
              <a href={waLink("Hi OrvaIT! I need custom software. Can we talk?")} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-wa">
                <WhatsAppIcon /> Message us
              </a>
              <Link href="/services" className="pp-btn pl-btn-ghost">Our services <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
