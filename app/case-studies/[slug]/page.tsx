import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollAnimator from "@/components/ScrollAnimator";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import JsonLd from "@/components/JsonLd";
import { articleNode, breadcrumbNode, graph, webPageNode } from "@/lib/schema/builders";
import { SCHEMA_IDS } from "@/lib/schema/site";
import { getWebsiteCaseStudy, websiteCaseStudies } from "../website-case-studies";
import "../../work/auto-parts-crm/case-study.css";
import "../../work/work.css";

/* Website case studies. /case-studies/auto-parts-crm/ is its own static
   folder and takes precedence over this dynamic route. */

export const dynamicParams = false;

export function generateStaticParams() {
  return websiteCaseStudies.map((study) => ({ slug: study.slug }));
}

const pathFor = (slug: string) => `/case-studies/${slug}/`;

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getWebsiteCaseStudy(slug);
  if (!study) return {};
  const path = pathFor(study.slug);
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: study.metaTitle,
      description: study.metaDescription,
      url: `https://rockonesolutions.com${path}`,
      images: study.hero.mode === "screenshot" ? [{ url: study.hero.src, alt: study.hero.alt }] : undefined
    }
  };
}

const arrow = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default async function WebsiteCaseStudyPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getWebsiteCaseStudy(slug);
  if (!study) notFound();

  const path = pathFor(study.slug);
  const [lede, ...overview] = study.overview;

  const jsonLd = graph(
    webPageNode({
      path,
      name: study.metaTitle,
      description: study.metaDescription,
      mainEntityId: SCHEMA_IDS.article(path),
      hasBreadcrumb: true
    }),
    articleNode({
      type: "Article",
      path,
      headline: `${study.headline} Case Study`,
      description: study.metaDescription
    }),
    breadcrumbNode(path, [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies/" },
      { name: study.headline, path }
    ])
  );

  return (
    <>
      <ScrollAnimator />
      <SiteHeader active="case-studies" />
      <JsonLd data={jsonLd} />

      <main className="cs-main">
        {/* ---------------------------------------- title + details ------- */}
        <section className="cs-title-block">
          <nav className="cs-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/case-studies">Case Studies</Link>
          </nav>

          <h1>{study.headline}</h1>

          <dl className="cs-meta">
            {study.details.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="cs-hero-media" aria-label={`${study.client} website`}>
          <div className="cs-stage" data-reveal="up">
            <figure className={`cs-frame${study.hero.mode === "brand" ? " cs-frame-brand" : ""}`}>
              <div className="cs-frame-chrome" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className={study.hero.mode === "screenshot" ? "is-url" : undefined}>{study.hero.chromeLabel}</span>
              </div>
              <Image
                className="cs-frame-image"
                src={study.hero.src}
                alt={study.hero.alt}
                width={study.hero.width}
                height={study.hero.height}
                sizes="(max-width: 760px) 100vw, 92vw"
                priority
              />
            </figure>
          </div>
          <p className="cs-stage-caption">{study.hero.caption}</p>
        </section>

        {/* ---------------------------------------- project details ------- */}
        <section className="cs-intro" aria-labelledby="cs-intro-title">
          <h2 id="cs-intro-title" className="cs-eyebrow">
            Project details
          </h2>
          <div className="cs-intro-body">
            <p className="cs-lede">{lede}</p>
            {overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* ---------------------------------------- challenges ------------ */}
        <section className="cs-section" aria-labelledby="cs-challenges-title">
          <div className="cs-section-head">
            <h2 id="cs-challenges-title">Challenges</h2>
            <p data-reveal="up">What stood between a visitor and an enquiry.</p>
          </div>

          <ul className="cs-compare is-single">
            {study.challenges.map((item, index) => (
              <li key={item.title} data-reveal="up">
                <span className="cs-compare-num">{String(index + 1).padStart(2, "0")}</span>
                <div className="cs-compare-old">
                  <span className="cs-tag">Challenge</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------------------------------------- solutions ------------- */}
        <section className="cs-section" aria-labelledby="cs-solutions-title">
          <div className="cs-section-head">
            <h2 id="cs-solutions-title">Solutions</h2>
            <p data-reveal="up">What we designed and built in response.</p>
          </div>

          <ol className="cs-principles">
            {study.solutions.map((item) => (
              <li key={item.title} data-reveal="up">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>

          <ol className="cs-flow" data-reveal="up" aria-label={study.journeyLabel}>
            {study.journey.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        {/* ---------------------------------------- results --------------- */}
        <section className="cs-section" aria-labelledby="cs-results-title">
          <div className="cs-section-head">
            <h2 id="cs-results-title">Results</h2>
            <p data-reveal="up">What the client got.</p>
          </div>

          {study.stats ? (
            <ul className="cs-stats">
              {study.stats.map((stat) => (
                <li key={stat.label} data-reveal="up">
                  <strong>{stat.value}</strong>
                  <b>{stat.label}</b>
                  <span>{stat.note}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <ul className="cs-outcome-list">
            {study.results.map((result) => (
              <li key={result} data-reveal="up">
                {result}
              </li>
            ))}
          </ul>

          {study.quote ? (
            <blockquote className="cs-quote" data-reveal="up">
              <p>{study.quote.text}</p>
              <cite>{study.quote.cite}</cite>
            </blockquote>
          ) : null}
        </section>

        {/* ---------------------------------------- close ----------------- */}
        <section className="cs-next">
          <h2>{study.cta.title}</h2>
          <p>{study.cta.body}</p>
          <div className="cs-next-actions">
            <Link href="/contact" className="about-btn-primary">
              Start a project {arrow}
            </Link>
            {study.liveUrl ? (
              <a href={study.liveUrl} className="about-btn-ghost" target="_blank" rel="noopener noreferrer">
                Visit the live website
              </a>
            ) : (
              <Link href="/services/custom-website-development" className="about-btn-ghost">
                Website development services
              </Link>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
