import type { Metadata } from "next";
import "@/styles/admin.css";
import { getUnreadMessagesCount } from "@/modules/messages/repository";
import AdminSidebar from "@/shared/components/admin/AdminSidebar";
import AdminTopbar from "@/shared/components/admin/AdminTopbar";
import { createServerSupabaseClient } from "@/shared/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin CMS - Bergas Ardiansyah",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="admin-shell">
        <div className="admin-orb-mid" aria-hidden="true" />
        <div className="admin-grid-overlay" aria-hidden="true" />
        {children}
      </div>
    );
  }

  const unreadCount = await getUnreadMessagesCount();

  return (
    <div className="admin-shell">
      <div className="admin-orb-mid" aria-hidden="true" />
      <div className="admin-grid-overlay" aria-hidden="true" />
      <AdminSidebar userEmail={user.email} unreadCount={unreadCount} />
      <main className="admin-main">
        <AdminTopbar />
        {children}
      </main>
    </div>
  );
}
