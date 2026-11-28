import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { UFF_CONSUMER_PHONE_TEL } from "@/lib/constants";
import { getLiveStateHubs, MORTGAGE_INDEX_PATH } from "@/lib/stateHubs";

export const metadata: Metadata = {
  title: "State mortgage guides",
  description:
    "California and Texas mortgage guides from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381, with official program and loan-limit links.",
  alternates: { canonical: MORTGAGE_INDEX_PATH },
  robots: { index: true, follow: true },
};

export default function MortgageIndexPage() {
  const hubs = getLiveStateHubs();

  return (
    <ContentPage title="State mortgage guides">
      <p>
        HomeLoanAgents publishes a short guide for each state where we can take an application. Each guide covers
        licensing, first-time buyer programs from official state agencies, FHA and conforming loan-limit lookups, and
        local closing customs. United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark
        Ramirez, NMLS #1192984.
      </p>
      <h2>Live guides</h2>
      <ul>
        {hubs.map((hub) => (
          <li key={hub.slug}>
            <Link href={hub.canonicalPath}>{hub.indexLabel}</Link>: {hub.indexSummary}
          </li>
        ))}
      </ul>
      <p>
        Call <a href={UFF_CONSUMER_PHONE_TEL}>(417) 524-3687</a> anytime, or send a text or email, or start on our{" "}
        <Link href="/get-started">Get started</Link> page. We do not promise a live conversation or a callback.
      </p>
      <p>
        More state guides will be added over time. For license numbers and required notices, see{" "}
        <Link href="/licensing">Licensing and disclosures</Link>.
      </p>
    </ContentPage>
  );
}
