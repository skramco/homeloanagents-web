import type { Metadata } from "next";
import Link from "next/link";
import { HubIcon } from "@/components/HubIcon";
import { withUffPhoneLinks } from "@/components/UffPhone";
import { AI_DISCLOSURE, HLA_CONSUMER_PHONE, HLA_CONSUMER_PHONE_TEL, NMLS_CONSUMER_ACCESS } from "@/lib/constants";
import { licensingPageHeader, stateLicenseBlocks } from "@/lib/licenseStates";
import { TALK_MICROCOPY } from "@/lib/stateHubs";
import { APPLY_LINK_PROPS, APPLY_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Licensing & disclosures",
    description:
      "State licenses, NMLS #34381, and required disclosures for HomeLoanAgents, a trade name of United Fidelity Funding Corp.",
    path: "/licensing",
  }),
};

const INTRO =
  "This page lists company and loan-officer licensing information for United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.";

export default function LicensingPage() {
  const header = licensingPageHeader;
  const blocks = stateLicenseBlocks();

  return (
    <article className="sh-page licensing-page">
      <div className="sh-col">
        <header className="sh-head">
          <p className="sh-crumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Licensing &amp; disclosures</span>
          </p>
          <p className="sh-eyebrow">Licensing</p>
          <h1 className="sh-h1">Licensing &amp; disclosures</h1>
          <p className="sh-lead">{INTRO}</p>
          <p className="sh-lead-sm">{header.originatorNote}</p>
        </header>

        <section className="sh-card licensing-company" aria-labelledby="company-licensing">
          <h2 id="company-licensing" className="sh-h2">
            {header.company}
          </h2>
          <p>
            NMLS #34381 ·{" "}
            <a href={header.nmlsCompanyUrl} target="_blank" rel="noopener noreferrer">
              View NMLS record
            </a>
          </p>
          <p>
            Principal office: {header.address} ·{" "}
            <a href={HLA_CONSUMER_PHONE_TEL}>{HLA_CONSUMER_PHONE}</a>
          </p>
          <p>
            Loan officer: {header.loName}, MLO, NMLS #{header.loNmls} ·{" "}
            <a href={header.loNmlsUrl} target="_blank" rel="noopener noreferrer">
              View NMLS record
            </a>
          </p>
          <p>{header.footerPhrase}</p>
        </section>

        <nav className="sh-toc" aria-label="On this page">
          <p>On this page</p>
          <ul>
            <li>
              <a href="#company-licensing">Company</a>
            </li>
            <li>
              <a href="#state-licenses">State licenses</a>
            </li>
            <li>
              <a href="#ai-assisted-workflow">AI-assisted workflow disclosure</a>
            </li>
            <li>
              <a href="#educational-content">Educational content</a>
            </li>
          </ul>
        </nav>

        <section className="sh-section" aria-labelledby="state-licenses">
          <h2 id="state-licenses" className="sh-h2">
            State licenses
          </h2>
          <nav className="sh-toc sh-toc-states" aria-label="States">
            <ul>
              {blocks.map((state) => (
                <li key={state.id}>
                  <a href={`#${state.id}`}>{state.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="sh-state-stack">
            {blocks.map((state) => (
              <article key={state.id} id={state.id} className="sh-card state-license-block">
                <h3>{state.title}</h3>
                {state.licenseLines.map((line) => (
                  <p key={line} className="state-license-verbatim">
                    {state.washingtonNmlsLink ? (
                      <>
                        {withUffPhoneLinks(line)}
                        {" · "}
                        <a href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">
                          NMLS Consumer Access
                        </a>
                      </>
                    ) : (
                      withUffPhoneLinks(line)
                    )}
                  </p>
                ))}
                <p className="state-license-verbatim">{withUffPhoneLinks(state.loanOfficerLine)}</p>
                {state.publicVerbatim?.map((text) => (
                  <blockquote key={text.slice(0, 40)} className="state-mandatory-verbatim">
                    {text}
                  </blockquote>
                ))}
                {state.id === "california" ? (
                  <p>
                    <Link href="/mortgage/california">California home loans guide</Link>
                  </p>
                ) : null}
                {state.id === "texas" ? (
                  <p>
                    <Link href="/mortgage/texas">Texas home loans guide</Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="sh-section" aria-labelledby="ai-assisted-workflow">
          <h2 id="ai-assisted-workflow" className="sh-h2">
            AI-assisted workflow disclosure
          </h2>
          <p>{AI_DISCLOSURE}</p>
          <p>
            HomeLoanAgents uses AI agents for portions of the loan workflow, supervised by people. Licensed staff
            remain responsible for supervised lending activities.
          </p>
        </section>

        <section className="sh-section" aria-labelledby="educational-content">
          <h2 id="educational-content" className="sh-h2">
            Educational content
          </h2>
          <p>
            Information on this site is for general education about our model. It does not constitute a commitment to
            lend, a promise of a specific underwriting outcome, or a promise of any particular rate or savings.
          </p>
          <p>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
          </p>
        </section>

        <section className="sh-cta" aria-labelledby="licensing-contact">
          <h2 id="licensing-contact">Get in touch</h2>
          <p>Call {HLA_CONSUMER_PHONE} or start an application online.</p>
          <div className="sh-cta-row">
            <Link className="sh-btn sh-btn-mint" href={APPLY_URL} {...APPLY_LINK_PROPS}>
              Get started <HubIcon name="arrow" />
            </Link>
            <a className="sh-btn sh-btn-outline-light" href={HLA_CONSUMER_PHONE_TEL}>
              <HubIcon name="phone" /> Call {HLA_CONSUMER_PHONE}
            </a>
          </div>
          <p className="sh-micro">{TALK_MICROCOPY}</p>
        </section>
      </div>
    </article>
  );
}
