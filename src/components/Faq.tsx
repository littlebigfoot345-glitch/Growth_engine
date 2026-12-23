"use client";

import { useState } from "react";
import { FAQS } from "@/lib/copy";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {FAQS.map((item, index) => {
        const expanded = open === index;
        return (
          <div className="faq-item" key={item.q}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>{item.q}</span>
              <span aria-hidden="true">{expanded ? "–" : "+"}</span>
            </button>
            {expanded ? <p className="faq-a">{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
