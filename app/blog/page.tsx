import type { Metadata } from "next";
import Link from "next/link";
import HeroBackgroundScene from "@/components/HeroBackgroundScene";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { formatPostDate } from "./blog-data";
import { getAllBlogPosts } from "@/lib/sanity.content";
import JsonLd from "@/components/JsonLd";
import { graph, itemListNode, webPageNode } from "@/lib/schema/builders";
import { SCHEMA_IDS } from "@/lib/schema/site";
import "../page-hero.css";
import "./blog.css";

export const metadata: Metadata = {
  title: "Business & Technology Insights Blog | Rock One Solutions",
  description:
    "Practical notes on websites, custom software, CRM hand-offs, AI automation, and performance marketing — written for operators, not for search engines.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    title: "Business & Technology Insights Blog | Rock One Solutions",
    description:
      "Practical notes on websites, custom software, CRM hand-offs, AI automation, and performance marketing.",
    url: "/blog/",
    type: "website",
  },
};

const arrow = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default async function BlogIndexPage() {
  const blogPosts = await getAllBlogPosts();
  const [featured, ...rest] = blogPosts;
  const topics = Array.from(new Set(blogPosts.map((post) => post.category)));
  const blogSchema = graph(
    webPageNode({
      type: "CollectionPage",
      path: "/blog/",
      name: metadata.title as string,
      description: metadata.description ?? undefined,
      mainEntityId: SCHEMA_IDS.itemList("/blog/"),
    }),
    itemListNode(
      "/blog/",
      blogPosts.map((post) => ({ name: post.title, path: `/blog/${post.slug}/` }))
    )
  );

  return (
    <>
      <JsonLd data={blogSchema} />
      <SiteHeader active="blog" tone="dark" />

      <main className="blog-main">
        <section className="svc-hero svc-hero-index svc-hero-page" aria-labelledby="blog-hero-title">
          <HeroBackgroundScene />

          <div className="svc-hero-meta">
            <nav className="svc-hero-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Blog</span>
            </nav>
            <span className="svc-hero-meta-right">
              {blogPosts.length} notes · Bengaluru, India
            </span>
          </div>

          <div className="svc-hero-grid">
            <div className="svc-hero-copy">
              <span className="svc-hero-eyebrow">
                <span className="svc-hero-dot" aria-hidden="true" />
                Growth notes
              </span>
              <h1 id="blog-hero-title" className="is-long">
                Sharper thinking for websites, automation, and revenue.
              </h1>
              <p className="svc-hero-tagline">
                Practical notes written for operators, not for search engines.
              </p>
              <p className="svc-hero-summary">
                Short, practical pieces on the things that actually move the number —
                written from projects we have shipped, not from a keyword list.
              </p>
              <div className="svc-hero-actions">
                <Link href={`/blog/${featured.slug}`} className="svc-btn-primary">
                  Read the latest note {arrow}
                </Link>
                <Link href="/contact" className="svc-btn-ghost">
                  Start a Project
                </Link>
              </div>
              <ul className="svc-hero-assurances" aria-label="Topics">
                {topics.slice(0, 4).map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>

            <aside className="svc-hero-panel svc-hero-areas" aria-label="Recent notes">
              <div className="svc-hero-areas-head">
                <span>Recent notes</span>
                <small>{formatPostDate(featured.date)}</small>
              </div>
              <ul>
                {blogPosts.slice(0, 3).map((post, index) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`}>
                      <span className="svc-area-icon svc-area-num" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="svc-area-copy">
                        <strong>{post.title}</strong>
                        <small>
                          {post.category} · {post.readTime}
                        </small>
                      </span>
                      <span className="svc-area-arrow">{arrow}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="blog-featured" aria-labelledby="blog-featured-title">
          <span className="section-kicker about-kicker">Latest</span>
          <Link className="blog-featured-card" href={`/blog/${featured.slug}`}>
            <div className="blog-featured-meta">
              <span className="blog-tag">{featured.category}</span>
              <span>{formatPostDate(featured.date)}</span>
              <span>{featured.readTime}</span>
            </div>
            <h2 id="blog-featured-title">{featured.title}</h2>
            <p>{featured.excerpt}</p>
            <span className="blog-more">Read the note {arrow}</span>
          </Link>
        </section>

        <section className="blog-list" aria-labelledby="blog-list-title">
          <div className="about-section-head">
            <span className="section-kicker about-kicker">All notes</span>
            <h2 id="blog-list-title">Everything we have written so far.</h2>
          </div>
          <div className="blog-grid">
            {rest.map((post) => (
              <Link className="blog-card" href={`/blog/${post.slug}`} key={post.slug}>
                <div className="blog-card-top">
                  <span className="blog-tag">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-card-foot">
                  <span>{formatPostDate(post.date)}</span>
                  <span className="blog-more">Read {arrow}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="about-cta" aria-labelledby="blog-cta-title">
          <div className="about-cta-inner">
            <h2 id="blog-cta-title">Want this applied to your business?</h2>
            <p>
              We design and build the websites, systems, and automation these notes
              describe — then measure them against revenue.
            </p>
            <div className="about-cta-actions">
              <Link href="/contact" className="about-btn-primary">
                Start a project {arrow}
              </Link>
              <Link href="/services" className="about-btn-ghost about-btn-ghost-dark">
                Explore services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
