import type { ReactNode } from "react";

type FaqItem = { q: string; a: ReactNode };

type FaqSectionProps = {
  title?: string;
  items: FaqItem[];
  id?: string;
  /** Hub articles sit inside the content column and should not use marketing section padding. */
  plain?: boolean;
};

export function FaqSection({ title = "Frequently asked questions", items, id, plain = false }: FaqSectionProps) {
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