import Link from "next/link";

interface FooterProps {
  fullName: string;
  heroBio: string;
  email: string;
  location: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  cvPdfUrl: string;
  blogUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  footerEyebrow?: string;
  timezone?: string;
  footerNote?: string;
}

export default function Footer({
  fullName,
  heroBio,
  email,
  location,
  whatsappNumber,
  whatsappDisplay,
  cvPdfUrl,
  blogUrl,
  githubUrl,
  linkedinUrl,
  instagramUrl,
  footerEyebrow,
  timezone,
  footerNote,
}: FooterProps) {
  const eyebrowText = footerEyebrow?.trim() || "Cyber Security & Network Engineer";
  const tzText = timezone?.trim() || "UTC+7 (WIB)";
  const noteText = footerNote?.trim() || "Press Ctrl + K for terminal";
  const shortBio =
    heroBio.length > 155 ? `${heroBio.slice(0, 152).trim()}...` : heroBio;

  return (
    <footer className="site-footer">
      {/* Ambient Radial Glow Orbs (terinspirasi maxgroup.id) */}
      <div className="site-footer-orbs" aria-hidden="true">
        <span className="site-footer-orb orb-top-left" />
        <span className="site-footer-orb orb-bottom-right" />
        <span className="site-footer-orb orb-mid-right" />
      </div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row gy-5 align-items-start">
          {/* Kolom 1 (4/12): Identitas & Social Buttons */}
          <div className="col-lg-4">
            <h3 className="site-footer-name">{fullName}</h3>
            <p className="site-footer-tagline">{eyebrowText}</p>
            <p className="site-footer-bio">{shortBio}</p>

            <div className="site-footer-socials">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <i className="bi bi-github"></i>
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
              )}
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <i className="bi bi-instagram"></i>
                </a>
              )}
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <i className="bi bi-whatsapp"></i>
                </a>
              )}
            </div>
          </div>

          {/* Kolom 2 (2/12): Navigasi */}
          <div className="col-sm-6 col-lg-2">
            <h4 className="site-footer-heading">Navigasi</h4>
            <ul className="site-footer-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/project">Project</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              {blogUrl && (
                <li>
                  <a href={blogUrl} target="_blank" rel="noopener noreferrer">
                    Blog <i className="bi bi-arrow-up-right"></i>
                  </a>
                </li>
              )}
              {cvPdfUrl && (
                <li>
                  <a href={cvPdfUrl} target="_blank" rel="noopener noreferrer">
                    CV (PDF) <i className="bi bi-arrow-up-right"></i>
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Kolom 3 (6/12 -> dibagi 2 sub-kolom): Kontak dengan micro-label 10px */}
          <div className="col-lg-6">
            <h4 className="site-footer-heading">Kontak</h4>
            <div className="row g-4">
              <div className="col-sm-6 d-flex flex-column gap-4">
                <div className="site-footer-contact-item">
                  <i className="bi bi-geo-alt"></i>
                  <div>
                    <span className="site-footer-micro">DOMISILI</span>
                    <p>{location}</p>
                  </div>
                </div>

                <div className="site-footer-contact-item">
                  <i className="bi bi-clock"></i>
                  <div>
                    <span className="site-footer-micro">ZONA WAKTU</span>
                    <p>{tzText}</p>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 d-flex flex-column gap-4">
                {email && (
                  <div className="site-footer-contact-item">
                    <i className="bi bi-envelope"></i>
                    <div>
                      <span className="site-footer-micro">EMAIL</span>
                      <a href={`mailto:${email}`}>{email}</a>
                    </div>
                  </div>
                )}

                {whatsappNumber && (
                  <div className="site-footer-contact-item">
                    <i className="bi bi-whatsapp"></i>
                    <div>
                      <span className="site-footer-micro">WHATSAPP</span>
                      <a
                        href={`https://wa.me/${whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {whatsappDisplay}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>
          {noteText && <span className="site-footer-hint">{noteText}</span>}
        </div>
      </div>
    </footer>
  );
}
