"use client";

import {
  Award,
  Briefcase,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Shield,
  UserCog,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ComponentType } from "react";
import { createBrowserSupabaseClient } from "@/shared/lib/supabase/client";

interface NavItem {
  href: string;
  label: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
  badge?: number;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

export default function AdminSidebar({
  userEmail,
  unreadCount = 0,
}: {
  userEmail?: string;
  unreadCount?: number;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navGroups: NavGroup[] = [
    {
      label: "Overview",
      items: [
        { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      ],
    },
    {
      label: "Content",
      items: [
        { href: "/admin/projects", label: "Projects", icon: FolderKanban },
        { href: "/admin/resume", label: "Resume & Tools", icon: Briefcase },
        { href: "/admin/certificates", label: "Certificates", icon: Award },
        { href: "/admin/profile", label: "Profile & SEO", icon: UserCog },
      ],
    },
    {
      label: "Communication",
      items: [
        {
          href: "/admin/messages",
          label: "Inbox Pesan",
          icon: Mail,
          badge: unreadCount > 0 ? unreadCount : undefined,
        },
      ],
    },
  ];

  const handleLogout = async () => {
    const supabase = createBrowserSupabaseClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const initials = (userEmail ?? "AD").slice(0, 2).toUpperCase();

  return (
    <>
      <div className="admin-mobile-bar">
        <div className="d-flex align-items-center gap-2">
          <span className="admin-brand-icon" style={{ width: 32, height: 32 }}>
            <Shield size={16} strokeWidth={2.2} />
          </span>
          <span className="fw-bold text-white" style={{ fontSize: "0.95rem" }}>
            CMS <span style={{ color: "#00f2fe" }}>Studio</span>
          </span>
        </div>
        <button
          type="button"
          className="admin-btn-glass py-1 px-2"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div
        className={`admin-backdrop${mobileOpen ? " open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      <aside className={`admin-sidebar${mobileOpen ? " open" : ""}`}>
        <div className="admin-sidebar-brand">
          <span className="admin-brand-icon">
            <Shield size={19} strokeWidth={2.2} />
          </span>
          <div style={{ minWidth: 0 }}>
            <div
              className="fw-bold text-white lh-sm"
              style={{ fontSize: "0.98rem" }}
            >
              CMS <span style={{ color: "#00f2fe" }}>Studio</span>
            </div>
            <div
              style={{
                fontSize: "0.7rem",
                color: "rgba(142, 161, 181, 0.8)",
                letterSpacing: "0.04em",
              }}
            >
              Liquid Glass v2
            </div>
          </div>
        </div>

        <nav className="flex-grow-1">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="admin-nav-group-label">{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`admin-nav-link${isActive ? " active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="admin-nav-link-left">
                      <Icon size={17} strokeWidth={1.9} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="admin-nav-badge">{item.badge}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          {userEmail && (
            <div className="admin-user-pill">
              <span className="admin-user-avatar">{initials}</span>
              <div style={{ minWidth: 0 }}>
                <div
                  className="text-white fw-semibold text-truncate"
                  style={{ fontSize: "0.78rem" }}
                >
                  Administrator
                </div>
                <div
                  className="text-truncate"
                  style={{ fontSize: "0.7rem", color: "#8ea1b5" }}
                >
                  {userEmail}
                </div>
              </div>
            </div>
          )}

          <Link
            href="/"
            target="_blank"
            className="admin-btn-glass w-100"
          >
            <ExternalLink size={15} />
            <span>Lihat Web Publik</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="admin-btn-danger-glass w-100"
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
