"use client";

import { useState } from "react";

const faqs: { q: string; a: string }[] = [
  {
    q: "Why did Creative Duo change its name?",
    a: "Vyrelis better reflects who we are today and the broader vision we are building toward, while keeping the same creative partnership at the core.",
  },
  {
    q: "Will the work and team stay the same?",
    a: "Yes. The people, values, and creative commitment you know remain. Only the name and visual identity have evolved.",
  },
  {
    q: "Where can I find the new Vyrelis website?",
    a: "Everything lives at vyrelis.com — our new digital home for the brand, products, and ways to connect.",
  },
  {
    q: "How can I get in touch?",
    a: "Reach out through vyrelis.com or your usual contacts. We would love to hear from you as we open this next chapter.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section faq" id="faq">
      <div className="section-head">
        <p className="eyebrow">FAQ</p>
        <h2>Common questions about our rebrand.</h2>
      </div>
      <div className="faq-list">
        {faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className={`faq-item${isOpen ? " open" : ""}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="faq-toggle" aria-hidden>
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              <div className="faq-panel" data-open={isOpen ? "true" : "false"}>
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
