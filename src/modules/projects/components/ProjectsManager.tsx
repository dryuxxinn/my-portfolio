"use client";

import { ExternalLink, Pencil, Plus, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import MediaUploader from "@/modules/media/components/MediaUploader";
import {
  deleteProjectAction,
  saveProjectAction,
} from "@/modules/projects/actions";
import type { ProjectAccordionItem, ProjectItem } from "@/modules/projects/types";

interface ProjectFormState {
  id?: string;
  previousSlug?: string;
  slug: string;
  title: string;
  short_title: string;
  short_description: string;
  subtitle: string;
  category_badge: string;
  project_date: string;
  client_or_context: string;
  thumbnail_url: string;
  gallery_urls: string[];
  tech_stack_text: string;
  lead_description: string;
  accordions: ProjectAccordionItem[];
  features_title: string;
  features_text: string;
  primary_cta_label: string;
  primary_cta_url: string;
  secondary_cta_label: string;
  secondary_cta_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

function toSlug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function emptyForm(nextOrder: number): ProjectFormState {
  return {
    slug: "",
    title: "",
    short_title: "",
    short_description: "",
    subtitle: "Self Project",
    category_badge: "Server",
    project_date: "",
    client_or_context: "Self Project",
    thumbnail_url: "",
    gallery_urls: [],
    tech_stack_text: "",
    lead_description: "",
    accordions: [{ title: "Detail Penjelasan", content: "" }],
    features_title: "Fitur Utama",
    features_text: "",
    primary_cta_label: "",
    primary_cta_url: "",
    secondary_cta_label: "Documentation",
    secondary_cta_url: "",
    is_featured: false,
    is_published: true,
    sort_order: nextOrder,
  };
}

export default function ProjectsManager({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(() =>
    emptyForm(projects.length + 1)
  );
  const [newGalleryUrl, setNewGalleryUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "danger";
    text: string;
  } | null>(null);

  const openNew = () => {
    setForm(emptyForm(projects.length + 1));
    setStatus(null);
    setEditing(true);
  };

  const openEdit = (p: ProjectItem) => {
    setForm({
      id: p.id,
      previousSlug: p.slug,
      slug: p.slug,
      title: p.title,
      short_title: p.short_title,
      short_description: p.short_description,
      subtitle: p.subtitle,
      category_badge: p.category_badge,
      project_date: p.project_date,
      client_or_context: p.client_or_context,
      thumbnail_url: p.thumbnail_url,
      gallery_urls: p.gallery_urls ?? [],
      tech_stack_text: (p.tech_stack ?? []).join(", "),
      lead_description: p.lead_description,
      accordions:
        p.accordions && p.accordions.length > 0
          ? p.accordions
          : [{ title: "Detail Penjelasan", content: "" }],
      features_title: p.features_title,
      features_text: (p.features ?? []).join("\n"),
      primary_cta_label: p.primary_cta_label ?? "",
      primary_cta_url: p.primary_cta_url ?? "",
      secondary_cta_label: p.secondary_cta_label ?? "",
      secondary_cta_url: p.secondary_cta_url ?? "",
      is_featured: p.is_featured,
      is_published: p.is_published,
      sort_order: p.sort_order,
    });
    setStatus(null);
    setEditing(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus(null);

    const gallery =
      form.gallery_urls.length > 0
        ? form.gallery_urls
        : form.thumbnail_url
        ? [form.thumbnail_url]
        : [];

    const res = await saveProjectAction({
      id: form.id,
      previousSlug: form.previousSlug,
      slug: form.slug || toSlug(form.short_title),
      title: form.title,
      short_title: form.short_title,
      short_description: form.short_description,
      subtitle: form.subtitle,
      category_badge: form.category_badge,
      project_date: form.project_date,
      client_or_context: form.client_or_context,
      thumbnail_url: form.thumbnail_url,
      gallery_urls: gallery,
      thumbnail_grid_urls: gallery,
      tech_stack: form.tech_stack_text
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      lead_description: form.lead_description,
      accordions: form.accordions.filter(
        (a) => a.title.trim() || a.content.trim()
      ),
      features_title: form.features_title || "Fitur Utama",
      features: form.features_text
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      primary_cta_label: form.primary_cta_label.trim() || null,
      primary_cta_url: form.primary_cta_url.trim() || null,
      secondary_cta_label: form.secondary_cta_label.trim() || null,
      secondary_cta_url: form.secondary_cta_url.trim() || null,
      is_featured: form.is_featured,
      is_published: form.is_published,
      sort_order: Number(form.sort_order) || 0,
    });

    setBusy(false);

    if (res.ok) {
      setStatus({ type: "success", text: "Project berhasil disimpan." });
      setEditing(false);
      router.refresh();
    } else {
      setStatus({ type: "danger", text: res.error ?? "Gagal menyimpan." });
    }
  };

  return (
    <div>
      {status && (
        <div className={`alert alert-${status.type} py-2 small`}>
          {status.text}
        </div>
      )}

      {!editing ? (
        <div>
          <div className="mb-4">
            <button
              type="button"
              className="admin-btn-primary"
              onClick={openNew}
            >
              <Plus size={16} strokeWidth={2.4} />
              <span>Tambah Project Baru</span>
            </button>
          </div>

          <div className="row g-4">
            {projects.map((p) => (
              <div className="col-md-6 col-xl-4" key={p.id}>
                <div className="admin-card admin-kpi-card h-100 d-flex flex-column p-3">
                  <div
                    className="position-relative overflow-hidden mb-3"
                    style={{ borderRadius: 14, height: 168 }}
                  >
                    <img
                      src={p.thumbnail_url}
                      alt={p.short_title}
                      className="w-100 h-100"
                      style={{ objectFit: "cover" }}
                    />
                    <span
                      className="position-absolute top-0 start-0 m-2 px-2 py-1 rounded-pill"
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        background: "rgba(4, 8, 20, 0.72)",
                        backdropFilter: "blur(8px)",
                        color: "#00f2fe",
                        border: "1px solid rgba(0, 242, 254, 0.3)",
                      }}
                    >
                      {p.category_badge}
                    </span>
                    {p.is_featured && (
                      <span
                        className="position-absolute top-0 end-0 m-2 px-2 py-1 rounded-pill d-inline-flex align-items-center gap-1"
                        style={{
                          fontSize: "0.68rem",
                          fontWeight: 600,
                          background: "rgba(251, 191, 36, 0.2)",
                          backdropFilter: "blur(8px)",
                          color: "#fde68a",
                          border: "1px solid rgba(251, 191, 36, 0.4)",
                        }}
                      >
                        <Star size={11} fill="currentColor" />
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="d-flex flex-wrap gap-1 mb-2">
                    <span className="admin-action-pill other">#{p.sort_order}</span>
                    {!p.is_published && (
                      <span className="admin-action-pill delete">Draft</span>
                    )}
                  </div>
                  <h6 className="text-white fw-semibold mb-1">{p.short_title}</h6>
                  <div className="small mb-3" style={{ color: "#8ea1b5" }}>
                    /{p.slug}
                  </div>
                  <div className="mt-auto d-flex gap-2">
                    <button
                      type="button"
                      className="admin-btn-glass py-1 px-3"
                      onClick={() => openEdit(p)}
                    >
                      <Pencil size={13} />
                      <span>Edit</span>
                    </button>
                    <Link
                      href={`/project/${p.slug}`}
                      target="_blank"
                      className="admin-btn-glass py-1 px-3"
                    >
                      <ExternalLink size={13} />
                      <span>Lihat</span>
                    </Link>
                    <button
                      type="button"
                      className="admin-btn-danger-glass py-1 px-2 ms-auto"
                      title="Hapus project"
                      onClick={async () => {
                        if (!confirm(`Hapus project "${p.short_title}"?`))
                          return;
                        const media = [
                          p.thumbnail_url,
                          ...(p.gallery_urls ?? []),
                          ...(p.thumbnail_grid_urls ?? []),
                        ];
                        const res = await deleteProjectAction(
                          p.id,
                          p.slug,
                          media
                        );
                        if (res.ok) {
                          setStatus({
                            type: "success",
                            text: "Project dihapus.",
                          });
                          router.refresh();
                        } else {
                          setStatus({
                            type: "danger",
                            text: res.error ?? "Gagal menghapus.",
                          });
                        }
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="admin-card">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="text-white mb-0">
              {form.id
                ? `Edit Project: ${form.short_title}`
                : "Tambah Project Baru"}
            </h5>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setEditing(false)}
            >
              &larr; Kembali ke Daftar
            </button>
          </div>

          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Slug URL</label>
              <input
                className="form-control"
                placeholder="mis. wazuh-suricata-integration"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Judul Singkat (Card Home)</label>
              <input
                className="form-control"
                value={form.short_title}
                onChange={(e) => {
                  const val = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    short_title: val,
                    slug: !prev.id && !prev.slug ? toSlug(val) : prev.slug,
                  }));
                }}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Subtitle (Card /project)</label>
              <input
                className="form-control"
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">
                Judul Lengkap (Detail &amp; /project)
              </label>
              <input
                className="form-control"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Badge Kategori</label>
              <input
                className="form-control"
                value={form.category_badge}
                onChange={(e) =>
                  setForm({ ...form, category_badge: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Tanggal Project</label>
              <input
                className="form-control"
                placeholder="mis. September 2025"
                value={form.project_date}
                onChange={(e) =>
                  setForm({ ...form, project_date: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Client / Konteks</label>
              <input
                className="form-control"
                value={form.client_or_context}
                onChange={(e) =>
                  setForm({ ...form, client_or_context: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Deskripsi Singkat (Card Home)</label>
              <textarea
                className="form-control"
                rows={3}
                value={form.short_description}
                onChange={(e) =>
                  setForm({ ...form, short_description: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Lead Description (Detail)</label>
              <textarea
                className="form-control"
                rows={3}
                value={form.lead_description}
                onChange={(e) =>
                  setForm({ ...form, lead_description: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Thumbnail Utama URL</label>
              <div className="d-flex gap-2 align-items-start">
                <input
                  className="form-control"
                  value={form.thumbnail_url}
                  onChange={(e) =>
                    setForm({ ...form, thumbnail_url: e.target.value })
                  }
                  required
                />
                <MediaUploader
                  folder="projects"
                  label="Upload"
                  previousUrl={form.thumbnail_url}
                  onUploaded={(url) => setForm({ ...form, thumbnail_url: url })}
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label">Tech Stack (pisahkan koma)</label>
              <input
                className="form-control"
                placeholder="SIEM, CentOS, IDS, Docker"
                value={form.tech_stack_text}
                onChange={(e) =>
                  setForm({ ...form, tech_stack_text: e.target.value })
                }
              />
            </div>

            <div className="col-12">
              <label className="form-label">
                Galeri Gambar (Slider &amp; Thumbnail Grid)
              </label>
              <div className="d-flex flex-wrap gap-2 mb-2 align-items-center">
                <MediaUploader
                  folder="projects"
                  label="+ Upload Gambar Galeri"
                  onUploaded={(url) =>
                    setForm((prev) => ({
                      ...prev,
                      gallery_urls: [...prev.gallery_urls, url],
                    }))
                  }
                />
                <div className="d-flex gap-2 flex-grow-1">
                  <input
                    className="form-control form-control-sm"
                    placeholder="Atau paste URL gambar lalu klik Tambah"
                    value={newGalleryUrl}
                    onChange={(e) => setNewGalleryUrl(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-light"
                    onClick={() => {
                      if (!newGalleryUrl.trim()) return;
                      setForm((prev) => ({
                        ...prev,
                        gallery_urls: [
                          ...prev.gallery_urls,
                          newGalleryUrl.trim(),
                        ],
                      }));
                      setNewGalleryUrl("");
                    }}
                  >
                    Tambah
                  </button>
                </div>
              </div>
              <div className="d-flex flex-wrap gap-2">
                {form.gallery_urls.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="position-relative border border-secondary border-opacity-25 rounded p-1"
                    style={{ width: 110 }}
                  >
                    <img
                      src={url}
                      alt=""
                      className="rounded w-100"
                      style={{ height: 70, objectFit: "cover" }}
                    />
                    <button
                      type="button"
                      className="btn btn-sm btn-danger position-absolute top-0 end-0 py-0 px-1"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          gallery_urls: prev.gallery_urls.filter(
                            (_, i) => i !== idx
                          ),
                        }))
                      }
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <label className="form-label mb-0">Accordion Penjelasan</label>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-info"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      accordions: [
                        ...prev.accordions,
                        { title: "Section Baru", content: "" },
                      ],
                    }))
                  }
                >
                  + Tambah Accordion
                </button>
              </div>
              {form.accordions.map((acc, idx) => (
                <div
                  key={idx}
                  className="border border-secondary border-opacity-25 rounded p-3 mb-2"
                >
                  <div className="d-flex gap-2 mb-2">
                    <input
                      className="form-control form-control-sm"
                      placeholder="Judul Accordion"
                      value={acc.title}
                      onChange={(e) => {
                        const next = [...form.accordions];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setForm({ ...form, accordions: next });
                      }}
                    />
                    {form.accordions.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() =>
                          setForm({
                            ...form,
                            accordions: form.accordions.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                  <textarea
                    className="form-control form-control-sm"
                    rows={3}
                    placeholder="Isi penjelasan..."
                    value={acc.content}
                    onChange={(e) => {
                      const next = [...form.accordions];
                      next[idx] = { ...next[idx], content: e.target.value };
                      setForm({ ...form, accordions: next });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="col-md-4">
              <label className="form-label">Judul Daftar Fitur</label>
              <input
                className="form-control"
                value={form.features_title}
                onChange={(e) =>
                  setForm({ ...form, features_title: e.target.value })
                }
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">
                Daftar Fitur (1 baris = 1 poin)
              </label>
              <textarea
                className="form-control"
                rows={4}
                value={form.features_text}
                onChange={(e) =>
                  setForm({ ...form, features_text: e.target.value })
                }
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Primary CTA Label</label>
              <input
                className="form-control"
                placeholder="opsional"
                value={form.primary_cta_label}
                onChange={(e) =>
                  setForm({ ...form, primary_cta_label: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Primary CTA URL</label>
              <input
                type="url"
                className="form-control"
                placeholder="https://..."
                value={form.primary_cta_url}
                onChange={(e) =>
                  setForm({ ...form, primary_cta_url: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Secondary CTA Label</label>
              <input
                className="form-control"
                placeholder="Documentation"
                value={form.secondary_cta_label}
                onChange={(e) =>
                  setForm({ ...form, secondary_cta_label: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Secondary CTA URL</label>
              <input
                type="url"
                className="form-control"
                placeholder="https://github.com/..."
                value={form.secondary_cta_url}
                onChange={(e) =>
                  setForm({ ...form, secondary_cta_url: e.target.value })
                }
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Urutan</label>
              <input
                type="number"
                className="form-control"
                value={form.sort_order}
                onChange={(e) =>
                  setForm({ ...form, sort_order: Number(e.target.value) })
                }
              />
            </div>
            <div className="col-md-9 d-flex align-items-center gap-4 pt-4">
              <div className="form-check">
                <input
                  id="projFeatured"
                  type="checkbox"
                  className="form-check-input"
                  checked={form.is_featured}
                  onChange={(e) =>
                    setForm({ ...form, is_featured: e.target.checked })
                  }
                />
                <label className="form-check-label small" htmlFor="projFeatured">
                  Tampilkan di Home (Featured)
                </label>
              </div>
              <div className="form-check">
                <input
                  id="projPublished"
                  type="checkbox"
                  className="form-check-input"
                  checked={form.is_published}
                  onChange={(e) =>
                    setForm({ ...form, is_published: e.target.checked })
                  }
                />
                <label
                  className="form-check-label small"
                  htmlFor="projPublished"
                >
                  Published (Tampil di Publik)
                </label>
              </div>
            </div>
          </div>

          <div className="mt-4 d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setEditing(false)}
            >
              Batal
            </button>
            <button type="submit" className="admin-btn-primary" disabled={busy}>
              {busy ? "Menyimpan..." : "Simpan Project"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
