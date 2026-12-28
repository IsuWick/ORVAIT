"use client";
import { useState } from "react";
import { waLink } from "@/lib/whatsapp";

// [chip label, phrase used in the message]
const businesses: [string, string][] = [
  ["Hotel or villa",   "I run a hotel or villa"],
  ["Restaurant or café", "I run a restaurant"],
  ["Shop",             "I run a shop"],
  ["Online store",     "I run an online store"],
  ["Tour company",     "I run a tour company"],
  ["Startup",          "I'm building a startup"],
  ["Factory",          "I run a factory"],
  ["Something else",   "I run a business"],
];

const needs: [string, string][] = [
  ["A website",            "I need a website"],
  ["A mobile app",         "I need a mobile app"],
  ["A POS system",         "I need a POS system"],
  ["Custom software",      "I need custom software"],
  ["Digital marketing",    "I need digital marketing to bring in more customers"],
  ["Advanced SEO",         "I need advanced SEO to rank higher on Google"],
  ["A long-term tech partner", "I'm looking for a long-term tech partner"],
  ["Not sure yet",         "I'm not sure yet what I need"],
];

function Chips({ items, value, onPick, label }: {
  items: [string, string][]; value: number; onPick: (i: number) => void; label: string;
}) {
  return (
    <div className="wa-chips" role="radiogroup" aria-label={label}>
      {items.map(([text], i) => (
        <button
          key={text}
          type="button"
          role="radio"
          aria-checked={value === i}
          className={value === i ? "is-on" : undefined}
          onClick={() => onPick(i)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export default function WhatsAppPicker() {
  const [biz, setBiz] = useState(0);
  const [need, setNeed] = useState(0);
  const message = `Hi OrvaIT! ${businesses[biz][1]}. ${needs[need][1]}. Can we talk?`;

  return (
    <div className="wa-panel">
      <p className="wa-step"><span>1.</span> I run a</p>
      <Chips items={businesses} value={biz} onPick={setBiz} label="I run a" />

      <p className="wa-step"><span>2.</span> I need</p>
      <Chips items={needs} value={need} onPick={setNeed} label="I need" />

      <p className="wa-bubble" aria-live="polite">{message}</p>

      <a className="wa-send" href={waLink(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon /> Send on WhatsApp
      </a>
      <p className="wa-note">You can edit it before you send. We reply Monday to Friday, 9am to 6pm (Sri Lanka time).</p>
    </div>
  );
}

export function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.3l5.72-1.5a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}
