import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroPreload, StateHubArticle, StateHubJsonLd } from "@/components/StateHubArticle";
import { getLiveCityHubsForState } from "@/lib/cityHubs";
import { getLiveStateHubs, getStateHub } from "@/lib/stateHubs";
import { pageMetadata } from "@/lib/seo";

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
    ...pageMetadata({
      title: hub.title,
      description: hub.description,
      path: hub.canonicalPath,
      image: hub.hero
        ? { url: `/images/states/${hub.slug}-og.jpg`, width: 1200, height: 630, alt: hub.hero.alt }
        : undefined,
    }),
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
    <>
      {hub.hero ? <HeroPreload hero={hub.hero} /> : null}
      <StateHubJsonLd hub={hub} />
      <StateHubArticle hub={hub} cities={getLiveCityHubsForState(hub.slug)} />
    </>
  );
}
