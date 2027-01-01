import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DetailBreadcrumbs from "@/components/DetailBreadcrumbs";
import JsonLd from "@/components/JsonLd";
import { projects } from "@/data/projects";
import { services, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  const { title, text } = service;
  const url = `/services/${slug}`;
  const image = { url: "/opengraph-image", alt: `${site.name}, ${site.role} in ${site.city}` };

  return {
    title,
    description: text,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: site.name, title, description: text, url, locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description: text, images: [image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const path = `/services/${slug}`;
  const relatedProjects = projects.filter((project) => service.projects.includes(project.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: service.title,
    url: `${site.url}${path}`,
    description: service.text,
    isPartOf: { "@id": `${site.url}/#website` },
    mainEntity: {
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: service.text,
      provider: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
    },
  };

  return (
    <article className="wrap detail">
      <JsonLd data={jsonLd} />
      <DetailBreadcrumbs section="services" title={service.title} path={path} />
      <h1 className="grad">{service.title}</h1>
      <p className="lead">{service.text}</p>
      <div className="detail-grid">
        <section>
          <h2>What the service covers</h2>
          <ul className="points">
            {service.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section>
          <h2>How I work</h2>
          <p>{service.approach}</p>
          <dl className="facts">
            <div><dt>Tools</dt><dd>{service.stack}</dd></div>
          </dl>
        </section>
      </div>
      <section>
        <h2>Use cases</h2>
        <ul className="points detail-copy">
          {service.useCases.map(({ title, description }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>
      {relatedProjects.length > 0 && (
        <section>
          <h2>Related projects</h2>
          <ul className="points detail-links">
            {relatedProjects.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                <p>{project.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="next"><Link className="btn btn-edge" href="/#contact">Discuss your project</Link></p>
    </article>
  );
}
