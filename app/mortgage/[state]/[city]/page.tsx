import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroPreload, StateHubArticle, StateHubJsonLd } from "@/components/StateHubArticle";
import { cityStaticParams, getCityHub } from "@/lib/cityHubs";
import { pageMetadata } from "@/lib/seo";

type CityPageProps = {
  params: Promise<{ state: string; city: string }>;
};

export function generateStaticParams() {
  return cityStaticParams();
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { state, city: citySlug } = await params;
  const city = getCityHub(state, citySlug);
  if (!city) {
    return {};
  }
  return {
    ...pageMetadata({
      title: city.title,
      description: city.description,
      path: city.canonicalPath,
      image: {
        url: `/images/cities/${city.slug}-og.jpg`,
        width: 1200,
        height: 630,
        alt: city.hero.alt,
      },
    }),
    robots: { index: true, follow: true },
  };
}

export default async function CityHubPage({ params }: CityPageProps) {
  const { state, city: citySlug } = await params;
  const city = getCityHub(state, citySlug);
  if (!city) {
    notFound();
  }

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Mortgage", href: "/mortgage" },
    { label: city.stateName, href: `/mortgage/${city.stateSlug}` },
    { label: city.name },
  ];

  return (
    <>
      <HeroPreload hero={city.hero} />
      <StateHubJsonLd
        hub={city}
        canonicalPath={city.canonicalPath}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Mortgage", href: "/mortgage" },
          { name: city.stateName, href: `/mortgage/${city.stateSlug}` },
          { name: city.name, href: city.canonicalPath },
        ]}
      />
      <StateHubArticle hub={city} eyebrow={city.eyebrow} crumbs={crumbs} />
    </>
  );
}
