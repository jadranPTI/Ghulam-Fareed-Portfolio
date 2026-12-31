import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const alt = `Portfolio project by ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return new ImageResponse(
    (
      <div style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "64px 84px",
        color: "#f8eef9",
        backgroundColor: "#14051d",
        backgroundImage: "linear-gradient(135deg, #160722, #32134b)",
      }}>
        <div style={{ display: "flex", color: "#f0a4d9", fontSize: 30 }}>{site.name} · {project.kind}</div>
        <div style={{ display: "flex", fontSize: 66, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>{project.title}</div>
        <div style={{ display: "flex", fontSize: 33, lineHeight: 1.32, marginTop: 24, color: "#eee2f2" }}>{project.summary}</div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 38, color: "#e4a5df" }}>{project.stack.slice(0, 4).join(" · ")}</div>
      </div>
    ),
    size,
  );
}
