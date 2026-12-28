/**
 * Headline that rises in word by word on page load (pure CSS, no JS: see "Split words" in globals.css).
 * Only transform animates, inside an overflow mask, so it costs nothing after the first second.
 * Use a non-breaking space (\u00a0) to keep two words together.
 */
import { Fragment } from "react";

export default function SplitWords({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="sw"><span style={{ animationDelay: `${delay + i * 55}ms` }}>{w}</span></span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
