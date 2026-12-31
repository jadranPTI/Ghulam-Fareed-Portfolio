import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { site } from "@/data/site";

export default function DetailBreadcrumbs({
  section,
  title,
  path,
}: {
  section: "projects" | "services";
  title: string;
  path: string;
}) {
  const sectionLabel = section === "projects" ? "Projects" : "Services";

  return (
    <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link className="back" href="/">Home</Link></li>
        <li><Link className="back" href={`/#${section}`}>{sectionLabel}</Link></li>
        <li aria-current="page">{title}</li>
      </ol>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: sectionLabel, item: `${site.url}/#${section}` },
          { "@type": "ListItem", position: 3, name: title, item: `${site.url}${path}` },
        ],
      }} />
    </nav>
  );
}
