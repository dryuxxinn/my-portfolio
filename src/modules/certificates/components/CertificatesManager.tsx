"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  deleteCertificateAction,
  saveCertificateAction,
} from "@/modules/certificates/actions";
import type {
  CertificateCategory,
  CertificateItem,
} from "@/modules/certificates/types";
import MediaUploader from "@/modules/media/components/MediaUploader";

export default function CertificatesManager({
  certificates,
}: {
  certificates: CertificateItem[];
}) {
  const router = useRouter();
  const [id, setId] = useState<string | undefined>();
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [category, setCategory] = useState<CertificateCategory>("course");
  const [imageUrl, setImageUrl] = useState("");
  const [credentialUrl, setCredentialUrl] = useState("");
  const [sortOrder, setSortOrder] = useState(certificates.length + 1);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "danger";
    text: string;
  } | null>(null);

  const reset = () => {
    setId(undefined);
    setTitle("");
    setIssuer("");
    setCategory("course");
    setImageUrl("");
    setCredentialUrl("");
    setSortOrder(certificates.length + 1);
  };

  const handleEdit = (item: CertificateItem) => {
    setId(item.id);
    setTitle(item.title);
    setIssuer(item.issuer);
    setCategory(item.category);
    setImageUrl(item.image_url);
    setCredentialUrl(item.credential_url ?? "");
    setSortOrder(item.sort_order);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus(null);
    const res = await saveCertificateAction({
      id,
      title,
      issuer,
      category,
      image_url: imageUrl,
      credential_url: credentialUrl || null,
      sort_order: Number(sortOrder) || 0,
    });
    setBusy(false);

    if (res.ok) {
      setStatus({ type: "success", text: "Sertifikat berhasil disimpan." });
      reset();
      router.refresh();
    } else {
      setStatus({ type: "danger", text: res.error ?? "Gagal menyimpan." });
    }
  };

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <form onSubmit={handleSubmit} className="admin-card">
          <h5 className="text-white mb-3">
            {id ? "Edit Sertifikat" : "Tambah Sertifikat"}
          </h5>
          {status && (
            <div className={`alert alert-${status.type} py-2 small`}>
              {status.text}
            </div>
          )}

          <div className="mb-2">
            <label className="form-label">Judul Sertifikat</label>
            <input
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-2">
            <label className="form-label">Penerbit (Issuer)</label>
            <input
              className="form-control"
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              required
            />
          </div>
          <div className="row g-2 mb-2">
            <div className="col-7">
              <label className="form-label">Kategori</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as CertificateCategory)
                }
              >
                <option value="course">Course &amp; Certifications</option>
                <option value="workshop">Workshops</option>
                <option value="volunteer">Volunteer Experience</option>
              </select>
            </div>
            <div className="col-5">
              <label className="form-label">Urutan</label>
              <input
                type="number"
                className="form-control"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="mb-2">
            <label className="form-label">Gambar Sertifikat URL</label>
            <div className="d-flex gap-2 align-items-start">
              <input
                className="form-control"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                required
              />
              <MediaUploader
                folder={`certificates/${category}`}
                label="Upload"
                previousUrl={imageUrl}
                onUploaded={(url) => setImageUrl(url)}
              />
            </div>
            {imageUrl && (
              <img
                src={imageUrl}
                alt="Preview sertifikat"
                className="mt-2 rounded img-fluid"
                style={{ maxHeight: 140, objectFit: "cover" }}
              />
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Credential URL (opsional)</label>
            <input
              type="url"
              className="form-control"
              value={credentialUrl}
              onChange={(e) => setCredentialUrl(e.target.value)}
            />
          </div>

          <div className="d-flex gap-2">
            <button className="admin-btn-primary" disabled={busy}>
              {id ? "Update" : "Tambah"}
            </button>
            {id && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={reset}
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="col-lg-8">
        <div className="row g-3">
          {certificates.map((cert) => (
            <div className="col-md-6" key={cert.id}>
              <div className="admin-card h-100 d-flex flex-column p-3">
                <img
                  src={cert.image_url}
                  alt={cert.title}
                  className="rounded mb-2 w-100"
                  style={{ height: 140, objectFit: "cover" }}
                />
                <div className="d-flex justify-content-between align-items-start mb-1">
                  <h6 className="text-white mb-0">{cert.title}</h6>
                  <span className="badge bg-info text-dark text-capitalize">
                    {cert.category}
                  </span>
                </div>
                <div className="small text-secondary mb-3">
                  {cert.issuer} · #{cert.sort_order}
                </div>
                <div className="mt-auto d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-info"
                    onClick={() => handleEdit(cert)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={async () => {
                      if (!confirm(`Hapus sertifikat "${cert.title}"?`)) return;
                      const res = await deleteCertificateAction(
                        cert.id,
                        cert.image_url
                      );
                      if (res.ok) {
                        setStatus({
                          type: "success",
                          text: "Sertifikat dihapus.",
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
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
