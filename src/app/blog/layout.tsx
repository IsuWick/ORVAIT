import type { ReactNode } from "react";
import "./blog.css";

/** Light, reading-friendly theme for every /blog page. Styles: blog.css (all under .blog). */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return <div className="blog">{children}</div>;
}
