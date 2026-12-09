import type { Metadata } from "next";
import { LearnHubPage } from "@/components/marketing/LearnHubPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Learning center",
    description:
      "Mortgage guides on process, fees, credit, and affordability. Education only—not loan offers, rate quotes, or promises of specific outcomes.",
    path: "/learn",
  }),
};

export default function LearnIndex() {
  return <LearnHubPage />;
}