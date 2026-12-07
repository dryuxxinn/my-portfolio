"use client";

import { useState, type ChangeEvent } from "react";
import { uploadMediaAction } from "@/modules/media/actions";

interface MediaUploaderProps {
  folder: string;
  accept?: string;
  label?: string;
  previousUrl?: string | null;
  onUploaded: (url: string) => void;
}

export default function MediaUploader({
  folder,
  accept = "image/webp,image/png,image/jpeg,image/svg+xml",
  label = "Upload File",
  previousUrl,
  onUploaded,
}: MediaUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);
    if (previousUrl) {
      formData.append("previousUrl", previousUrl);
    }

    const res = await uploadMediaAction(formData);
    setUploading(false);
    e.target.value = "";

    if (!res.ok || !res.data) {
      setError(res.error ?? "Upload gagal.");
      return;
    }

    onUploaded(res.data.url);
  };

  return (
    <div className="d-inline-flex flex-column gap-1">
      <label className="btn btn-sm btn-outline-info mb-0">
        <i className="bi bi-cloud-arrow-up me-1"></i>
        {uploading ? "Mengupload..." : label}
        <input
          type="file"
          accept={accept}
          onChange={handleChange}
          disabled={uploading}
          className="d-none"
        />
      </label>
      {error && <span className="text-danger small">{error}</span>}
    </div>
  );
}
