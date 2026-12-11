import Link from "next/link";
import { Fragment } from "react";
import { FaqSection } from "@/components/FaqSection";
import { HubIcon } from "@/components/HubIcon";
import { APPLY_LINK_PROPS, APPLY_URL, UFF_CONSUMER_PHONE_TEL, linkTargetProps } from "@/lib/constants";
import {
  CALLBACK_MICROCOPY,
  HUB_LOOKUPS,
  HUB_STEPS,
  TALK_MICROCOPY,
  type HubImage,
  type RichPart,
  type StateHub,
} from "@/lib/stateHubs";

const PHONE_LABEL = "(417) 524-3687";
const PROMISE_SUFFIX = ` ${CALLBACK_MICROCOPY}`;
const SITE = "https://homeloanagents.com";

const WIDE_WIDTHS = [640, 960, 1280, 1600, 2240];
const TALL_WIDTHS = [480, 800, 1170];
const CARD_WIDTHS = [480, 720];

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
            <Link key={key} href={part.href} {...linkTargetProps(part.href)}>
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

function srcSet(base: string, widths: number[], ext: "avif" | "webp", variant: "wide" | "tall" | "card") {
  return widths.map((width) => `${base}-${variant}-${width}.${ext} ${width}w`).join(", ");
}

export function HeroPreload({ hero }: { hero: HubImage }) {
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        fetchPriority="high"
        media="(max-width: 640px)"
        imageSrcSet={srcSet(hero.base, TALL_WIDTHS, "avif", "tall")}
        imageSizes="100vw"
      />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        fetchPriority="high"
        media="(min-width: 641px)"
        imageSrcSet={srcSet(hero.base, WIDE_WIDTHS, "avif", "wide")}
        imageSizes="(max-width: 1168px) calc(100vw - 48px), 1120px"
      />
    </>
  );
}

function HeroFigure({ hero }: { hero: HubImage }) {
  const position = `${hero.focal.x}% ${hero.focal.y}%`;
  return (
    <figure className="sh-hero">
      <picture>
        <source media="(max-width: 640px)" type="image/avif" srcSet={srcSet(hero.base, TALL_WIDTHS, "avif", "tall")} sizes="100vw" />
        <source media="(max-width: 640px)" type="image/webp" srcSet={srcSet(hero.base, TALL_WIDTHS, "webp", "tall")} sizes="100vw" />
        <source type="image/avif" srcSet={srcSet(hero.base, WIDE_WIDTHS, "avif", "wide")} sizes="(max-width: 1168px) calc(100vw - 48px), 1120px" />
        <source type="image/webp" srcSet={srcSet(hero.base, WIDE_WIDTHS, "webp", "wide")} sizes="(max-width: 1168px) calc(100vw - 48px), 1120px" />
        <img
          src={`${hero.base}-wide-1280.webp`}
          width={1280}
          height={640}
          alt={hero.alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition: position }}
        />
      </picture>
      <figcaption>{hero.credit}</figcaption>
    </figure>
  );
}

export function StateCardImage({ image }: { image: Pick<HubImage, "base" | "alt" | "focal"> }) {
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(image.base, CARD_WIDTHS, "avif", "card")} sizes="(max-width: 640px) 100vw, 360px" />
      <source type="image/webp" srcSet={srcSet(image.base, CARD_WIDTHS, "webp", "card")} sizes="(max-width: 640px) 100vw, 360px" />
      <img
        src={`${image.base}-card-720.webp`}
        width={720}
        height={480}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: `${image.focal.x}% ${image.focal.y}%` }}
      />
    </picture>
  );
}

function leadWithoutPromise(parts: RichPart[]): RichPart[] {
  const next = parts.map((part) => ({ ...part }));
  const last = next[next.length - 1];
  if (last?.kind === "text" && last.text.endsWith(PROMISE_SUFFIX)) {
    last.text = last.text.slice(0, -PROMISE_SUFFIX.length);
  }
  return next;
}

function EmphasizedH1({ text }: { text: string }) {
  const brand = "HomeLoanAgents";
  const index = text.indexOf(brand);
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <em>{brand}</em>
      {text.slice(index + brand.length)}
    </>
  );
}

function CtaRow({ mint = false }: { mint?: boolean }) {
  return (
    <div className="sh-cta-row">
      <Link className={mint ? "sh-btn sh-btn-mint" : "sh-btn sh-btn-primary"} href={APPLY_URL} {...APPLY_LINK_PROPS}>
        Get started <HubIcon name="arrow" />
      </Link>
      <a className={mint ? "sh-btn sh-btn-outline-light" : "sh-btn sh-btn-ghost"} href={UFF_CONSUMER_PHONE_TEL}>
        <HubIcon name="phone" /> Call {PHONE_LABEL}
      </a>
    </div>
  );
}

function cardColumns(count: number) {
  return count === 2 || count === 4 ? "sh-cards two" : "sh-cards";
}

function plainAnswer(parts: RichPart[]): string {
  return parts
    .map((part) => {
      if (part.kind === "text") return part.text;
      if (part.kind === "phone") return PHONE_LABEL;
      return part.label;
    })
    .join("");
}

export function StateHubJsonLd({ hub }: { hub: StateHub }) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "State guides", item: `${SITE}/mortgage` },
      { "@type": "ListItem", position: 2, name: hub.name, item: `${SITE}${hub.canonicalPath}` },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: hub.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plainAnswer(item.a) },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}

export function indexStatusTag(hub: StateHub): string {
  if (hub.code === "TX") return "Mortgage banker registration";
  if (hub.code === "CO") return "Mortgage company registration";
  if (hub.code === "MO") return "Mortgage company license";
  if (hub.code === "MA") return "Mortgage lender license";
  if (hub.code === "NJ") return "Residential mortgage lender license";
  if (hub.code === "VA") return "Lender license";
  if (hub.code === "KY") return "Mortgage company license";
  if (hub.code === "AL") return "Consumer credit license";
  if (hub.code === "NM") return "Mortgage loan company license";
  if (hub.code === "CA") return "Licensed";
  return "Licensed";
}

export function StateHubArticle({ hub }: { hub: StateHub }) {
  const toc = [
    ...hub.sections.filter((section) => section.id !== "talk"),
    { id: "faq", heading: hub.faqTitle },
  ];

  return (
    <article className="sh-page">
      {hub.hero ? (
        <div className="sh-col-wide sh-hero-wrap">
          <HeroFigure hero={hub.hero} />
        </div>
      ) : null}
      <div className="sh-col">
        <header className="sh-head">
          <nav className="sh-crumbs" aria-label="Breadcrumb">
            <Link href="/mortgage">State guides</Link>
            <span aria-hidden>/</span>
            <span>{hub.name}</span>
          </nav>
          <p className="sh-eyebrow">
            <HubIcon name="pin" /> {hub.name} state guide
          </p>
          <h1 className="sh-h1">
            <EmphasizedH1 text={hub.h1} />
          </h1>
          {hub.intro ? <p className="sh-lead">{hub.intro}</p> : null}
          <p className="sh-lead-sm">
            <RichText parts={leadWithoutPromise(hub.lead)} />
          </p>
          <CtaRow />
          <p className="sh-micro">{CALLBACK_MICROCOPY}</p>
          {hub.highlights ? (
            <div className="sh-glance">
              {hub.highlights.map((item) => (
                <div className="sh-glance-item" key={item.title}>
                  <span className="sh-ico">
                    <HubIcon name={item.icon} />
                  </span>
                  <p>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </header>

        <nav className="sh-toc" aria-label="On this page">
          <p>On this page</p>
          <ul>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.heading}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sh-body">
          {hub.sections.map((section) => {
            if (section.id === "talk") {
              return (
                <section className="sh-cta" id="talk" key="talk">
                  <h2>{section.heading}</h2>
                  {section.blocks.map((block, index) => {
                    if (block.kind !== "p") return null;
                    const text = block.parts.map((part) => (part.kind === "text" ? part.text : "")).join("");
                    if (text.startsWith("United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer:")) {
                      return null;
                    }
                    const trimmed = block.parts.map((part) =>
                      part.kind === "text"
                        ? { ...part, text: part.text.replace(/ This page is general information\..*$/, "") }
                        : part,
                    );
                    return (
                      <p key={`talk-${index}`}>
                        <RichText parts={trimmed} />
                      </p>
                    );
                  })}
                  <CtaRow mint />
                  <p className="sh-micro">{TALK_MICROCOPY}</p>
                </section>
              );
            }

            return (
              <section className="sh-section" id={section.id} key={section.id}>
                <h2 className="sh-h2">
                  {section.icon ? (
                    <span className="sh-ico">
                      <HubIcon name={section.icon} />
                    </span>
                  ) : null}
                  {section.heading}
                </h2>
                {section.id === "working-with" && hub.license ? (
                  <dl className="sh-card sh-license">
                    {hub.license.map((row) => (
                      <Fragment key={row.label}>
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </Fragment>
                    ))}
                  </dl>
                ) : null}
                {section.blocks.map((block, index) => {
                  const key = `${section.id}-${block.kind}-${index}`;
                  if (block.kind === "p") {
                    return (
                      <p key={key}>
                        <RichText parts={block.parts} />
                      </p>
                    );
                  }
                  if (block.kind === "ul") {
                    return (
                      <ul key={key}>
                        {block.items.map((item, itemIndex) => (
                          <li key={`${key}-${itemIndex}`}>
                            <RichText parts={item} />
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.kind === "notice") {
                    return (
                      <p key={key} className="state-license-verbatim">
                        {block.text}
                      </p>
                    );
                  }
                  if (block.kind === "steps") {
                    return (
                      <ol className="sh-steps" key={key}>
                        {(hub.steps ?? HUB_STEPS).map((step) => (
                          <li key={step.title}>
                            <strong>{step.title}</strong>
                            {step.text}
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  if (block.kind === "lookups") {
                    return (
                      <div className="sh-lookups" key={key}>
                        {HUB_LOOKUPS.map((lookup) => (
                          <a key={lookup.href} className="sh-lookup" href={lookup.href} target="_blank" rel="noopener noreferrer">
                            <span className="sh-ico">
                              <HubIcon name="search" />
                            </span>
                            <span>
                              <b>{lookup.label}</b>
                              {lookup.text}
                            </span>
                            <span className="arrow">
                              <HubIcon name="arrow" />
                            </span>
                          </a>
                        ))}
                      </div>
                    );
                  }
                  if (block.kind === "programs" && hub.programs) {
                    return (
                      <div key={key}>
                        <div className={cardColumns(hub.programs.length)}>
                          {hub.programs.map((program) => (
                            <article className="sh-pcard" key={program.name}>
                              <span className="sh-ico">
                                <HubIcon name={program.icon} />
                              </span>
                              <h3>{program.name}</h3>
                              <p>{program.summary}</p>
                              <a href={program.href} target="_blank" rel="noopener noreferrer">
                                {program.linkLabel}
                              </a>
                            </article>
                          ))}
                        </div>
                        {hub.programsNote ? <p className="sh-note">{hub.programsNote}</p> : null}
                      </div>
                    );
                  }
                  if (block.kind === "costCards" && hub.closingCosts) {
                    return (
                      <div className={cardColumns(hub.closingCosts.items.length)} key={key}>
                        {hub.closingCosts.items.map((item) => (
                          <article className="sh-pcard warm" key={item.title}>
                            <span className="sh-ico">
                              <HubIcon name={item.icon} />
                            </span>
                            <h3>{item.title}</h3>
                            <p>
                              <RichText parts={item.text} />
                            </p>
                          </article>
                        ))}
                      </div>
                    );
                  }
                  return null;
                })}
                {section.highlight ? (
                  <aside className="sh-highlight">
                    <span className="sh-ico">
                      <HubIcon name="sun" />
                    </span>
                    <p>
                      <strong>{section.highlight.label ?? "Good to know"}</strong>
                      {section.highlight.text}
                    </p>
                  </aside>
                ) : null}
                {section.id === "programs" && hub.pullQuote ? (
                  <blockquote className="sh-quote">
                    <p>{hub.pullQuote}</p>
                  </blockquote>
                ) : null}
              </section>
            );
          })}
          <FaqSection
            accordion
            id="faq"
            title={hub.faqTitle}
            items={hub.faqs.map((faq) => ({
              q: faq.q,
              a: <RichText parts={faq.a} />,
            }))}
          />
        </div>
      </div>
    </article>
  );
}
