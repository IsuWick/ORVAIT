"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Routes that render on a white background and need the light nav variant:
// the homepage, /services, /products, every /blog page, and the light product pages
// (products/catalog.ts, all but Recruit). /services/hospitality-tourism and /products/recruit stay dark.
const isLightRoute = (path: string) =>
  ["/", "/services", "/products", "/blog"].includes(path) || path.startsWith("/blog/") ||
  /^\/products\/(aurum|insight|flow|guard)$/.test(path);

export default function Nav() {
  const pathname = usePathname();
  const light = isLightRoute(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMobileOpen(false);

  return (
    <>
      <nav className={[scrolled && "nav-scrolled", light && "nav-light"].filter(Boolean).join(" ")}>
        <Link href="/" className="nav-logo" onClick={close}>
          <span className="nav-logo-dot" />
          ORVA IT
        </Link>

        <ul className="nav-links">
          <li><Link href="/products">Products</Link></li>
          <li><Link href="/services">Services</Link></li>
          {/* <li><Link href="/about">About</Link></li> */}
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/careers">Careers</Link></li>
          <li><Link href="/contact">Contact</Link></li>
          <li>
            <Link href="/contact" className="nav-cta">
              Get started
            </Link>
          </li>
        </ul>

        <button
          className={`nav-hamburger${mobileOpen ? " open" : ""}`}
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`nav-mobile${light ? " nav-mobile-light" : ""}${mobileOpen ? " open" : ""}`}>
        <Link href="/products" onClick={close}>Products</Link>
        <Link href="/services" onClick={close}>Services</Link>
        {/* <Link href="/about" onClick={close}>About</Link> */}
        <Link href="/blog" onClick={close}>Blog</Link>
        <Link href="/careers" onClick={close}>Careers</Link>
        <Link href="/contact" onClick={close}>Contact</Link>
        <Link href="/contact" className="nav-cta" onClick={close}>Get started</Link>
      </div>
    </>
  );
}
