import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { RichText, StateHubArticle } from "@/components/StateHubArticle";
import { getLiveStateHubs, getStateHub } from "@/lib/stateHubs";

type StatePageProps = {
  params: Promise<{ state: string }>;
};

export function generateStaticParams() {
  return getLiveStateHubs().map((hub) => ({ state: hub.slug }));
}

export async function generateMetadata({ params }: StatePageProps): Promise<Metadata> {
  const { state } = await params;
  const hub = getStateHub(state);
  if (!hub) {
    return {};
  }
  return {
    title: hub.title,
    description: hub.description,
    alternates: { canonical: hub.canonicalPath },
    robots: { index: true, follow: true },
  };
}

export default async function StateHubPage({ params }: StatePageProps) {
  const { state } = await params;
  const hub = getStateHub(state);
  if (!hub) {
    notFound();
  }

  return (
    <ContentPage title={hub.h1} lead={<RichText parts={hub.lead} />}>
      <StateHubArticle hub={hub} />
    </ContentPage>
  );
}
