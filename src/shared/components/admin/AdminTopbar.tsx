"use client";

import { ExternalLink, Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const routeTitles: Record<string, { title: string; subtitle: string }> = {
  "/admin": {
    title: "Dashboard Overview",
    subtitle: "Pantau performa portfolio, inbox pesan, dan audit keamanan.",
  },
  "/admin/projects": {
    title: "Projects Manager",
    subtitle: "Kelola studi kasus, galeri media, dan status featured.",
  },
  "/admin/resume": {
    title: "Resume & Tools",
    subtitle: "Atur pengalaman, pendidikan, skill, tools, dan expertise.",
  },
  "/admin/certificates": {
    title: "Certificates & Awards",
    subtitle: "Kelola daftar sertifikat course, workshop, dan volunteer.",
  },
  "/admin/profile": {
    title: "Profile, Footer & SEO",
    subtitle: "Ubah bio, CV PDF, badge hero, footer, dan metadata SEO.",
  },
  "/admin/messages": {
    title: "Inbox Pesan",
    subtitle: "Baca dan kelola pesan masuk dari form Contact.",
  },
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export default function AdminTopbar() {
  const pathname = usePathname();
  const meta =
    routeTitles[pathname] ??
    Object.entries(routeTitles).find(
      ([key]) => key !== "/admin" && pathname.startsWith(key)
    )?.[1] ??
    routeTitles["/admin"];

  return (
    <header className="admin-topbar">
      <div>
        <div
          className="d-flex align-items-center gap-2 mb-1"
          style={{ fontSize: "0.74rem", color: "#00f2fe", fontWeight: 500 }}
        >
          <Sparkles size={13} />
          <span>{getGreeting()}, Bergas</span>
        </div>
        <h1
          className="text-white fw-bold mb-0"
          style={{ fontSize: "1.22rem", letterSpacing: "-0.01em" }}
        >
          {meta.title}
        </h1>
        <p
          className="mb-0"
          style={{ fontSize: "0.8rem", color: "#8ea1b5" }}
        >
          {meta.subtitle}
        </p>
      </div>

      <div className="d-flex align-items-center gap-2 flex-wrap">
        <span className="admin-status-pill">
          <span className="admin-status-dot" />
          Supabase Live
        </span>

        <Link href="/admin/projects" className="admin-btn-primary text-decoration-none">
          <Plus size={16} strokeWidth={2.4} />
          <span>Kelola Project</span>
        </Link>

        <Link
          href="/"
          target="_blank"
          className="admin-btn-glass d-none d-sm-inline-flex"
          title="Buka website publik"
        >
          <ExternalLink size={15} />
        </Link>
      </div>
    </header>
  );
}
