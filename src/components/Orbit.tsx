import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * 3D emblem: words circle a centre tile in 360°, inside a dark panel that tilts with the pointer.
 * Pure CSS 3D (styles: .pp-stage… in app/light.css); the loops pause off screen (data-loop).
 * Decorative only: hidden from screen readers.
 */
export default function Orbit({ words, center, logo }: {
  words: string[];
  center?: string;
  logo?: { src: string; width: number; height: number };
}) {
  return (
    <div className="pp-stage" data-tilt="10" data-loop aria-hidden="true">
      <div className="pp-scene">
        <span className="pp-ring" />
        <span className="pp-ring pp-ring-2" />
        <div className="pp-orbit" style={{ "--n": words.length } as CSSProperties}>
          {words.map((w, i) => (
            <span key={w} style={{ "--i": i } as CSSProperties}>{w}</span>
          ))}
        </div>
        <div className="pp-core">
          {logo
            ? <Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="160px" priority />
            : <span>{center}</span>}
        </div>
      </div>
    </div>
  );
}
