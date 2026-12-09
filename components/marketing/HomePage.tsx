import Image from "next/image";
import Link from "next/link";
import { UffPhoneLink } from "@/components/UffPhone";
import {
  BORROWER_COMMUNICATION_POLICY,
  BORROWER_CONTACT_CHANNELS,
  COMPANY_NMLS,
  NMLS_CONSUMER_ACCESS,
} from "@/lib/constants";
import { marketingPhotos } from "@/lib/marketingPhotos";
import { programPhotoByPath, type ProgramTilePath } from "@/lib/programTilePhotos";
import { FeeGate } from "@/components/marketing/FeeDisclosure";
import { APPLY_LINK_PROPS, APPLY_URL } from "@/lib/constants";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/seo";

const programTileMeta: { href: ProgramTilePath; tag: string; title: string; blurb: string }[] = [
  { href: "/loans/conventional", tag: "Buy", title: "Conventional", blurb: "The most common home loan for buyers with steady credit." },
  { href: "/loans/fha", tag: "Buy", title: "FHA", blurb: "Flexible credit and down payment guidelines." },
  { href: "/loans/va", tag: "Buy · Refi", title: "VA", blurb: "For eligible veterans, service members and surviving spouses." },
  { href: "/loans/jumbo", tag: "Buy · Refi", title: "Jumbo", blurb: "For loan amounts above conforming limits." },
  { href: "/loans/fixed", tag: "Any goal", title: "Fixed-rate", blurb: "Principal and interest that stay the same." },
  { href: "/loans/arm-vs-fixed", tag: "Any goal", title: "Adjustable-rate", blurb: "A fixed period first, then periodic adjustments." },
  { href: "/refinance/rate-and-term", tag: "Refinance", title: "Rate-and-term", blurb: "Change your rate, your term or both." },
  { href: "/refinance/cash-out", tag: "Refinance", title: "Cash-out", blurb: "Turn part of your equity into cash." },
];

const programTiles = programTileMeta.map((tile) => ({
  ...tile,
  photo: programPhotoByPath[tile.href],
}));

export function HomePage() {
  return (
    <>
      <section className="hero hero-simple">
        <div className="wrap hero-simple-in">
          <span className="chip">
            <span className="dot" />
            Licensed mortgage lender · NMLS #{COMPANY_NMLS}
          </span>
          <h1 className="h-display">
            AI does the paperwork. <span className="em">People make the decisions.</span>
          </h1>
          <p className="lead">
            Buy or refinance with one flat lender fee. A human underwriter reviews every loan.
          </p>
          <div className="simple-ctas">
            <Link className="btn btn-primary btn-lg big-intent" href={APPLY_URL} {...APPLY_LINK_PROPS}>
              I&apos;m buying a home <span className="arr">→</span>
            </Link>
            <Link className="btn btn-primary btn-lg big-intent" href={APPLY_URL} {...APPLY_LINK_PROPS}>
              I&apos;m refinancing <span className="arr">→</span>
            </Link>
          </div>
          <p className="simple-sub">
            Taking cash out? <Link href={APPLY_URL} {...APPLY_LINK_PROPS}>Start here</Link> · Prefer to talk?{" "}
            <UffPhoneLink voiceAgent />
          </p>
          <div className="simple-trust">
            <div>
              <b>Flat lender fee</b>
              <FeeGate mode="proof" />
            </div>
            <div>
              <b>Human underwriter</b>
              <span>A person decides every loan</span>
            </div>
            <div>
              <b>Licensed lender</b>
              <span>
                <a href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">
                  Verify on NMLS
                </a>
              </span>
            </div>
          </div>
          <p className="intent-fine">
            Starting online doesn&apos;t affect your credit score. Marketing calls and texts are a separate, optional
            choice, never bundled into &quot;Continue.&quot;
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="wrap">
          <div className="section-head center">
            <h2 className="h2">
              A real lender, rebuilt around <span className="serif-accent">clarity.</span>
            </h2>
          </div>
          <div className="pillars">
            <article className="pillar">
              <h3>One flat fee</h3>
              <p>Covers underwriting, processing and the credit report. It doesn&apos;t grow with your loan.</p>
              <Link className="link-arrow" href="/pricing">
                See pricing and the fee calculator <span>→</span>
              </Link>
            </article>
            <article className="pillar">
              <h3>AI on the busywork</h3>
              <p>Agents collect and check your documents around the clock, so your file keeps moving.</p>
              <Link className="link-arrow" href="/how-it-works#who">
                What the agents do <span>→</span>
              </Link>
            </article>
            <article className="pillar">
              <h3>People who decide</h3>
              <p>A licensed loan officer you can name and a human underwriter make every decision.</p>
              <Link className="link-arrow" href="/how-it-works#who">
                Who reviews your file <span>→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <HomeHowSection />
      <HomeProgramsSection />
      <HomeFaqSection />
      <HomeCtaSection />
    </>
  );
}

function HomeHowSection() {
  const steps = [
    { title: "Start online", body: "Tell us your goal. See the fee and process up front, without a credit impact.", owners: ["You", "Intake agent"] },
    { title: "Apply & upload", body: "Submit your application and documents. Agents check each one as it arrives.", owners: ["You", "Document agent"] },
    {
      title: "Processing",
      body: `Worksheets are drafted, verified by a mortgage pro, and questions reach you by ${BORROWER_CONTACT_CHANNELS}.`,
      owners: ["Agents", "Mortgage pro"],
    },
    { title: "Underwriting", body: "A human underwriter reviews the full file and issues the credit decision and conditions.", owners: ["Underwriter"] },
    {
      title: "Closing",
      body: "Your licensed loan officer shares your Closing Disclosure for review, then you sign with your settlement agent.",
      owners: ["Loan officer", "You"],
    },
  ];
  return (
    <section className="section section-warm" id="how">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">Five steps, with an owner on every one.</h2>
        </div>
        <ol className="timeline">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <div className="owner">
                {step.owners.map((o) => (
                  <span key={o} className={o === "You" ? "o-you" : o.includes("agent") || o === "Agents" ? "o-ai" : "o-hu"}>
                    {o}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function HomeProgramsSection() {
  return (
    <section className="section" id="programs">
      <div className="wrap">
        <div className="section-head split-head">
          <div>
            <h2 className="h2">Loans for the way you live.</h2>
          </div>
        </div>
        <div className="tiles">
          {programTiles.map((tile, i) => (
            <Link key={tile.href} className={i === 0 ? "tile tile-lg" : "tile"} href={tile.href}>
              <Image src={tile.photo.src} alt={tile.photo.alt} width={1152} height={864} loading={i === 0 ? undefined : "lazy"} />
              <div className="tile-b">
                <span className="tile-k">{tile.tag}</span>
                <h3>{tile.title}</h3>
                <p>{tile.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeFaqSection() {
  const faqs = [
    ["Are you a lender or a marketplace?", "We're a mortgage lender. HomeLoanAgents is a DBA of United Fidelity Funding Corp., NMLS #34381. We don't shop your information to a list of other lenders."],
    ["What does the flat lender fee cover?", "Our flat lender origination fee covers underwriting, processing and the credit report. Third-party services (such as appraisal, title and settlement), government recording fees, prepaid items and escrow deposits are separate and itemized on your Loan Estimate."],
    ["Does AI decide whether I'm ready to close?", "No. AI agents gather, organize and check documents and draft worksheets. A human underwriter reviews your complete file and makes the credit decision."],
    ["Will starting online affect my credit?", "Exploring and starting online doesn't affect your credit score. If you apply, we'll tell you before a credit report is pulled as part of underwriting."],
    ["How fast can I close?", "Our process is designed to move faster because agents work on your file in parallel and around the clock. We don't promise a closing date, because timing also depends on your documents, the property, the appraisal and title."],
    [
      "Why don't you show rates on the site?",
      `A rate depends on your credit, loan amount, property, down payment and the market on the day you lock. Instead of a teaser number, your Loan Estimate and updates from your licensed loan team by ${BORROWER_CONTACT_CHANNELS} show real options and terms.`,
    ],
    ["How we communicate", BORROWER_COMMUNICATION_POLICY],
  ];
  return (
    <section className="section section-warm">
      <JsonLd data={faqJsonLd(faqs.map(([q, a]) => ({ q, a })))} />
      <div className="wrap faq-wrap">
        <div className="section-head">
          <h2 className="h2">Straight answers.</h2>
          <p className="lead muted">
            Can&apos;t find yours? <UffPhoneLink voiceAgent />, or start online for follow-up by{" "}
            {BORROWER_CONTACT_CHANNELS}.
          </p>
        </div>
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <div className="faq-a">
                <p>{a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeCtaSection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta-band on-deep">
          <div className="cb-copy">
            <h2 className="h2">See your options, with the fee already on the table.</h2>
            <p className="muted">
              Start online in a few minutes. Licensed mortgage professionals supervise your file and follow up by{" "}
              {BORROWER_CONTACT_CHANNELS}.
            </p>
            <div className="actions">
              <Link className="btn btn-mint btn-lg" href={APPLY_URL} {...APPLY_LINK_PROPS}>
                Get started <span className="arr">→</span>
              </Link>
              <UffPhoneLink voiceAgent className="btn btn-ghost btn-lg" />
            </div>
          </div>
          <div className="cb-photo">
            <Image src={marketingPhotos.ctaDoorway.src} alt={marketingPhotos.ctaDoorway.alt} width={1152} height={864} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}