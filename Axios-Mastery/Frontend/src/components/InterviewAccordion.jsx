import { useState } from "react";

export default function InterviewAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div className="accordion-item" key={i}>
          <button
            className="accordion-question"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span>Q: {item.q}</span>
            <span className="accordion-caret">{openIndex === i ? "▲" : "▼"}</span>
          </button>
          {openIndex === i && <div className="accordion-answer">{item.a}</div>}
        </div>
      ))}
    </div>
  );
}
