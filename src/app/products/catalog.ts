/*
  Product pages: /products/<slug>, rendered by products/[slug]/page.tsx.
  OrvaIt Recruit keeps its own larger page at /products/recruit (listed here only for links).
  The /products listing (products/page.tsx) also reads this file: name, short, tag, status,
  the first three feature titles and the price.
*/

export type Product = {
  slug: string;
  name: string;
  short: string;        // one line, used in cards and the meta description
  tag: string;
  status: "Available" | "Coming soon";
  href: string;         // page URL
  accent: string;       // hero visual colour
  tagline?: string;
  intro?: string;
  features?: { title: string; desc: string }[];
  orbit?: string[];     // short words circling the 3D hero emblem
  forWho?: string[];
  price?: string;
  priceNote?: string;
  whatsapp?: string;    // message for "Book a demo on WhatsApp"
  cta?: string;
  monogram?: string;
  logo?: { src: string; width: number; height: number };
};

export const catalog: Product[] = [
  {
    slug: "aurum",
    name: "ORVA AURUM",
    short: "Virtual jewellery try-on for jewellery shops: customers see a design on a real person.",
    tag: "Retail · Jewellery",
    status: "Available",
    href: "/products/aurum",
    accent: "#d9a866",
    tagline: "See it on. Then buy it.",
    intro: "ORVA AURUM is our virtual jewellery try-on system. Customers see a design on a real person within the system, explore every piece in detail, and compare designs before anything leaves the display case.",
    features: [
      { title: "Instant virtual try-on", desc: "See a design on a real person within the system, in moments." },
      { title: "Full jewellery view", desc: "Explore each piece and its details clearly, from every angle." },
      { title: "Compare designs", desc: "Put pieces side by side so customers choose with confidence." },
      { title: "Your own collection", desc: "Set up around your designs, including made-to-order pieces." },
      { title: "Busy-day helper", desc: "Customers browse and try designs while your staff are serving others." },
      { title: "A modern showroom", desc: "Showcase your collection in a way customers remember." },
    ],
    orbit: ["Try-on", "Rings", "Necklaces", "Earrings", "Compare", "Bangles", "Pendants", "Gold"],
    forWho: ["Jewellery shops and showrooms", "Jewellers with made-to-order designs", "Shops with several branches", "Brands selling gifts and bridal sets"],
    price: "Price on request",
    priceNote: "Set up around your collection. Ask for a demo with your own designs.",
    whatsapp: "Hi OrvaIT! I'd like to book a demo of ORVA AURUM for my jewellery shop.",
    cta: "Book a demo on WhatsApp",
    logo: { src: "/Orva%20Aurum%20Virtual%20Jewelry%20Logo.png", width: 1672, height: 941 },
  },
  {
    slug: "recruit",
    name: "OrvaIt Recruit",
    short: "Timed online assessments that screen job applicants before the interview.",
    tag: "HR technology",
    status: "Available",
    href: "/products/recruit",
    accent: "#00c9a7",
    features: [
      { title: "AI question generation", desc: "" },
      { title: "Timed, proctored tests", desc: "" },
      { title: "Auto-scored, ranked results", desc: "" },
    ],
    price: "From Rs. 9,900 a month",
    whatsapp: "Hi OrvaIT! I'd like to book a demo of OrvaIt Recruit.",
  },
  {
    slug: "insight",
    name: "OrvaIt Insight",
    short: "Dashboards and reports that pull your business data into one place.",
    tag: "Business intelligence",
    status: "Available",
    href: "/products/insight",
    accent: "#00c9a7",
    tagline: "All your numbers, one screen.",
    intro: "OrvaIt Insight connects to the data you already have and puts it on clear dashboards, with AI summaries that point out what changed and why it matters.",
    features: [
      { title: "AI summaries", desc: "Plain-English summaries of what moved in your numbers this week." },
      { title: "Ask in plain English", desc: "Type a question like \"which branch sold most?\" and get the answer." },
      { title: "Trend & anomaly alerts", desc: "Get told when a key number moves sharply, before it hurts." },
      { title: "Connects to your data", desc: "Google Sheets, SQL databases and CRMs, in one place." },
      { title: "Role-based dashboards", desc: "The owner, sales and operations each see what they need." },
      { title: "Weekly health report", desc: "An automatic business report, without building it by hand." },
    ],
    orbit: ["Sales", "Stock", "Forecast", "Alerts", "KPIs", "Branches", "Reports", "Trends"],
    forWho: ["Retail chains tracking sales", "Finance teams watching KPIs", "Operations teams planning capacity", "Marketing teams measuring results"],
    price: "From Rs. 14,900 a month",
    whatsapp: "Hi OrvaIT! I'd like to book a demo of OrvaIt Insight.",
    cta: "Book a demo on WhatsApp",
    monogram: "In",
  },
  {
    slug: "flow",
    name: "OrvaIt Flow",
    short: "Workflow automation that connects the tools you already use.",
    tag: "Process automation",
    status: "Available",
    href: "/products/flow",
    accent: "#00c9a7",
    tagline: "Automate the boring work.",
    intro: "OrvaIt Flow connects your existing tools and replaces repetitive manual steps with automated workflows, without your team writing any code.",
    features: [
      { title: "No-code builder", desc: "Build workflows visually, with AI suggesting the next step." },
      { title: "Connects your tools", desc: "Gmail, Slack, WhatsApp, ERPs and more, talking to each other." },
      { title: "Document processing", desc: "Extract, sort and route invoices and forms automatically." },
      { title: "Approvals", desc: "Requests go to the right person and are tracked to the end." },
      { title: "Scheduled & triggered", desc: "Run on a timetable, or the moment something happens." },
      { title: "Full audit trail", desc: "Every automated action logged, with people in the loop where it matters." },
    ],
    orbit: ["Invoices", "Approvals", "Email", "WhatsApp", "Forms", "ERP", "Alerts", "Onboarding"],
    forWho: ["Invoice processing and approvals", "Employee onboarding paperwork", "Support ticket routing", "Stock and reorder management"],
    price: "From Rs. 19,900 a month",
    whatsapp: "Hi OrvaIT! I'd like to book a demo of OrvaIt Flow.",
    cta: "Book a demo on WhatsApp",
    monogram: "Fl",
  },
  {
    slug: "guard",
    name: "OrvaIt Guard",
    short: "Security monitoring for small and mid-size businesses.",
    tag: "Cybersecurity",
    status: "Coming soon",
    href: "/products/guard",
    accent: "#7a94b0",
    tagline: "Security that watches for you.",
    intro: "OrvaIt Guard is our upcoming security monitoring service for small and mid-size businesses: threat detection, alerts and clear monthly reporting at a price that makes sense.",
    features: [
      { title: "Threat detection", desc: "AI-assisted detection and alerts for suspicious activity." },
      { title: "Unusual behaviour", desc: "Flags logins and actions that don't fit a user's normal pattern." },
      { title: "Remote team devices", desc: "Monitoring for laptops and devices outside the office." },
      { title: "Phishing protection", desc: "Spots phishing and social-engineering attempts." },
      { title: "Live dashboard", desc: "Security events in one place, in plain language." },
      { title: "Monthly briefing", desc: "A short report for owners on risks and what was done." },
    ],
    orbit: ["Alerts", "Devices", "Logins", "Phishing", "Reports", "Monitoring", "Response", "Compliance"],
    forWho: ["Businesses holding customer data", "Clinics and healthcare providers", "Remote-first teams", "Companies working towards compliance"],
    price: "Coming soon",
    priceNote: "Join the waitlist and we'll tell you first when it launches.",
    whatsapp: "Hi OrvaIT! Please add me to the waitlist for OrvaIt Guard.",
    cta: "Join the waitlist on WhatsApp",
    monogram: "Gu",
  },
];

/** Products that use the shared light product page (everything except Recruit). */
export const pageProducts = catalog.filter(p => p.slug !== "recruit");
