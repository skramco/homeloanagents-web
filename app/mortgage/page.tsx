import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StateCardImage, indexStatusTag } from "@/components/StateHubArticle";
import { UFF_CONSUMER_PHONE_TEL } from "@/lib/constants";
import { getLiveStateHubs, MORTGAGE_INDEX_PATH } from "@/lib/stateHubs";
import { APPLY_LINK_PROPS, APPLY_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "State mortgage guides",
    description:
      "Alabama, Arizona, California, Colorado, Florida, Idaho, Illinois, Indiana, Kentucky, Massachusetts, Missouri, Nevada, New Jersey, New Mexico, Oregon, South Dakota, Texas, Virginia, Washington, and Wisconsin mortgage guides from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381, with official program and loan-limit links.",
    path: MORTGAGE_INDEX_PATH,
  }),
  robots: { index: true, follow: true },
};

export default function MortgageIndexPage() {
  const hubs = getLiveStateHubs();

  return (
    <article className="sh-page">
      <div className="sh-col">
        <header className="sh-index-hero">
          <Image src="/brand/homeloanagents-icon-color.svg" width={88} height={88} alt="" />
          <div>
            <p className="sh-eyebrow">State guides</p>
            <h1 className="sh-h1">Find your state&apos;s home loan guide</h1>
            <p className="sh-lead">
              Every state does home buying a little differently. Each guide covers licensing, first-time buyer programs
              from official state agencies, FHA and conforming loan-limit lookups, and local closing customs, written to
              be read with a cup of coffee.
            </p>
          </div>
        </header>
        <div className="sh-index-grid">
          {hubs.map((hub) => {
            const image = hub.cardImage ?? hub.hero;
            return (
              <Link className="sh-scard" href={hub.canonicalPath} key={hub.slug}>
                {image ? <StateCardImage image={image} /> : null}
                <div className="sh-scard-body">
                  <span className="tag">{indexStatusTag(hub)}</span>
                  <h3>{hub.indexLabel}</h3>
                  <p>{hub.indexSummary}</p>
                  <span className="go">Read the guide</span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="sh-body">
          <p>
            United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.
            Call <a href={UFF_CONSUMER_PHONE_TEL}>(417) 524-3687</a> anytime, or send a text or email, or start on our{" "}
            <Link href={APPLY_URL} {...APPLY_LINK_PROPS}>Get started</Link> page. We do not promise a live conversation or a callback.
          </p>
          <p>
            More state guides will be added over time. For license numbers and required notices, see{" "}
            <Link href="/licensing">Licensing and disclosures</Link>.
          </p>
        </div>
      </div>
    </article>
  );
}
