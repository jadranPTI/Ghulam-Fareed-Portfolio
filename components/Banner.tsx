import Image, { type StaticImageData } from "next/image";
import type { Project } from "@/data/projects";
import blog from "@/public/art/blog-rest-api.webp";
import jobs from "@/public/art/job-portal-api.webp";
import courses from "@/public/art/learning-management-api.webp";
import notes from "@/public/art/notes-api.webp";
import tasks from "@/public/art/task-manager-api.webp";

const art: Record<string, StaticImageData> = {
  "blog-rest-api": blog,
  "job-portal-api": jobs,
  "learning-management-api": courses,
  "task-manager-api": tasks,
  "notes-api": notes,
};

/** Top of a card for a project with no interface of its own: a short line on the left, its illustration on the right. */
export default function Banner({ project: p }: { project: Project }) {
  return (
    <div className="banner">
      <Image src={art[p.slug]} alt={p.artAlt ?? ""} sizes="(max-width: 680px) 70vw, 280px" />
      <p className="banner-text">{p.tagline}</p>
    </div>
  );
}
