import {
  Activity,
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Eye,
  FileDown,
  FolderKanban,
  Mail,
  PieChart,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { getAnalyticsSummary } from "@/modules/analytics/repository";
import { getRecentAuditLogs } from "@/modules/audit/repository";
import { getCertificatesCount } from "@/modules/certificates/repository";
import { getUnreadMessagesCount } from "@/modules/messages/repository";
import { getProjectsCount } from "@/modules/projects/repository";
import { getResumeCounts } from "@/modules/resume/repository";

export const dynamic = "force-dynamic";

function getActionTone(action: string): "create" | "update" | "delete" | "other" {
  const normalized = action.toLowerCase();
  if (normalized.includes("create") || normalized.includes("add")) return "create";
  if (normalized.includes("delete") || normalized.includes("remove")) return "delete";
  if (normalized.includes("update") || normalized.includes("save") || normalized.includes("edit")) {
    return "update";
  }
  return "other";
}

export default async function AdminDashboardPage() {
  const [
    projectsCount,
    resumeCounts,
    certsCount,
    unreadMessages,
    analytics,
    auditLogs,
  ] = await Promise.all([
    getProjectsCount(),
    getResumeCounts(),
    getCertificatesCount(),
    getUnreadMessagesCount(),
    getAnalyticsSummary(),
    getRecentAuditLogs(8),
  ]);

  const expEduCount = resumeCounts.experiences + resumeCounts.educations;
  const skillsToolsCount = resumeCounts.skills + resumeCounts.tools;

  const stats = [
    {
      label: "Pesan Belum Dibaca",
      count: unreadMessages,
      href: "/admin/messages",
      icon: Mail,
      tone: unreadMessages > 0 ? "amber" : "",
      hint: unreadMessages > 0 ? "Perlu ditinjau" : "Semua terbaca",
    },
    {
      label: "Total Project Views",
      count: analytics.totalProjectViews,
      href: "/admin/projects",
      icon: Eye,
      tone: "",
      hint: "Trafik studi kasus",
    },
    {
      label: "Total CV Downloads",
      count: analytics.totalCvDownloads,
      href: "/admin/profile",
      icon: FileDown,
      tone: "emerald",
      hint: "Unduhan PDF publik",
    },
    {
      label: "Published Projects",
      count: projectsCount,
      href: "/admin/projects",
      icon: FolderKanban,
      tone: "purple",
      hint: "Portfolio aktif",
    },
    {
      label: "Experiences & Edu",
      count: expEduCount,
      href: "/admin/resume",
      icon: Briefcase,
      tone: "",
      hint: `${resumeCounts.experiences} kerja · ${resumeCounts.educations} edu`,
    },
    {
      label: "Certificates",
      count: certsCount,
      href: "/admin/certificates",
      icon: Award,
      tone: "emerald",
      hint: "Course & workshop",
    },
  ];

  // Donut chart data
  const distribution = [
    { label: "Projects", value: projectsCount, color: "#00f2fe" },
    { label: "Certificates", value: certsCount, color: "#34d399" },
    { label: "Exp & Edu", value: expEduCount, color: "#b122e5" },
    { label: "Skills & Tools", value: skillsToolsCount, color: "#4facfe" },
  ];
  const totalEntities = distribution.reduce((acc, d) => acc + d.value, 0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  const maxViews = Math.max(
    1,
    ...analytics.topProjects.map((item) => item.views)
  );

  return (
    <div className="d-flex flex-column gap-4">
      {/* Row 1: Analytics & Distribution Charts (Video-inspired top section) */}
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="admin-card h-100 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
              <div className="d-flex align-items-center gap-2">
                <span className="admin-kpi-icon" style={{ width: 34, height: 34 }}>
                  <BarChart3 size={17} />
                </span>
                <div>
                  <h2
                    className="text-white fw-semibold mb-0"
                    style={{ fontSize: "0.98rem" }}
                  >
                    Top Project Views
                  </h2>
                  <div style={{ fontSize: "0.74rem", color: "#8ea1b5" }}>
                    Performa halaman detail studi kasus
                  </div>
                </div>
              </div>
              <span className="admin-nav-badge">
                {analytics.totalProjectViews} total views
              </span>
            </div>

            {analytics.topProjects.length === 0 ? (
              <div
                className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center py-4"
                style={{ color: "#8ea1b5" }}
              >
                <Activity size={28} className="mb-2 opacity-50" />
                <div className="small">
                  Belum ada data views. Pastikan migrasi SQL 003 sudah dijalankan.
                </div>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3 mt-1">
                {analytics.topProjects.map((item) => {
                  const pct = Math.max(8, Math.round((item.views / maxViews) * 100));
                  return (
                    <div key={item.slug} className="admin-bar-row">
                      <div className="d-flex justify-content-between align-items-center gap-2">
                        <Link
                          href={`/project/${item.slug}`}
                          target="_blank"
                          className="text-light text-decoration-none small fw-medium text-truncate"
                        >
                          /{item.slug}
                        </Link>
                        <span
                          className="small fw-semibold text-nowrap"
                          style={{ color: "#00f2fe" }}
                        >
                          {item.views} views
                        </span>
                      </div>
                      <div className="admin-bar-track">
                        <div
                          className="admin-bar-fill"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="admin-card h-100 d-flex flex-column">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span
                className="admin-kpi-icon purple"
                style={{ width: 34, height: 34 }}
              >
                <PieChart size={17} />
              </span>
              <div>
                <h2
                  className="text-white fw-semibold mb-0"
                  style={{ fontSize: "0.98rem" }}
                >
                  Distribusi Konten
                </h2>
                <div style={{ fontSize: "0.74rem", color: "#8ea1b5" }}>
                  Komposisi entitas aktif di database
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap flex-sm-nowrap my-auto">
              <div
                className="position-relative d-flex align-items-center justify-content-center mx-auto"
                style={{ width: 148, height: 148, flexShrink: 0 }}
              >
                <svg
                  width="148"
                  height="148"
                  viewBox="0 0 148 148"
                  style={{ transform: "rotate(-90deg)" }}
                >
                  <circle
                    cx="74"
                    cy="74"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="14"
                  />
                  {totalEntities > 0 &&
                    distribution.map((seg) => {
                      const segLength = (seg.value / totalEntities) * circumference;
                      const dashArray = `${Math.max(0, segLength - 3)} ${circumference}`;
                      const dashOffset = -cumulativeOffset;
                      cumulativeOffset += segLength;
                      return (
                        <circle
                          key={seg.label}
                          cx="74"
                          cy="74"
                          r={radius}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth="14"
                          strokeLinecap="round"
                          strokeDasharray={dashArray}
                          strokeDashoffset={dashOffset}
                        />
                      );
                    })}
                </svg>
                <div className="position-absolute text-center">
                  <div className="fw-bold text-white" style={{ fontSize: "1.45rem", lineHeight: 1 }}>
                    {totalEntities}
                  </div>
                  <div style={{ fontSize: "0.68rem", color: "#8ea1b5" }}>
                    Total Item
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-2 flex-grow-1">
                {distribution.map((seg) => (
                  <div
                    key={seg.label}
                    className="d-flex align-items-center justify-content-between small"
                  >
                    <span className="d-inline-flex align-items-center gap-2 text-light">
                      <span
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: "50%",
                          background: seg.color,
                          boxShadow: `0 0 8px ${seg.color}`,
                          display: "inline-block",
                        }}
                      />
                      {seg.label}
                    </span>
                    <strong className="text-white">{seg.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: 6 Liquid Glass KPI Stat Cards */}
      <div className="row g-3 g-md-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="col-sm-6 col-xl-4" key={stat.label}>
              <Link href={stat.href} className="text-decoration-none d-block h-100">
                <div className="admin-card admin-kpi-card h-100 d-flex flex-column justify-content-between gap-3">
                  <div className="d-flex align-items-start justify-content-between gap-2">
                    <span className={`admin-kpi-icon ${stat.tone}`}>
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <ArrowUpRight size={18} className="admin-kpi-arrow" />
                  </div>

                  <div>
                    <div
                      className="mb-1"
                      style={{ fontSize: "0.8rem", color: "#8ea1b5" }}
                    >
                      {stat.label}
                    </div>
                    <div className="d-flex align-items-baseline justify-content-between gap-2">
                      <div className="admin-kpi-value">{stat.count}</div>
                      <span style={{ fontSize: "0.73rem", color: "#6ee7b7" }}>
                        {stat.hint}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Row 3: Recent Admin Audit Logs (Video-inspired Announcements list) */}
      <div className="admin-card">
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <span className="admin-kpi-icon emerald" style={{ width: 34, height: 34 }}>
              <ShieldCheck size={17} />
            </span>
            <div>
              <h2
                className="text-white fw-semibold mb-0"
                style={{ fontSize: "0.98rem" }}
              >
                Recent Admin Audit Logs
              </h2>
              <div style={{ fontSize: "0.74rem", color: "#8ea1b5" }}>
                Riwayat perubahan terakhir untuk keamanan CMS
              </div>
            </div>
          </div>
          <span style={{ fontSize: "0.75rem", color: "#8ea1b5" }}>
            Menampilkan {auditLogs.length} aktivitas terbaru
          </span>
        </div>

        {auditLogs.length === 0 ? (
          <div
            className="text-center py-4 small"
            style={{ color: "#8ea1b5" }}
          >
            Belum ada log aktivitas admin.
          </div>
        ) : (
          <div className="d-flex flex-column gap-2">
            {auditLogs.map((log) => {
              const tone = getActionTone(log.action);
              return (
                <div key={log.id} className="admin-list-item flex-wrap">
                  <div className="d-flex align-items-start gap-3" style={{ minWidth: 0 }}>
                    <span className={`admin-action-pill ${tone} mt-1`}>
                      {log.action}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="text-white small fw-medium">
                        {log.summary}
                      </div>
                      <div style={{ fontSize: "0.73rem", color: "#8ea1b5" }}>
                        {log.actor_email} · <span className="text-info">{log.entity}</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className="text-nowrap"
                    style={{ fontSize: "0.74rem", color: "#8ea1b5" }}
                  >
                    {new Date(log.created_at).toLocaleString("id-ID")}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
