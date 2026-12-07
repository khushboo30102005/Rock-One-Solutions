import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollAnimator from "@/components/ScrollAnimator";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { workProjects as localWorkProjects } from "@/app/work/work-data";
import { getAllWorkProjects } from "@/lib/sanity.content";
import { websiteCaseStudies } from "./website-case-studies";
import JsonLd from "@/components/JsonLd";
import { graph, itemListNode, webPageNode } from "@/lib/schema/builders";
import { SCHEMA_IDS } from "@/lib/schema/site";
import "../work/work.css";

export const metadata: Metadata = {
  title: "Case Studies | Rock One Solutions",
  description:
    "Read how Rock One Solutions turns operational problems into focused digital products, workflows, and measurable improvements.",
  alternates: { canonical: "/case-studies/" },
  openGraph: {
    title: "Case Studies | Rock One Solutions",
    description: "The decisions, systems, and outcomes behind selected Rock One projects.",
    url: "https://rockonesolutions.com/case-studies/"
  }
};

type CaseStudyCard = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  brand: boolean;
  caseStudyHref: string;
  secondary?: { href: string; label: string; external: boolean };
  facts: { problem: string; intervention: string; result: string };
};

/* Index-card facts for the CRM case study (its page is a hand-built layout). */
const crmFacts = {
  problem: "Critical sales and fulfilment work was split across disconnected tools.",
  intervention: "One role-based product connecting the full order lifecycle.",
  result: "A visible record from lead capture through delivery and follow-up."
};

export default async function CaseStudiesPage() {
  // Only projects that actually have a case study page are listed here.
  const productCards: CaseStudyCard[] = (await getAllWorkProjects())
    .filter((project) => project.caseStudyHref)
    .map((project) => ({
      slug: project.slug,
      client: project.client,
      title: project.title,
      summary: project.summary,
      image: project.image,
      imageAlt: project.imageAlt,
      brand: false,
      caseStudyHref: project.caseStudyHref,
      secondary: { href: project.projectHref, label: "View product", external: false },
      facts: crmFacts
    }));

  const websiteCards: CaseStudyCard[] = websiteCaseStudies.map((study) => ({
    slug: study.slug,
    client: study.client,
    title: study.title,
    summary: study.summary,
    image: study.hero.src,
    imageAlt: study.hero.alt,
    brand: study.hero.mode === "brand",
    caseStudyHref: `/case-studies/${study.slug}`,
    secondary: study.liveUrl
      ? { href: study.liveUrl, label: "Visit website", external: true }
      : undefined,
    facts: study.cardFacts
  }));

  const workProjects = [...productCards, ...websiteCards];
  const caseStudiesSchema = graph(
    webPageNode({
      type: "CollectionPage",
      path: "/case-studies/",
      name: metadata.title as string,
      description: metadata.description ?? undefined,
      mainEntityId: SCHEMA_IDS.itemList("/case-studies/"),
    }),
    itemListNode(
      "/case-studies/",
      workProjects.map((project) => ({ name: project.title, path: project.caseStudyHref }))
    )
  );

  return (
    <>
      <JsonLd data={caseStudiesSchema} />
      <ScrollAnimator />
      <SiteHeader active="case-studies" />
      <main className="work-main">
        <section className="work-index-hero is-case-study">
          <p className="work-kicker">Case studies</p>
          <h1>The business problem, the product decisions, and what changed.</h1>
          <p className="work-index-intro">
            A closer look at how we map real operations, remove weak handoffs, and build
            software teams can rely on every day.
          </p>
        </section>

        <section className="case-index" aria-label="Case studies">
          {workProjects.map((project, index) => (
            <article className="case-index-item" key={project.slug} data-reveal="up">
              <div className="case-index-copy">
                <span className="work-project-number">{String(index + 1).padStart(2, "0")}</span>
                <p className="work-client">{project.client}</p>
                <h2>{project.title}</h2>
                <p className="case-index-lede">{project.summary}</p>
                <dl className="case-index-facts">
                  <div><dt>Problem</dt><dd>{project.facts.problem}</dd></div>
                  <div><dt>Intervention</dt><dd>{project.facts.intervention}</dd></div>
                  <div><dt>Result</dt><dd>{project.facts.result}</dd></div>
                </dl>
                <div className="work-project-actions">
                  <Link className="work-button work-button-primary" href={project.caseStudyHref}>
                    Read case study <span aria-hidden="true">↗</span>
                  </Link>
                  {project.secondary?.external ? (
                    <a className="work-text-link" href={project.secondary.href} target="_blank" rel="noopener noreferrer">
                      {project.secondary.label} <span aria-hidden="true">↗</span>
                    </a>
                  ) : project.secondary ? (
                    <Link className="work-text-link" href={project.secondary.href}>
                      {project.secondary.label} <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}
                </div>
              </div>
              <Link
                className={`case-index-media${project.brand ? " is-brand" : ""}`}
                href={project.caseStudyHref}
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1904}
                  height={940}
                  sizes="(max-width: 1100px) 100vw, 58vw"
                  priority={index === 0}
                />
              </Link>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
