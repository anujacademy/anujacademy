"use client";

import { useState } from "react";
import { FAQS } from "@/js/siteData";
import { getNextFaqId } from "@/js/faqLogic";
import styles from "./FaqSection.module.css";

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0]?.id || null);

  return (
    <section className="sectionAlt">
      <div className="container">
        <div className="sectionHeader">
          <span className="eyebrow">Frequently Asked Questions</span>
          <h2>Common Questions from Parents &amp; Students</h2>
          <p>
            Clear answers on classes, study medium, weekly testing, and how to
            join Anuj Academy.
          </p>
        </div>

        <div className={styles.faqList}>
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={styles.faqItem}>
                <button
                  id={`btn-${item.id}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  className={styles.faqQuestion}
                  onClick={() => setOpenId((prev) => getNextFaqId(prev, item.id))}
                >
                  <span>{item.question}</span>
                  <span className={styles.toggleMark} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div id={`panel-${item.id}`} className={styles.faqAnswer}>
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
