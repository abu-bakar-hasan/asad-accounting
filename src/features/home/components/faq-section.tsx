"use client";

import { Container } from "@/components/layout/container";
import { useId, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { homeFaqs } from "../data/faqs";
import styles from "./faq-section.module.css";

export function FAQSection() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const id = useId();
  const pointer = useRef({ x: -1, y: -1 });
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section aria-labelledby={`${id}-heading`} className="bg-surface py-16 sm:py-24">
      <Container>
        <h2 id={`${id}-heading`} className="mb-10 text-center text-3xl font-semibold tracking-tight text-brand-950 sm:mb-14 sm:text-4xl">
          {t("Common questions", "अक्सर पूछे जाने वाले सवाल")}
        </h2>
        <div className="mx-auto max-w-3xl">
          {homeFaqs.map((faq, index) => {
            const open = expanded === index;
            return (
              <article
                key={faq.question}
                className={styles.row}
                data-expanded={open}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;
                  if (pointer.current.x === event.clientX && pointer.current.y === event.clientY) return;
                  pointer.current = { x: event.clientX, y: event.clientY };
                  setExpanded(index);
                }}
              >
                <h3>
                  <button
                    id={`${id}-question-${index}`}
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-answer-${index}`}
                    className={styles.trigger}
                    onClick={() => setExpanded(open ? null : index)}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) setExpanded(index);
                    }}
                  >
                    <span>{isHi ? faq.hiQuestion : faq.question}</span>
                    <span aria-hidden="true" className={styles.icon} />
                  </button>
                </h3>
                <div
                  id={`${id}-answer-${index}`}
                  role="region"
                  aria-labelledby={`${id}-question-${index}`}
                  aria-hidden={!open}
                  className={styles.answer}
                >
                  <div className={styles.clip}>
                    <p className={styles.copy}>{isHi ? faq.hiAnswer : faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
