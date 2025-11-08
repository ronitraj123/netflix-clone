import React, { useState } from "react";

const faqList = [
  {
    q: "What is Netflix?",
    a: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, and more.",
  },
  {
    q: "How much does Netflix cost?",
    a: "Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
  },
  {
    q: "Where can I watch?",
    a: "Watch anywhere, anytime, on an unlimited number of devices.",
  },
  {
    q: "How do I cancel?",
    a: "Netflix is flexible. There are no annoying contracts. You can cancel anytime.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>
      {faqList.map((item, i) => (
        <div
          key={i}
          className={`faq-item ${active === i ? "active" : ""}`}
          onClick={() => setActive(active === i ? null : i)}
        >
          <div className="faq-question">
            <span>{item.q}</span>
            <span>{active === i ? " ✕" : " +"}</span>
          </div>
          {active === i && <p className="faq-answer">{item.a}</p>}
        </div>
      ))}
    </section>
  );
};

export default FAQ;
