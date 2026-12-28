import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { CSSProperties, ReactNode } from "react";
import ClientStories, { type ClientStory } from "@/components/ClientStories";
import LocalTime from "@/components/LocalTime";
import HeroBackdrop from "@/components/HeroBackdrop";
import AurumReel from "@/components/AurumReel";
import WhatsAppPicker from "@/components/WhatsAppPicker";
import PackagePicker from "@/components/PackagePicker";
import SplitWords from "@/components/SplitWords";
import { WhatsAppIcon } from "@/components/WhatsAppPicker";
import { waLink } from "@/lib/whatsapp";
import "./light.css";
import "./home.css";

export const metadata: Metadata = {
  title: "OrvaIT — Software Development Company in Colombo, Sri Lanka",
  description:
    "OrvaIT is a software development company in Colombo, Sri Lanka. We build websites, mobile apps, AI solutions, and POS systems. Serving Sri Lankan businesses with cutting-edge technology.",
  keywords: [
    "software company Sri Lanka",
    "software development company Colombo",
    "web development Sri Lanka",
    "mobile app development Colombo",
    "AI solutions Sri Lanka",
    "POS system Sri Lanka",
    "custom software development Sri Lanka",
    "IT company Colombo",
    "website development Sri Lanka",
    "app development company Colombo",
    "software company Colombo",
    "tech company Sri Lanka",
  ],
  alternates: { canonical: "https://orvait.com" },
  openGraph: {
    title: "OrvaIT — Software Development Company in Colombo, Sri Lanka",
    description:
      "OrvaIT builds websites, mobile apps, AI solutions, and POS systems for Sri Lankan businesses. Based in Colombo. Book a free discovery call today.",
    url: "https://orvait.com",
    siteName: "OrvaIT",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrvaIT — Software Development Company in Colombo, Sri Lanka",
    description:
      "Websites, mobile apps, AI solutions & POS systems built for Sri Lankan businesses. Based in Colombo.",
  },
};

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

/* ───────────────────────────────────────────────────────────────────────────
   CLIENT STORIES
   All five are real engagements, written from what the team described. Keep it
   that way: these are real companies, so only add claims (especially numbers)
   that the client would stand behind.
─────────────────────────────────────────────────────────────────────────── */
const clientStories: ClientStory[] = [
  {
    name: "Emeraldbay Resorts",
    monogram: "EB",
    logo: "/emeraldbaylogo.png",
    industry: "Hospitality · Resort",
    href: "https://emeraldbayresorts.com",
    summary: "One website build that grew into a three-project partnership.",
    steps: [
      {
        label: "Official website",
        badge: "Live",
        status: "live",
        desc: "Their first requirement — a proper online home for the resort. Designed, built and launched, with a few final pieces still coming from their team.",
      },
      {
        label: "QR smart ordering",
        badge: "Phase 2",
        status: "phase",
        desc: "Guests scan a code to order from their room or anywhere in the restaurant areas.",
      },
      {
        label: "POS system",
        badge: "Ongoing",
        status: "ongoing",
        desc: "Bringing ordering, restaurant and front-desk operations into one system. In development now.",
      },
    ],
    outcome: "They told us we understood their requirement exactly, and that the site has helped grow their sales. Every project since has come back to us.",
    services: ["Web development", "QR ordering", "POS system"],
  },
  {
    name: "Girlee Clouthings",
    monogram: "GC",
    logo: "/girleelogo.jpeg",
    industry: "Fashion · Clothing brand",
    summary: "Branding on social media first — now their website is being built.",
    steps: [
      {
        label: "Social media branding",
        badge: "Live",
        status: "live",
        desc: "Their first requirement: get the brand in front of people on Facebook and social channels. We built a steady, consistent brand presence and kept it running.",
      },
      {
        label: "Official website",
        badge: "Ongoing",
        status: "ongoing",
        desc: "With the brand established, they asked us to build their website. In development now.",
      },
    ],
    outcome: "The branding work settled their identity and brought in sales — and that success is why the website came to us next.",
    services: ["Social media branding", "Web development"],
  },
  {
    name: "Redi Gedara Garments",
    monogram: "RG",
    logo: "/redigedaralogo.jpeg",
    industry: "Garment manufacturing",
    summary: "A complete employee and inventory platform — hardware and software.",
    steps: [
      {
        label: "Fingerprint attendance",
        badge: "Live",
        status: "live",
        desc: "Their requirement was employee management, starting with attendance. We delivered both sides: the fingerprint scanners on the floor and the software behind them.",
      },
      {
        label: "Employee management",
        badge: "Live",
        status: "live",
        desc: "A full system for staff records and the daily people work that used to be done by hand.",
      },
      {
        label: "Inventory management",
        badge: "Live",
        status: "live",
        desc: "Stock and inventory tracking, running through the same platform as the rest.",
      },
    ],
    outcome: "Attendance, staff and stock now run through one system — saving the team a lot of time and a lot of money.",
    services: ["Hardware + software", "Employee management", "Inventory system"],
  },
  {
    name: "Lumora Cosmetics",
    monogram: "LC",
    logo: "/lumoralogo.jpeg",
    industry: "Cosmetics · Startup",
    summary: "A mobile POS with a portable bill printer — and a partner as they grow.",
    steps: [
      {
        label: "Mobile POS app",
        badge: "Live",
        status: "live",
        desc: "Their requirement was a point-of-sale they could carry. We built a mobile POS app they can sell from anywhere.",
      },
      {
        label: "Portable bill printer",
        badge: "Live",
        status: "live",
        desc: "We supplied and set up a portable printer so bills print on the spot — the hardware and the software handled together.",
      },
      {
        label: "Technical guidance",
        badge: "Ongoing",
        status: "ongoing",
        desc: "As a young company, they also get free consultations from us — including how to keep their accounts and pages secure.",
      },
    ],
    outcome: "A startup selling with a proper POS from day one, and a technical partner they can call as they grow.",
    services: ["Mobile POS", "Hardware setup", "Technical consulting"],
  },
  {
    name: "Yori Foods",
    monogram: "YF",
    industry: "Food & Beverage",
    summary: "Hosting moved, site brought up to date, and SEO put in place.",
    steps: [
      {
        label: "Hosting move",
        badge: "Live",
        status: "live",
        desc: "We moved them onto a hosting plan that fits how their site is actually used.",
      },
      {
        label: "Website update",
        badge: "Live",
        status: "live",
        desc: "Their existing site refreshed and brought up to date.",
      },
      {
        label: "Search optimisation",
        badge: "Live",
        status: "live",
        desc: "SEO work so the right customers can find them on Google.",
      },
    ],
    outcome: "Their site now sits on the right hosting, looks current, and is set up to be found in search.",
    services: ["Hosting", "Website updates", "SEO"],
  },
];

const services = [
  { title: "Websites",              desc: "Company websites, online stores and web apps that load fast and are easy for your team to update." },
  { title: "Mobile apps",           desc: "iOS and Android apps for your customers or your staff, built once and released on both stores." },
  { title: "POS & inventory",       desc: "Point-of-sale, billing and stock systems for shops, restaurants and hotels, including the hardware." },
  { title: "Custom business software", desc: "Attendance, HR, ordering or reporting tools built around the way your business already works." },
  { title: "AI & automation",       desc: "Practical uses of AI and automation that remove repetitive work, such as data entry, screening or reporting." },
  { title: "Digital marketing",     desc: "Social media, ad campaigns and content that bring in customers, with a clear monthly report on what worked." },
  { title: "Advanced SEO",          desc: "Technical fixes, local SEO and content that move you up Google for the searches your customers actually make." },
  { title: "Long-term partnership", desc: "Your own tech team without hiring one: hosting, support and new features on a simple monthly plan." },
];

const aurumFeatures = [
  // Titles are kept short so each fits on one line in the flagship card (the card's height follows the video)
  { title: "Instant virtual try-on", desc: "See a design on a real person within the system." },
  { title: "Full jewellery view",    desc: "Explore each piece and its details clearly." },
  { title: "Confident choices",      desc: "Compare designs and choose with confidence." },
  { title: "For jewellery shops",    desc: "Showcase your collection in a modern way." },
];

const otherProducts = [
  { name: "OrvaIt Recruit", desc: "Timed online assessments that screen job applicants before the interview.", status: "Available", href: "/products/recruit" },
  { name: "OrvaIt Insight", desc: "Dashboards and reports that pull your business data into one place.", status: "Available", href: "/products/insight" },
  { name: "OrvaIt Flow",    desc: "Workflow automation that connects the tools you already use.",          status: "Available", href: "/products/flow" },
  { name: "OrvaIt Guard",   desc: "Security monitoring for small and mid-size businesses.",                status: "Coming soon", href: "/products/guard" },
];

const steps = [
  { title: "Talk",    desc: "A free call to understand what you need, and whether we're the right fit." },
  { title: "Plan",    desc: "A written scope with a clear price and timeline, before any work starts." },
  { title: "Build",   desc: "We build in short stages and show you progress as we go." },
  { title: "Support", desc: "After launch we stay on to fix issues, train your team and add what's next." },
];

/** Delay index for staggered scroll reveals (see RevealOnScroll). */
const stagger = (i: number) => ({ "--i": i % 3 } as CSSProperties);

/** Section header: small label in the left column, heading and intro on the right. */
function Head({ label, title, lead }: { label: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="home-head" data-reveal>
      <p className="home-label">{label}</p>
      <div>
        <h2 className="home-h2">{title}</h2>
        {lead && <p className="home-lead">{lead}</p>}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* LocalBusiness schema — signals Colombo, Sri Lanka software company to Google */}
      <Script
        id="schema-local-business"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://orvait.com/#organization",
            name: "OrvaIT",
            description:
              "OrvaIT is a software development company based in Colombo, Sri Lanka. We build websites, mobile apps, AI-powered solutions, and POS systems for modern businesses.",
            url: "https://orvait.com",
            logo: "https://orvait.com/favicon.png",
            telephone: "+94714516562",
            email: "hello@orvait.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Colombo",
              addressRegion: "Western Province",
              addressCountry: "LK",
            },
            geo: { "@type": "GeoCoordinates", latitude: 6.9271, longitude: 79.8612 },
            areaServed: [
              { "@type": "Country", name: "Sri Lanka" },
              { "@type": "Country", name: "United States" },
            ],
            serviceType: [
              "Web Development",
              "Mobile App Development",
              "AI Solutions",
              "POS System Development",
              "Custom Software Development",
              "Business Automation",
            ],
            priceRange: "$$",
            openingHours: "Mo-Fr 09:00-18:00",
            sameAs: ["https://www.linkedin.com/company/orvait/"],
          }),
        }}
      />
      {/* WebSite schema */}
      <Script
        id="schema-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "OrvaIT",
            url: "https://orvait.com",
          }),
        }}
      />

      <div className="home">

        {/* ── HERO ───────────────────────────────────────────────────────────── */}
        <section className="home-hero">
          <HeroBackdrop />
          <div className="container">
            <div className="home-hero-top">
              <p>Software studio · Colombo, Sri Lanka</p>
              <p className="home-hero-time"><span className="home-dot" aria-hidden="true" />Colombo <LocalTime /></p>
            </div>

            <h1 className="home-h1">
              <SplitWords text={"We build software for growing businesses in Sri\u00a0Lanka."} />
            </h1>

            <div className="home-hero-row">
              <p className="home-lead">
                Websites, mobile apps, POS systems and business tools, designed around how your team actually works and looked after once they&apos;re live.
              </p>
              <div className="home-hero-actions">
                <Link href="/contact" className="home-btn home-btn-primary">Talk to us <Arrow /></Link>
                <a href="#work" className="home-btn home-btn-secondary">See our work</a>
              </div>
              <p className="home-now">
                <span>Now building</span>
                A POS system for Emeraldbay Resorts, bringing ordering, the restaurant and the front desk into one place.
              </p>
            </div>

            <div className="home-logos">
              <p>Some of the businesses we work with</p>
              {/* Scrolling strip: the list is repeated so the loop at -50% is seamless; copies are hidden from screen readers */}
              <div className="home-marquee">
                <div className="home-marquee-track">
                  {[0, 1].map(copy => (
                    <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                      {[...clientStories, ...clientStories].map((c, i) => (
                        <li key={`${c.name}-${i}`} aria-hidden={i >= clientStories.length ? true : undefined}>
                          {c.logo
                            ? <Image src={c.logo} alt={copy === 0 && i < clientStories.length ? c.name : ""} width={44} height={44} />
                            : <span className="home-logo-mono" aria-hidden="true">{c.monogram}</span>}
                          <span>{c.name}</span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CLIENT WORK ────────────────────────────────────────────────────── */}
        <section className="home-section home-section-soft" id="work">
          <div className="container">
            <Head
              label="Recent work"
              title="Most clients come to us for one project, then stay for the next."
              lead="What we've built for local businesses, and what came of it. Select a client to read about the work."
            />
            <ClientStories stories={clientStories} />
          </div>
        </section>

        {/* ── SERVICES ───────────────────────────────────────────────────────── */}
        <section className="home-section" id="services">
          <div className="container">
            <Head
              label="What we do"
              title="One team for the whole job, from the first plan to the support after launch."
            />
            <ul className="home-list">
              {services.map((s, i) => (
                <li key={s.title} data-reveal style={stagger(i)}>
                  <span className="home-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ul>
            <div className="home-list-foot">
              <p>
                Run a hotel, villa or tour company?{" "}
                <Link href="/services/hospitality-tourism" className="home-link">Hospitality &amp; tourism packages <Arrow /></Link>
              </p>
              <Link href="/services" className="home-link">All services <Arrow /></Link>
            </div>
          </div>
        </section>

        {/* ── WHATSAPP PICKER: two taps, message ready ───────────────────────── */}
        <section className="home-section home-section-soft" id="start">
          <div className="container home-wa">
            <div data-reveal>
              <p className="home-label">Start on WhatsApp</p>
              <h2 className="home-h2">Tell us what your business needs. No forms.</h2>
              <p className="home-lead">
                We build your <strong>website, app, POS or custom software</strong>, then we bring customers to it with <strong>digital marketing and SEO</strong>. Many clients stay with us as a long-term partner.
              </p>
              <p className="home-wa-hint">Tap two answers. WhatsApp opens with your message ready to send, or call us on <a href="tel:+94714516562" className="home-link">+94 71 451 6562</a>.</p>
            </div>
            <div data-reveal="right" style={stagger(1)}>
              <WhatsAppPicker />
            </div>
          </div>
        </section>

        {/* ── PACKAGES & PRICES ──────────────────────────────────────────────── */}
        <section className="home-section" id="pricing">
          <div className="container">
            <Head
              label="Packages"
              title="Choose a package and message us."
              lead="Starting prices, in US dollars or Sri Lankan rupees. We confirm the final price in writing after a free call, before any work starts."
            />
            <div data-reveal>
              <PackagePicker />
            </div>
          </div>
        </section>

        {/* ── PRODUCTS ───────────────────────────────────────────────────────── */}
        <section className="home-section home-section-soft" id="products">
          <div className="container">
            <Head
              label="Our products"
              title="Software we make, run and maintain ourselves."
            />

            {/* ORVA AURUM flagship: details on the left, product reel filling the right half */}
            <article className="home-flagship" id="aurum" data-scrub="tilt">
              <div className="home-flagship-body">
                <span className="home-chip">Flagship product</span>

                <div className="home-flagship-brand">
                  <Image
                    src="/Orva%20Aurum%20Virtual%20Jewelry%20Logo.png"
                    alt="ORVA AURUM logo"
                    width={1672}
                    height={941}
                    sizes="96px"
                    className="home-flagship-logo"
                  />
                  <h3 className="home-h3">ORVA <span className="home-gold">AURUM</span></h3>
                </div>

                <p className="home-flagship-desc">
                  Virtual jewellery try-on for jewellery shops: customers see a design on a real person.
                </p>

                <ul className="home-ticks">
                  {aurumFeatures.map(f => (
                    <li key={f.title}>
                      <span className="home-tick" aria-hidden="true">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                      </span>
                      <span>{f.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="home-flagship-actions">
                  <a
                    href={waLink("Hi OrvaIT! I'd like to book a demo of ORVA AURUM for my jewellery shop.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-btn home-btn-primary"
                  >
                    <WhatsAppIcon /> Book a demo
                  </a>
                  <a href="#aurum-reel" className="home-link">Watch the reel <Arrow /></a>
                  <Link href="/products/aurum" className="home-link">Product page <Arrow /></Link>
                </div>
              </div>

              <div className="home-flagship-media">
                <AurumReel />
              </div>
            </article>

            <ul className="home-products">
              {otherProducts.map((p, i) => (
                <li key={p.name} data-reveal style={stagger(i)}>
                  <Link href={p.href} data-tilt="8">
                    <span className="home-product-name">
                      {p.name}
                      {p.status !== "Available" && <span className="home-soon">{p.status}</span>}
                    </span>
                    <span className="home-product-desc">{p.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── HOW WE WORK ────────────────────────────────────────────────────── */}
        <section className="home-section" id="process">
          <div className="container">
            <Head
              label="How we work"
              title="No surprises on price, scope or timeline."
              lead="You always know what's being built, what it costs and when it will be ready."
            />
            <ol className="home-steps">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal style={{ "--i": i } as CSSProperties}>
                  <span className="home-step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── CONTACT ────────────────────────────────────────────────────────── */}
        <section className="home-contact">
          <div className="container home-contact-inner">
            <div>
              <p className="home-label">Start a project</p>
              <h2 className="home-h2">Have a project in mind? Let&apos;s talk it through.</h2>
              <p className="home-lead">
                Tell us what you need. The first call is free, and we&apos;ll give you an honest view of what it would take.
              </p>
              <a href="mailto:hello@orvait.com" className="home-contact-email">hello@orvait.com <Arrow /></a>
              <div className="home-actions">
                <Link href="/contact" className="home-btn home-btn-light">Send us a message <Arrow /></Link>
              </div>
            </div>

            <dl className="home-details">
              <div>
                <dt>Email</dt>
                <dd><a href="mailto:hello@orvait.com">hello@orvait.com</a></dd>
              </div>
              <div>
                <dt>Phone / WhatsApp</dt>
                <dd>
                  <a href="tel:+94714516562">+94 71 451 6562</a>
                  {" · "}
                  <a href="https://wa.me/94714516562?text=Hi%20OrvaIT!%20Can%20we%20talk%3F" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
                </dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>Colombo, Sri Lanka<br />Monday to Friday, 9am to 6pm</dd>
              </div>
            </dl>
          </div>
        </section>

      </div>
    </>
  );
}
