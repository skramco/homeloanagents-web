import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { linkTargetProps } from "@/lib/constants";

type HeroImage = { src: string; alt: string };

type ContentPageProps = {
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  cta?: { href: string; label: string };
  heroImage?: HeroImage;
};

export function ContentPage({ title, lead, children, cta, heroImage }: ContentPageProps) {
  return (
    <article className="content-page">
      <div className="content-page-inner">
        {heroImage ? (
          <header className="page-hero-photo">
            <div className="page-hero-photo-copy">
              <h1>{title}</h1>
              {lead ? <p className="content-page-lead">{lead}</p> : null}
            </div>
            <div className="page-hero-photo-media">
              <Image src={heroImage.src} alt={heroImage.alt} width={1200} height={900} priority sizes="(max-width: 980px) 100vw, 50vw" />
            </div>
          </header>
        ) : (
          <header className="content-page-header">
            <h1>{title}</h1>
            {lead ? <p className="content-page-lead">{lead}</p> : null}
          </header>
        )}
        <div className="content-page-body">{children}</div>
        {cta ? (
          <div className="content-page-cta">
            <Link href={cta.href} {...linkTargetProps(cta.href)} className="btn btn-marketing">
              {cta.label}
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}