import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...services.map(({ slug }) => ({ url: `${site.url}/services/${slug}` })),
    ...projects.map(({ slug }) => ({ url: `${site.url}/projects/${slug}` })),
  ];
}
