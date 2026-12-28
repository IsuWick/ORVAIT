"use client";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/whatsapp";

type Currency = "LKR" | "USD";
/** A price shown in both currencies. Amounts are whole numbers; `from` adds "From". */
type Price = { lkr: number; usd: number; from?: boolean; per?: "month" };

type Pkg = {
  title: string;
  name: string;   // product/package name, shown in teal and used in the WhatsApp message
  desc: string;
  price: Price | "free";
  setup?: Price;  // one-off setup fee, shown under the main price
  note?: string;  // small line under the price
};

/*
  PRICES: Hotels & villas use the prices on /services/hospitality-tourism.
  Every other price is a STARTING POINT to confirm before going live.
  USD amounts are rounded, not converted live (≈ LKR 300 = USD 1).
*/
const tabs: { label: string; items: Pkg[] }[] = [
  {
    label: "Web & apps",
    items: [
      { title: "Get a website that brings enquiries", name: "Business Website", desc: "A fast, mobile-friendly site with WhatsApp chat, Google Business Profile and the basic SEO done right.", price: { lkr: 85000, usd: 290, from: true } },
      { title: "Sell online, day and night", name: "Online Store", desc: "Product catalogue, card payments, delivery zones and order alerts on WhatsApp and email.", price: { lkr: 175000, usd: 590, from: true } },
      { title: "Put your business in their pocket", name: "Mobile App", desc: "One app for iOS and Android, for your customers or your staff, published on both stores.", price: { lkr: 450000, usd: 1500, from: true } },
    ],
  },
  {
    label: "POS & software",
    items: [
      { title: "Bill faster and know your stock", name: "POS System", desc: "Billing, stock, receipts and daily sales reports for shops and restaurants. Hardware quoted separately.", price: { lkr: 9500, usd: 35, per: "month" }, setup: { lkr: 95000, usd: 320, from: true } },
      { title: "Software built around your work", name: "Custom Software", desc: "HR, attendance, ordering or reporting tools shaped around how your team already works.", price: { lkr: 300000, usd: 1000, from: true } },
      { title: "Stop doing it by hand", name: "AI & Automation", desc: "Automate data entry, reports and follow-ups so your team spends time on real work.", price: { lkr: 150000, usd: 500, from: true } },
    ],
  },
  {
    label: "Marketing & SEO",
    items: [
      { title: "Get found on Google", name: "Advanced SEO", desc: "Technical fixes, local SEO, keyword-led content and links, with a plain-English report every month.", price: { lkr: 50000, usd: 250, from: true, per: "month" }, note: "3-month minimum" },
      { title: "Hand us all your marketing", name: "Digital Marketing", desc: "Social media, ad campaigns on Meta and Google, content calendar and monthly results.", price: { lkr: 60000, usd: 300, from: true, per: "month" }, note: "Ad spend paid separately" },
      { title: "Know what's holding you back", name: "SEO Audit", desc: "A full check of your site's speed, structure and content, with a ranked list of fixes.", price: { lkr: 35000, usd: 150 }, note: "One-off" },
    ],
  },
  {
    label: "Hotels & villas",
    items: [
      { title: "Stop double bookings", name: "Channel Connect", desc: "One live calendar across Booking.com, Agoda, Expedia and more, plus rate strategy and a monthly report.", price: { lkr: 25000, usd: 85, per: "month" }, setup: { lkr: 95000, usd: 320, from: true } },
      { title: "Take bookings without commission", name: "Direct Booking Engine", desc: "A new website with card payments, Google Business Profile, SEO and review management.", price: { lkr: 30000, usd: 100, per: "month" }, setup: { lkr: 225000, usd: 750, from: true } },
      { title: "Answer guests day and night", name: "AI Front Desk", desc: "Website chat and WhatsApp replies in six languages, handed to your staff when needed.", price: { lkr: 35000, usd: 120, per: "month" }, setup: { lkr: 150000, usd: 500, from: true } },
    ],
  },
  {
    label: "Long-term partner",
    items: [
      { title: "Your own tech team, without hiring", name: "Tech Partner", desc: "A monthly block of design and development time, priority support and a shared plan for what's next.", price: { lkr: 100000, usd: 450, from: true, per: "month" }, note: "6-month minimum" },
      { title: "Keep your site safe and current", name: "Care Plan", desc: "Hosting, updates, backups, uptime checks and small changes each month.", price: { lkr: 15000, usd: 60, from: true, per: "month" } },
      { title: "Not sure which one fits?", name: "Free advice", desc: "Tell us about your business and where your customers come from. We will say what is worth paying for.", price: "free", note: "No obligation" },
    ],
  },
];

function fmt(p: Price, cur: Currency) {
  const n = cur === "LKR" ? p.lkr : p.usd;
  return `${p.from ? "From " : ""}${cur} ${n.toLocaleString("en-US")}${p.per ? ` a ${p.per}` : ""}`;
}

export default function PackagePicker() {
  const [tab, setTab] = useState(0);
  // USD for visitors abroad, LKR in Sri Lanka. A manual choice is remembered.
  const [cur, setCur] = useState<Currency>("USD");

  useEffect(() => {
    const saved = localStorage.getItem("orva_currency");
    if (saved === "LKR" || saved === "USD") return setCur(saved);
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Colombo") setCur("LKR");
  }, []);

  const pickCur = (c: Currency) => {
    setCur(c);
    localStorage.setItem("orva_currency", c);
  };

  return (
    <div>
      <div className="pk-bar">
        <div className="pk-tabs" role="tablist" aria-label="Package type">
          {tabs.map((t, i) => (
            <button key={t.label} type="button" role="tab" aria-selected={tab === i}
              className={tab === i ? "is-on" : undefined} onClick={() => setTab(i)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="pk-cur" role="radiogroup" aria-label="Currency">
          {(["USD", "LKR"] as Currency[]).map(c => (
            <button key={c} type="button" role="radio" aria-checked={cur === c}
              className={cur === c ? "is-on" : undefined} onClick={() => pickCur(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <ul className="pk-grid" role="tabpanel" key={tab}>
        {tabs[tab].items.map(p => {
          const msg = `Hi OrvaIT! I'm interested in ${p.name} (${tabs[tab].label}). Can we talk?`;
          return (
            <li key={p.name} className="pk-card" data-tilt="5">
              <h3>{p.title}</h3>
              <p className="pk-name">{p.name}</p>
              <p className="pk-desc">{p.desc}</p>
              <div className="pk-price">
                <strong>{p.price === "free" ? "Free" : fmt(p.price, cur)}</strong>
                {p.setup && <span>Setup {fmt(p.setup, cur).replace("From ", "from ")}</span>}
                {p.note && <span>{p.note}</span>}
              </div>
              <a className="wa-send" href={waLink(msg)} target="_blank" rel="noopener noreferrer">
                Ask on WhatsApp
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
