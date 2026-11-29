import type { ReactNode } from "react";

type FaqItem = { q: string; a: ReactNode };

type FaqSectionProps = {
  title?: string;
  items: FaqItem[];
  id?: string;
  /** Hub articles sit inside the content column and should not use marketing section padding. */
  plain?: boolean;
  /** Native details accordion. Answers stay in the DOM. */
  accordion?: boolean;
};

export function FaqSection({
  title = "Frequently asked questions",
  items,
  id,
  plain = false,
  accordion = false,
}: FaqSectionProps) {
  if (accordion) {
    return (
      <section id={id} className="sh-section">
        <h2 className="sh-h2">{title}</h2>
        <div className="sh-faq">
          {items.map((item, index) => (
            <details key={item.q} open={index === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    );
  }

  const list = (
    <dl className="faq-list">
      {items.map((item) => (
        <div key={item.q} className="faq-item">
          <dt>{item.q}</dt>
          <dd>{item.a}</dd>
        </div>
      ))}
    </dl>
  );

  if (plain) {
    return (
      <section id={id}>
        <h2>{title}</h2>
        {list}
      </section>
    );
  }

  return (
    <section className="section section-alt" id={id}>
      <div className="section-inner">
        <h2>{title}</h2>
        {list}
      </div>
    </section>
  );
}