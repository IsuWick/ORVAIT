import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost, formatDate } from "../posts";
import { waLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `https://orvait.com/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { title: post.title, description: post.description, url, type: "article", publishedTime: post.date },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = posts.filter(p => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="blog-wrap">
      {/* Plain <script>, not next/script: next/script dedupes by id and would keep the first post's data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            mainEntityOfPage: `https://orvait.com/blog/${post.slug}`,
            author: { "@type": "Organization", name: "OrvaIT", url: "https://orvait.com" },
            publisher: { "@type": "Organization", name: "OrvaIT", url: "https://orvait.com" },
          }),
        }}
      />
      <div className="container blog-post">
        <Link href="/blog" className="blog-back">← All posts</Link>
        <header data-reveal>
          <p className="blog-meta">
            <span className="blog-tag">{post.tag}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readMins} min read</span>
          </p>
          <h1>{post.title}</h1>
          <p className="blog-lead">{post.description}</p>
        </header>

        <div className="blog-body">
          {post.body.map((b, i) =>
            "h2" in b ? <h2 key={i}>{b.h2}</h2>
            : "ul" in b ? <ul key={i}>{b.ul.map(li => <li key={li}>{li}</li>)}</ul>
            : <p key={i}>{b.p}</p>
          )}
        </div>

        <aside className="blog-cta" data-reveal>
          <div>
            <p className="blog-cta-title">Want this for your business?</p>
            <p>Message us on WhatsApp at +94 71 451 6562. We reply Monday to Friday, 9am to 6pm (Sri Lanka time).</p>
          </div>
          <div className="blog-cta-actions">
            <a className="blog-btn blog-btn-wa" href={waLink(post.cta.whatsapp)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
            <Link className="blog-btn" href={post.cta.href}>{post.cta.label}</Link>
          </div>
        </aside>
      </div>

      <div className="container">
        <p className="blog-label blog-more-head">More from the blog</p>
        <ul className="blog-list">
          {more.map(p => (
            <li key={p.slug} data-reveal>
              <Link href={`/blog/${p.slug}`} data-tilt="6">
                <span className="blog-meta"><span className="blog-tag">{p.tag}</span><time dateTime={p.date}>{formatDate(p.date)}</time></span>
                <span className="blog-card-title">{p.title}</span>
                <span className="blog-more">Read post →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
