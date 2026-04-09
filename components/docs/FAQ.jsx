"use client";

import { useState } from "react";

export default function FAQ({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="docs-faq">
      {items.map((item, index) => (
        <div
          key={index}
          className={`docs-faq__item ${openIndex === index ? "docs-faq__item--open" : ""}`}
        >
          <button
            className="docs-faq__trigger"
            onClick={() => toggle(index)}
            aria-expanded={openIndex === index}
          >
            <span className="docs-faq__question">{item.question}</span>
            <svg
              className="docs-faq__chevron"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div className="docs-faq__answer">
            <div className="docs-faq__answer-inner">{item.answer}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
