"use client";

import { trackEventAction } from "@/modules/analytics/actions";

export default function CvDownloadButton({
  href,
  className = "btn-custom btn-cyan-glow",
  label = "CV",
}: {
  href: string;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackEventAction("cv_download", "cv-pdf");
      }}
    >
      {label}
    </a>
  );
}
