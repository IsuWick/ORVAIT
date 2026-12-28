import Link from "next/link";
import LocalTime from "@/components/LocalTime";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "Services",
    links: [
      ["Websites", "/services"],
      ["Mobile apps", "/services"],
      ["POS & inventory", "/services"],
      ["Custom software", "/services"],
      ["AI & automation", "/services"],
      ["Digital marketing & SEO", "/#pricing"],
      ["Hospitality & tourism", "/services/hospitality-tourism"],
    ],
  },
  {
    title: "Products",
    links: [
      ["ORVA AURUM", "/products/aurum"],
      ["OrvaIt Recruit", "/products/recruit"],
      ["OrvaIt Insight", "/products/insight"],
      ["OrvaIt Flow", "/products/flow"],
      ["OrvaIt Guard", "/products/guard"],
    ],
  },
  {
    title: "Company",
    links: [
      // ["About", "/about"],  — page is hidden for now
      ["Blog", "/blog"],
      ["Careers", "/careers"],
      ["Contact", "/contact"],
    ],
  },
];

const ArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand + contact */}
          <div className="footer-brand">
            <Link href="/" className="nav-logo">
              <span className="nav-logo-dot" />
              ORVA IT
            </Link>
            <p className="footer-blurb">
              A software studio in Colombo building websites, apps, POS systems and business tools for growing Sri Lankan companies.
            </p>

            <ul className="footer-contact">
              <li><a href="mailto:hello@orvait.com">hello@orvait.com</a></li>
              <li><a href="tel:+94714516562">+94 71 451 6562</a> · <a href="https://wa.me/94714516562" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li className="footer-status">
                <span className="footer-dot" aria-hidden="true" />
                Colombo <LocalTime /> · Mon–Fri, 9am–6pm
              </li>
            </ul>
          </div>

          {/* Link columns. A div with role, not <nav>: globals.css styles bare `nav` as the fixed top bar. */}
          <div className="footer-cols" role="navigation" aria-label="Footer">
            {columns.map(col => (
              <div key={col.title}>
                <p className="footer-heading">{col.title}</p>
                <ul>
                  {col.links.map(([label, href]) => (
                    <li key={label}><Link href={href}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Oversized wordmark */}
        <p className="footer-wordmark" aria-hidden="true">ORVA IT</p>

        <div className="footer-bottom">
          <p>© {year} OrvaIt (Pvt) Ltd · Colombo, Sri Lanka</p>
          <div className="footer-bottom-links">
            <a href="https://www.linkedin.com/company/orvait/" target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight />
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
