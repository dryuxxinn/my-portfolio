"use client";

import { useState, type FormEvent } from "react";
import MediaUploader from "@/modules/media/components/MediaUploader";
import { updateProfileAction } from "@/modules/profile/actions";
import type { HeroBadge, ProfileSettings } from "@/modules/profile/types";

const DEFAULT_HERO_BADGES: HeroBadge[] = [
  { icon: "bi-ubuntu", label: "Ubuntu", position: "ubuntu" },
  { icon: "bi-code-slash", label: "Code", position: "code" },
  { icon: "bi-shield-check", label: "Security", position: "creativity" },
];

export default function ProfileForm({
  initialData,
}: {
  initialData: ProfileSettings;
}) {
  const [form, setForm] = useState<ProfileSettings>({
    ...initialData,
    hero_badges:
      initialData.hero_badges && initialData.hero_badges.length === 3
        ? initialData.hero_badges
        : DEFAULT_HERO_BADGES,
  });
  const [typedRolesText, setTypedRolesText] = useState(
    initialData.typed_roles.join("\n")
  );
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "danger";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const payload: ProfileSettings = {
      ...form,
      typed_roles: typedRolesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const res = await updateProfileAction(payload);
    setSaving(false);

    if (res.ok) {
      setMessage({
        type: "success",
        text: "Profil berhasil disimpan dan halaman publik sudah diperbarui.",
      });
    } else {
      setMessage({
        type: "danger",
        text: res.error ?? "Gagal menyimpan profil.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-card">
      {message && (
        <div className={`alert alert-${message.type} py-2 small`}>
          {message.text}
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-8">
          <label className="form-label">Nama Lengkap</label>
          <input
            type="text"
            className="form-control"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Brand Logo (Footer)</label>
          <input
            type="text"
            className="form-control"
            value={form.brand_logo}
            onChange={(e) => setForm({ ...form, brand_logo: e.target.value })}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">
            Typed Roles (1 baris = 1 teks animasi)
          </label>
          <textarea
            className="form-control"
            rows={4}
            value={typedRolesText}
            onChange={(e) => setTypedRolesText(e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Hero Bio</label>
          <textarea
            className="form-control"
            rows={4}
            value={form.hero_bio}
            onChange={(e) => setForm({ ...form, hero_bio: e.target.value })}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Foto Profil URL</label>
          <div className="d-flex gap-2 align-items-start">
            <input
              type="text"
              className="form-control"
              value={form.profile_image_url}
              onChange={(e) =>
                setForm({ ...form, profile_image_url: e.target.value })
              }
            />
            <MediaUploader
              folder="profile"
              label="Upload"
              previousUrl={form.profile_image_url}
              onUploaded={(url) => setForm({ ...form, profile_image_url: url })}
            />
          </div>
          {form.profile_image_url && (
            <img
              src={form.profile_image_url}
              alt="Preview profil"
              className="mt-2 rounded"
              style={{ width: 72, height: 72, objectFit: "cover" }}
            />
          )}
        </div>

        <div className="col-md-6">
          <label className="form-label">File CV (PDF) URL</label>
          <div className="d-flex gap-2 align-items-start">
            <input
              type="text"
              className="form-control"
              value={form.cv_pdf_url}
              onChange={(e) => setForm({ ...form, cv_pdf_url: e.target.value })}
            />
            <MediaUploader
              folder="cv"
              accept="application/pdf"
              label="Upload PDF"
              previousUrl={form.cv_pdf_url}
              onUploaded={(url) => setForm({ ...form, cv_pdf_url: url })}
            />
          </div>
          {form.cv_pdf_url && (
            <a
              href={form.cv_pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="small text-info d-inline-block mt-2"
            >
              Buka CV saat ini &rarr;
            </a>
          )}
        </div>

        <hr className="border-secondary border-opacity-25 my-3" />

        <div className="col-md-4">
          <label className="form-label">Domisili</label>
          <input
            type="text"
            className="form-control"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">WhatsApp (format wa.me)</label>
          <input
            type="text"
            className="form-control"
            value={form.whatsapp_number}
            onChange={(e) =>
              setForm({ ...form, whatsapp_number: e.target.value })
            }
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">WhatsApp Display</label>
          <input
            type="text"
            className="form-control"
            value={form.whatsapp_display}
            onChange={(e) =>
              setForm({ ...form, whatsapp_display: e.target.value })
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Blog URL</label>
          <input
            type="url"
            className="form-control"
            value={form.blog_url}
            onChange={(e) => setForm({ ...form, blog_url: e.target.value })}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">GitHub URL</label>
          <input
            type="url"
            className="form-control"
            value={form.github_url}
            onChange={(e) => setForm({ ...form, github_url: e.target.value })}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">GitHub Username (di Contact)</label>
          <input
            type="text"
            className="form-control"
            value={form.github_username}
            onChange={(e) =>
              setForm({ ...form, github_username: e.target.value })
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">LinkedIn URL</label>
          <input
            type="url"
            className="form-control"
            value={form.linkedin_url}
            onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">LinkedIn Display Name</label>
          <input
            type="text"
            className="form-control"
            value={form.linkedin_display}
            onChange={(e) =>
              setForm({ ...form, linkedin_display: e.target.value })
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Instagram URL</label>
          <input
            type="url"
            className="form-control"
            value={form.instagram_url}
            onChange={(e) =>
              setForm({ ...form, instagram_url: e.target.value })
            }
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Instagram Username</label>
          <input
            type="text"
            className="form-control"
            value={form.instagram_username}
            onChange={(e) =>
              setForm({ ...form, instagram_username: e.target.value })
            }
          />
        </div>

        <hr className="border-secondary border-opacity-25 my-3" />

        <div className="col-md-5">
          <label className="form-label">CTA Title (Home)</label>
          <input
            type="text"
            className="form-control"
            value={form.cta_title}
            onChange={(e) => setForm({ ...form, cta_title: e.target.value })}
          />
        </div>
        <div className="col-md-7">
          <label className="form-label">CTA Subtitle (Home)</label>
          <input
            type="text"
            className="form-control"
            value={form.cta_subtitle}
            onChange={(e) => setForm({ ...form, cta_subtitle: e.target.value })}
          />
        </div>

        <hr className="border-secondary border-opacity-25 my-3" />

        <div className="col-md-5">
          <label className="form-label">Footer Tagline (Eyebrow)</label>
          <input
            type="text"
            className="form-control"
            placeholder="Let's build something secure."
            value={form.footer_eyebrow ?? ""}
            onChange={(e) =>
              setForm({ ...form, footer_eyebrow: e.target.value })
            }
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Zona Waktu (Footer)</label>
          <input
            type="text"
            className="form-control"
            placeholder="UTC+7"
            value={form.timezone ?? ""}
            onChange={(e) => setForm({ ...form, timezone: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Catatan Kanan Bawah (Footer)</label>
          <input
            type="text"
            className="form-control"
            placeholder="Press Ctrl + K for terminal"
            value={form.footer_note ?? ""}
            onChange={(e) => setForm({ ...form, footer_note: e.target.value })}
          />
        </div>

        <hr className="border-secondary border-opacity-25 my-3" />

        <div className="col-md-5">
          <label className="form-label">SEO Meta Title</label>
          <input
            type="text"
            className="form-control"
            placeholder="Bergas Ardiansyah - Cyber Security Network Engineer"
            value={form.seo_title ?? ""}
            onChange={(e) => setForm({ ...form, seo_title: e.target.value })}
          />
        </div>
        <div className="col-md-7">
          <label className="form-label">SEO Meta Description</label>
          <input
            type="text"
            className="form-control"
            value={form.seo_description ?? ""}
            onChange={(e) =>
              setForm({ ...form, seo_description: e.target.value })
            }
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Stat #4 Value (Home)</label>
          <input
            type="text"
            className="form-control"
            placeholder="24/7"
            value={form.stat_highlight_value ?? ""}
            onChange={(e) =>
              setForm({ ...form, stat_highlight_value: e.target.value })
            }
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Stat #4 Label (Home)</label>
          <input
            type="text"
            className="form-control"
            placeholder="SecOps & Infra Focus"
            value={form.stat_highlight_label ?? ""}
            onChange={(e) =>
              setForm({ ...form, stat_highlight_label: e.target.value })
            }
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Terminal Host Prompt</label>
          <input
            type="text"
            className="form-control"
            placeholder="bergas@sec-lab"
            value={form.terminal_prompt ?? ""}
            onChange={(e) =>
              setForm({ ...form, terminal_prompt: e.target.value })
            }
          />
        </div>

        <div className="col-12">
          <label className="form-label">
            Hero Floating Badges (3 kartu melayang di foto profil — Icon Bootstrap + Label)
          </label>
          <div className="row g-2">
            {(form.hero_badges ?? DEFAULT_HERO_BADGES).map((badge, idx) => (
              <div className="col-md-4" key={badge.position}>
                <div className="border border-secondary border-opacity-25 rounded p-2 d-flex gap-2">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="bi-ubuntu"
                    value={badge.icon}
                    onChange={(e) => {
                      const next = [
                        ...(form.hero_badges ?? DEFAULT_HERO_BADGES),
                      ];
                      next[idx] = { ...next[idx], icon: e.target.value };
                      setForm({ ...form, hero_badges: next });
                    }}
                  />
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Ubuntu"
                    value={badge.label}
                    onChange={(e) => {
                      const next = [
                        ...(form.hero_badges ?? DEFAULT_HERO_BADGES),
                      ];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setForm({ ...form, hero_badges: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 d-flex justify-content-end">
        <button type="submit" className="admin-btn-primary" disabled={saving}>
          {saving ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </div>
    </form>
  );
}
