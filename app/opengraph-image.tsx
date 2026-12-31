import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.role} in ${site.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const photo = await readFile(join(process.cwd(), "public/ghulam-fareed-hero.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: "#0b0012", backgroundImage: "radial-gradient(circle at 78% 60%, #7a1fb8 0%, #3a0d52 32%, #0b0012 64%)", color: "#f2f6f3", padding: "0 70px", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 36, marginTop: 30, color: "#e8699b" }}>{site.role}</div>
          <div style={{ fontSize: 28, marginTop: 14, color: "#c9bdd4" }}>RAG chatbots, LLM apps and Python backends</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} width={430} height={430} alt="" style={{ borderRadius: 215, backgroundColor: "#6a2a9a", boxShadow: "0 0 70px #a020f0" }} />
      </div>
    ),
    size,
  );
}
