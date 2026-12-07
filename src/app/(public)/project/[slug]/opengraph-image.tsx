import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/modules/projects/repository";

export const alt = "Project Case Study Preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  const title = project?.title ?? "Cyber Security & Network Case Study";
  const badge = project?.category_badge ?? "Case Study";
  const meta = project
    ? `${project.project_date} · ${project.client_or_context}`
    : "Bergas Ahmad Ardiansyah";
  const tags = (project?.tech_stack ?? ["Cyber Security", "Network"]).slice(0, 5);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #060b14 0%, #0b162a 55%, #16102d 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid #00f2fe",
              background: "rgba(0, 242, 254, 0.12)",
              color: "#00f2fe",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {badge}
          </div>
          <div style={{ fontSize: 22, color: "#94a3b8", display: "flex" }}>
            Bergas Ahmad Ardiansyah
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.2,
              color: "#ffffff",
              display: "flex",
            }}
          >
            {title.length > 90 ? `${title.slice(0, 87)}...` : title}
          </div>
          <div style={{ fontSize: 24, color: "#a3b3bc", display: "flex" }}>
            {meta}
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "8px 18px",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                color: "#e2e8f0",
                fontSize: 20,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
