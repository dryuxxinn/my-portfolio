"use client";

import { ArrowRight, Lock, Mail, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createBrowserSupabaseClient } from "@/shared/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createBrowserSupabaseClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 p-3">
      <div className="admin-login-box">
        <div className="text-center mb-4">
          <div
            className="admin-brand-icon mx-auto mb-3"
            style={{ width: 52, height: 52, borderRadius: 16 }}
          >
            <ShieldCheck size={26} strokeWidth={2} />
          </div>
          <h2 className="fw-bold text-white mb-1" style={{ fontSize: "1.45rem" }}>
            CMS <span style={{ color: "#00f2fe" }}>Studio</span>
          </h2>
          <p className="small mb-0" style={{ color: "#8ea1b5" }}>
            Masuk untuk mengelola konten &amp; keamanan portfolio
          </p>
        </div>

        {error && (
          <div
            className="alert alert-danger py-2 px-3 small mb-3"
            role="alert"
            style={{
              background: "rgba(251, 113, 133, 0.14)",
              borderColor: "rgba(251, 113, 133, 0.35)",
              color: "#fecdd3",
              borderRadius: 12,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label
              className="form-label d-flex align-items-center gap-2"
              htmlFor="email"
            >
              <Mail size={14} className="text-info" />
              Email Admin
            </label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="admin@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="mb-4">
            <label
              className="form-label d-flex align-items-center gap-2"
              htmlFor="password"
            >
              <Lock size={14} className="text-info" />
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="admin-btn-primary w-100"
            disabled={loading}
          >
            <span>{loading ? "Memverifikasi..." : "Masuk ke Dashboard"}</span>
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>
      </div>
    </div>
  );
}
