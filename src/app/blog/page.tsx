import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { posts, formatDate } from "./posts";
import SplitWords from "@/components/SplitWords";

export const metadata: Metadata = {
  title: "Blog: software, marketing and SEO for growing businesses",
  description:
    "Practical guides from OrvaIT on websites, POS systems, SEO, digital marketing, hiring and automation, plus news on our products ORVA AURUM, Recruit, Insight and Flow.",
  keywords: ["OrvaIT blog", "SEO guide", "POS system guide", "hotel channel manager", "virtual jewellery try-on", "candidate assessment"],
  alternates: { canonical: "https://orvait.com/blog" },
  openGraph: {
    title: "OrvaIT Blog",
    description: "Practical guides on software, marketing and SEO for growing businesses.",
    url: "https://orvait.com/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrvaIT Blog",
    description: "Practical guides on software, marketing and SEO for growing businesses.",
  },
};

export default function BlogIndex() {
  return (
    <section className="blog-wrap">
      <div className="container">
        <header className="blog-head">
          <p className="blog-label">Blog</p>
          <h1><SplitWords text="Notes on building, marketing and running a business online." /></h1>
          <p className="blog-lead">Practical guides from our team, and what we are learning from the products we build.</p>
        </header>

        <ul className="blog-list">
          {posts.map((p, i) => (
            <li key={p.slug} data-reveal style={{ "--i": i % 3 } as CSSProperties}>
              <Link href={`/blog/${p.slug}`} data-tilt="6">
                <span className="blog-meta">
                  <span className="blog-tag">{p.tag}</span>
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                  <span>{p.readMins} min read</span>
                </span>
                <span className="blog-card-title">{p.title}</span>
                <span className="blog-card-desc">{p.description}</span>
                <span className="blog-more">Read post →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
