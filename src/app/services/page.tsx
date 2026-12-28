import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Orbit from "@/components/Orbit";
import PackagePicker from "@/components/PackagePicker";
import SplitWords from "@/components/SplitWords";
import { WhatsAppIcon } from "@/components/WhatsAppPicker";
import { waLink } from "@/lib/whatsapp";
import "../light.css";

/* /services: light page. Edit the `services` and `steps` arrays below; prices live in components/PackagePicker.tsx. */

export const metadata: Metadata = {
  title: "Services: websites, apps, POS, software, SEO and digital marketing",
  description:
    "OrvaIT builds websites, mobile apps, POS systems and custom software, then brings you customers with digital marketing and advanced SEO. A software team in Colombo, Sri Lanka, working with businesses worldwide.",
  keywords: [
    "web development Sri Lanka", "mobile app development Sri Lanka", "POS system Sri Lanka", "custom software development Colombo",
    "digital marketing agency Sri Lanka", "SEO services Sri Lanka", "advanced SEO", "AI automation", "software outsourcing Sri Lanka",
    "long-term tech partner",
  ],
  alternates: { canonical: "https://orvait.com/services" },
  openGraph: {
    title: "OrvaIT Services: build, launch and grow",
    description: "Websites, apps, POS, custom software, digital marketing and SEO from one team in Colombo, Sri Lanka.",
    url: "https://orvait.com/services",
    siteName: "OrvaIT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrvaIT Services: build, launch and grow",
    description: "Websites, apps, POS, custom software, digital marketing and SEO from one team in Colombo, Sri Lanka.",
  },
};

// `time` is a typical range; we confirm it in writing after the first call.
const services = [
  {
    id: "websites", title: "Websites & online stores",
    desc: "Company websites, online stores and web apps that load fast, look current and are easy for your team to update.",
    gets: ["Design and build, mobile-first", "Card payments and WhatsApp chat", "Google Business Profile and basic SEO", "Training to edit it yourself"],
    time: "2–6 weeks", who: "Any business that needs to be found and trusted online",
  },
  {
    id: "mobile-apps", title: "Mobile apps",
    desc: "iOS and Android apps for your customers or your staff, built once and released on both stores.",
    gets: ["App design and prototype", "One codebase for iOS and Android", "Admin panel and notifications", "App Store and Google Play release"],
    time: "8–16 weeks", who: "Businesses serving customers or staff on the move",
  },
  {
    id: "pos", title: "POS & inventory",
    desc: "Point-of-sale, billing and stock systems for shops, restaurants and hotels, including the hardware.",
    gets: ["Billing that works offline", "Live stock and low-stock alerts", "Kitchen, tables and room billing", "Sales reports on your phone"],
    time: "4–8 weeks", who: "Shops, restaurants, cafés and hotels",
  },
  {
    id: "software", title: "Custom business software",
    desc: "Attendance, HR, ordering or reporting tools built around the way your business already works, and owned by you.",
    gets: ["Workflow mapping with your team", "Web or mobile app, fully owned by you", "Connections to your current tools", "Deployment and six months of support"],
    time: "6–16 weeks", who: "Teams that have outgrown spreadsheets",
  },
  {
    id: "ai", title: "AI & automation",
    desc: "Practical uses of AI and automation that remove repetitive work, from a first plan to working systems and team training.",
    gets: ["AI opportunity review and roadmap", "Automated data entry, reports and follow-ups", "Dashboards across your data", "Hands-on team training"],
    time: "2–8 weeks", who: "Operations-heavy teams doing manual work",
  },
  {
    id: "marketing", title: "Digital marketing",
    desc: "Social media, ad campaigns and content that bring in customers, with a clear report on what each rupee or dollar did.",
    gets: ["Content calendar and posts", "Meta and Google ad campaigns", "Landing pages that convert", "Monthly results report"],
    time: "Monthly", who: "Businesses ready to grow enquiries and sales",
  },
  {
    id: "seo", title: "Advanced SEO",
    desc: "Technical fixes, local SEO and content that move you up Google for the searches your customers actually make.",
    gets: ["Full technical and speed audit", "Local SEO and Google Maps", "Keyword-led pages and articles", "Plain-English monthly report"],
    time: "Monthly, 3-month minimum", who: "Businesses that should be found on Google but aren't",
  },
  {
    id: "support", title: "Hosting, care & support",
    desc: "We move, host and look after existing sites and systems so they stay online, safe and up to date.",
    gets: ["Fast, secure hosting", "Updates, backups and uptime checks", "Small changes every month", "Help on WhatsApp"],
    time: "Monthly", who: "Anyone whose current site or system needs looking after",
  },
  {
    id: "partner", title: "Long-term tech partner",
    desc: "Your own tech team without hiring one: design, development, hosting and support on one simple monthly plan.",
    gets: ["A monthly block of team time", "Priority support", "A shared plan for what's next", "One team for every project"],
    time: "Monthly, 6-month minimum", who: "Growing companies with a steady flow of tech work",
  },
];

const steps = [
  { title: "Talk", desc: "A free call to understand what you need, and whether we're the right fit." },
  { title: "Plan", desc: "A written scope with a clear price and timeline, before any work starts." },
  { title: "Build", desc: "We build in short stages and show you progress as we go." },
  { title: "Support", desc: "After launch we stay on to fix issues, train your team and add what's next." },
];

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function ServicesPage() {
  return (
    <div className="pp" style={{ "--acc": "#00c9a7" } as CSSProperties}>
      {/* ── HERO ── */}
      <section className="pp-hero">
        <div className="container pp-hero-grid">
          <div>
            <p className="pp-chip"><span className="pp-dot" aria-hidden="true" />Colombo, Sri Lanka · working worldwide</p>
            <h1><SplitWords text="We build it. Then we bring you customers." /></h1>
            <p className="pp-intro">
              Websites, apps, POS systems and custom software, plus the digital marketing and SEO that fill them with customers. One team from the first plan to the support after launch.
            </p>
            <div className="pp-actions">
              <a href={waLink("Hi OrvaIT! I'd like to talk about a project.")} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-wa">
                <WhatsAppIcon /> Talk on WhatsApp
              </a>
              <a href="#packages" className="pp-btn pp-btn-line">See packages <Arrow /></a>
            </div>
          </div>
          <Orbit center="ORVA" words={["Websites", "Apps", "POS", "SEO", "Marketing", "Software", "AI", "Support"]} />
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="pp-section pp-section-soft" id="all">
        <div className="container">
          <div className="pp-head" data-reveal>
            <p className="pp-label">What we do</p>
            <h2>Nine services, one team</h2>
          </div>
          {/* div, not <nav>: globals.css styles bare nav as the fixed top bar */}
          <div className="sv-jump" role="navigation" aria-label="Services on this page">
            {services.map(s => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
          </div>

          <ol className="sv-list">
            {services.map((s, i) => (
              <li key={s.id} id={s.id} className="sv-row" data-reveal>
                <div className="sv-main">
                  <span className="pp-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                <ul className="sv-gets" aria-label="What you get">
                  {s.gets.map(g => <li key={g}>{g}</li>)}
                </ul>
                <div className="sv-meta">
                  <p><span>Typical timeline</span>{s.time}</p>
                  <p><span>Best for</span>{s.who}</p>
                  <a href={waLink(`Hi OrvaIT! I'd like to talk about ${s.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="sv-ask">
                    <WhatsAppIcon /> Ask about this
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── SPECIALIST PAGES ── */}
      <section className="pp-section">
        <div className="container sv-callouts">
          <Link href="/services/hospitality-tourism" className="sv-callout is-dark" data-reveal="left">
            <span className="pp-label">For hotels, villas and tour companies</span>
            <span className="sv-callout-title">Hospitality &amp; tourism packages</span>
            <span>Stop double bookings, take direct bookings without commission and answer guests day and night.</span>
            <span className="pp-more">See the packages <Arrow /></span>
          </Link>
          <Link href="/products" className="sv-callout" data-reveal="right">
            <span className="pp-label">Ready-made software</span>
            <span className="sv-callout-title">Our products</span>
            <span>ORVA AURUM virtual try-on, Recruit, Insight, Flow and Guard: software we make and run ourselves.</span>
            <span className="pp-more">See the products <Arrow /></span>
          </Link>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section className="pp-section pp-section-soft" id="packages">
        <div className="container">
          <div className="pp-head" data-reveal>
            <p className="pp-label">Packages</p>
            <h2>Choose a package and message us</h2>
            <p className="pp-head-lead">Starting prices in US dollars or Sri Lankan rupees. We confirm the final price in writing after a free call, before any work starts.</p>
          </div>
          <div data-reveal>
            <PackagePicker />
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="pp-section">
        <div className="container">
          <div className="pp-head" data-reveal>
            <p className="pp-label">How we work</p>
            <h2>No surprises on price, scope or timeline</h2>
          </div>
          <ol className="sv-steps sv-steps-4">
            {steps.map((s, i) => (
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
      <section className="pp-section pp-section-flush">
        <div className="container">
          <div className="pp-band" data-reveal="zoom">
            <div>
              <p className="pp-label">Not sure where to start?</p>
              <h2>Tell us about your business. We&apos;ll tell you what&apos;s worth doing.</h2>
              <p>The first call is free. Message +94 71 451 6562 or email hello@orvait.com.</p>
            </div>
            <div className="pp-band-actions">
              <a href={waLink("Hi OrvaIT! I'm not sure which service I need. Can we talk?")} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-wa">
                <WhatsAppIcon /> Message us
              </a>
              <a href="mailto:hello@orvait.com" className="pp-btn pl-btn-ghost">Email us <Arrow /></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
