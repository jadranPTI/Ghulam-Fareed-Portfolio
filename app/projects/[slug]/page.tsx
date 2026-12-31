import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Mockup from "@/components/Mockup";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const url = `/projects/${slug}`;
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", siteName: site.name, title: p.title, description: p.summary, url, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: p.title, description: p.summary, images: ["/opengraph-image"] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.title,
    description: p.description,
    codeRepository: p.links[0]?.href,
    url: `${site.url}/projects/${slug}`,
    keywords: p.stack.join(", "),
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <article className="wrap detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link className="back" href="/#projects">All projects</Link>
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
      <p className="next">Next project: <Link href={`/projects/${next.slug}`}>{next.title}</Link></p>
    </article>
  );
}
