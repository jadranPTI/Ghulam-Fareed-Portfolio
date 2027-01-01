import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DetailBreadcrumbs from "@/components/DetailBreadcrumbs";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import Mockup from "@/components/Mockup";
import { projects } from "@/data/projects";
import { services, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const url = `/projects/${slug}`;
  return {
    title: p.searchTitle,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: site.name, title: p.searchTitle, description: p.summary, url, locale: "en_US" },
    twitter: { card: "summary_large_image", title: p.searchTitle, description: p.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const path = `/projects/${slug}`;
  const relatedServices = services.filter((service) => service.projects.includes(slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: p.searchTitle,
    description: p.summary,
    url: `${site.url}${path}`,
    isPartOf: { "@id": `${site.url}/#website` },
    mainEntity: {
      "@type": "CreativeWork",
      name: p.title,
      description: p.description,
      genre: "Software portfolio project",
      author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
      about: p.stack.map((name) => ({ "@type": "Thing", name })),
      hasPart: p.links.length > 0 ? p.links.map(({ label, href }) => ({
        "@type": "SoftwareSourceCode",
        name: `${p.title} (${label.toLowerCase()})`,
        codeRepository: href,
      })) : undefined,
    },
  };

  return (
    <article className="wrap detail">
      <JsonLd data={jsonLd} />
      <DetailBreadcrumbs section="projects" title={p.title} path={path} />
      <h1 className="grad">{p.title}</h1>
      <p className="lead">{p.description}</p>
      {p.links.length > 0 && (
        <div className="source">
          {p.links.map((l) => (
            <a className="btn btn-edge" key={l.href} href={l.href}>{l.label}<span className="sr"> code on GitHub</span> <Icon name="github" /></a>
          ))}
        </div>
      )}
      <Mockup slug={p.slug} alt={p.mockAlt} />
      <h2>How it flows</h2>
      <ol className="flow">{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>
      <div className="detail-grid">
        <div>
          <h2>What it does</h2>
          <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <dl className="facts">
          <div><dt>Type</dt><dd>{p.kind}</dd></div>
          {p.year && <div><dt>Year</dt><dd>{p.year}</dd></div>}
          <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
        </dl>
      </div>
      <section>
        <h2>How I built it</h2>
        <p className="detail-copy">{p.implementation}</p>
      </section>
      {relatedServices.length > 0 && (
        <section>
          <h2>Related services</h2>
          <ul className="points detail-links">
            {relatedServices.map((service) => (
              <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>
            ))}
          </ul>
        </section>
      )}
      <p className="next">Next project: <Link href={`/projects/${next.slug}`}>{next.title}</Link></p>
    </article>
  );
}
