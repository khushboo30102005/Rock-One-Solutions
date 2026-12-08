import type { Metadata } from "next";
import Link from "next/link";
import HeroBackgroundScene from "@/components/HeroBackgroundScene";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TrackedContactLink from "@/components/TrackedContactLink";
import JsonLd from "@/components/JsonLd";
import {
  faqPageNode,
  faqsFromQa,
  graph,
  itemListNode,
  stripBrandSuffix,
  webPageNode,
} from "@/lib/schema/builders";
import { SCHEMA_IDS } from "@/lib/schema/site";
import {
  allServices,
  processSteps,
  serviceCategories,
  servicesFaqs,
  whyPoints
} from "./services-data";
import "../page-hero.css";
import "./services.css";

export const metadata: Metadata = {
  title: "CRM, AI & Software Development Services | Rock One Solutions",
  description:
    "Custom CRM and ERP systems, AI voice agents, workflow automation, remote tech teams, websites, apps and SEO from Rock One Solutions.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "CRM, AI & Software Development Services | Rock One Solutions",
    description:
      "Custom CRM and ERP systems, AI voice agents, workflow automation, remote tech teams, websites, apps and SEO from Rock One Solutions.",
    url: "/services/",
    type: "website",
  },
};

const coverage = ["Design", "Build", "Automate", "Grow"];

const remoteHighlights = [
  "Agreed timing shift",
  "First-priority task handling",
  "Remote expert without full-time salary"
];

const arrow = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const servicesSchema = graph(
  webPageNode({
    type: "CollectionPage",
    path: "/services/",
    name: metadata.title as string,
    description: metadata.description ?? undefined,
    mainEntityId: SCHEMA_IDS.itemList("/services/"),
  }),
  itemListNode(
    "/services/",
    allServices.map(({ service }) => ({
      name: stripBrandSuffix(service.title),
      path: `/services/${service.slug}/`,
    }))
  ),
  faqPageNode("/services/", faqsFromQa(servicesFaqs))
);

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <SiteHeader active="services" tone="dark" />

      <main className="services-main">
        <section className="svc-hero svc-hero-index" aria-labelledby="services-hero-title">
          <HeroBackgroundScene />

          <div className="svc-hero-meta">
            <nav className="svc-hero-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Services</span>
            </nav>
            <span className="svc-hero-meta-right">
              {allServices.length} services · {serviceCategories.length} practice areas
            </span>
          </div>

          <div className="svc-hero-grid">
            <div className="svc-hero-copy">
              <span className="svc-hero-eyebrow">
                <span className="svc-hero-dot" aria-hidden="true" />
                Our services
              </span>
              <h1 id="services-hero-title" className="is-long">
                Everything you need to build, connect, and grow.
              </h1>
              <p className="svc-hero-tagline">
                One partner for your website, your systems, and your growth.
              </p>
              <p className="svc-hero-summary">
                From a premium website to the software, automation, and marketing behind
                it, we cover the full journey so your digital presence and your operations
                finally work as one system.
              </p>
              <div className="svc-hero-actions">
                <Link href="/contact" className="svc-btn-primary">
                  Start a Project {arrow}
                </Link>
                <TrackedContactLink href="tel:+918197731627" className="svc-btn-ghost">
                  Book a discovery call
                </TrackedContactLink>
              </div>
              <ul className="svc-hero-assurances" aria-label="What we cover">
                {coverage.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <aside className="svc-hero-panel svc-hero-areas" aria-label="Practice areas">
              <div className="svc-hero-areas-head">
                <span>Practice areas</span>
                <small>Jump to a section</small>
              </div>
              <ul>
                {serviceCategories.map((category) => (
                  <li key={category.slug}>
                    <a
                      href={`#cat-${category.slug}`}
                      style={{ ["--accent" as string]: category.accent }}
                    >
                      <span className="svc-area-icon" aria-hidden="true">
                        {category.icon}
                      </span>
                      <span className="svc-area-copy">
                        <strong>{category.name}</strong>
                        <small>
                          {category.services.length} services
                        </small>
                      </span>
                      <span className="svc-area-arrow">{arrow}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <dl className="svc-hero-outcomes svc-hero-stats" aria-label="Service delivery highlights">
            <div>
              <dt>Projects delivered</dt>
              <dd>20+</dd>
            </div>
            <div>
              <dt>Focused services</dt>
              <dd>{allServices.length}</dd>
            </div>
            <div>
              <dt>Connected delivery layers</dt>
              <dd>{coverage.length}</dd>
            </div>
            <div>
              <dt>Partner for website, systems, and growth</dt>
              <dd>1</dd>
            </div>
          </dl>
        </section>

        {serviceCategories.map((category) => (
          <section
            className="services-category"
            key={category.slug}
            style={{ ["--accent" as string]: category.accent }}
            aria-labelledby={`cat-${category.slug}`}
          >
            <div className="services-cat-head">
              <span className="services-cat-icon">{category.icon}</span>
              <div>
                <span className="services-cat-count">{category.services.length} services</span>
                <h2 id={`cat-${category.slug}`}>{category.name}</h2>
                <p>{category.blurb}</p>
              </div>
            </div>
            <div className="services-cat-grid">
              {category.services.map((service, index) => (
                <Link
                  className="service-card"
                  key={service.slug}
                  href={`/services/${service.slug}`}
                >
                  <span className="service-card-index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{service.title}</h3>
                  <p>{service.tagline}</p>
                  <span className="service-card-more">
                    Explore
                    {arrow}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="services-remote-team" aria-labelledby="services-remote-team-title">
          <div className="services-remote-copy">
            <span className="section-kicker about-kicker">Remote team support</span>
            <h2 id="services-remote-team-title">
              Need regular technical work, but not a full-time employee?
            </h2>
            <p>
              Our Remote Team model gives you a dedicated remote resource for
              recurring website, software, SEO, CRM, and automation tasks. During
              your agreed support shift, your work stays first priority.
            </p>
            <Link href="/remote-tech-team" className="about-btn-primary">
              Explore Remote Team {arrow}
            </Link>
          </div>
          <div className="services-remote-panel" aria-label="Remote team support highlights">
            {remoteHighlights.map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="services-process" aria-labelledby="services-process-title">
          <div className="about-section-head">
            <span className="section-kicker about-kicker">How we work</span>
            <h2 id="services-process-title">A calm, transparent path from idea to impact.</h2>
          </div>
          <div className="services-process-grid">
            {processSteps.map((step) => (
              <article className="process-step" key={step.step}>
                <span className="process-step-num">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-why" aria-labelledby="services-why-title">
          <div className="about-section-head">
            <span className="section-kicker about-kicker">Why Rock One</span>
            <h2 id="services-why-title">A partner that owns the outcome, not just the task.</h2>
          </div>
          <div className="services-why-grid">
            {whyPoints.map((point) => (
              <article className="why-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-faq" aria-labelledby="services-faq-title">
          <div className="about-faq-head">
            <span className="section-kicker about-kicker">FAQ</span>
            <h2 id="services-faq-title">Questions teams ask before we start.</h2>
            <p>Not sure which services you need? A quick call is the fastest way to find out.</p>
          </div>
          <div className="about-faq-list">
            {servicesFaqs.map((faq, index) => (
              <details className="about-faq-item" key={faq.q} open={index === 0}>
                <summary>
                  <span>{faq.q}</span>
                  <span className="about-faq-mark" aria-hidden="true" />
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="about-cta" aria-labelledby="services-cta-title">
          <div className="about-cta-inner">
            <h2 id="services-cta-title">Tell us what you want to build.</h2>
            <p>
              Share where you want to go and we will map the right mix of website,
              software, automation, and growth to get you there.
            </p>
            <div className="about-cta-actions">
              <Link href="/contact" className="about-btn-primary">
                Start a Project {arrow}
              </Link>
              <TrackedContactLink href="tel:+918197731627" className="about-btn-ghost about-btn-ghost-dark">
                +91 8197731627
              </TrackedContactLink>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
