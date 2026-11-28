import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { UFF_CONSUMER_PHONE_TEL } from "@/lib/constants";
import type { RichPart, StateHub } from "@/lib/stateHubs";

const PHONE_LABEL = "(417) 524-3687";

export function RichText({ parts }: { parts: RichPart[] }) {
  return (
    <>
      {parts.map((part, index) => {
        const key = `${part.kind}-${index}`;
        if (part.kind === "text") {
          return <span key={key}>{part.text}</span>;
        }
        if (part.kind === "phone") {
          return (
            <a key={key} href={UFF_CONSUMER_PHONE_TEL}>
              {PHONE_LABEL}
            </a>
          );
        }
        if (part.kind === "internal") {
          return (
            <Link key={key} href={part.href}>
              {part.label}
            </Link>
          );
        }
        return (
          <a key={key} href={part.href} target="_blank" rel="noopener noreferrer">
            {part.label}
          </a>
        );
      })}
    </>
  );
}

export function StateHubArticle({ hub }: { hub: StateHub }) {
  return (
    <>
      {hub.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.blocks.map((block, index) => {
            if (block.kind === "p") {
              return (
                <p key={`${section.heading}-p-${index}`}>
                  <RichText parts={block.parts} />
                </p>
              );
            }
            if (block.kind === "ul") {
              return (
                <ul key={`${section.heading}-ul-${index}`}>
                  {block.items.map((item, itemIndex) => (
                    <li key={`${section.heading}-li-${itemIndex}`}>
                      <RichText parts={item} />
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={`${section.heading}-notice-${index}`} className="state-license-verbatim">
                {block.text}
              </p>
            );
          })}
        </section>
      ))}
      <FaqSection
        plain
        title={hub.faqTitle}
        items={hub.faqs.map((faq) => ({
          q: faq.q,
          a: <RichText parts={faq.a} />,
        }))}
      />
    </>
  );
}
