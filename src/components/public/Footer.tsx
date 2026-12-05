import type { ProfileSettings } from "@/types/portfolio";

interface FooterProps {
  profile: ProfileSettings;
}

export default function Footer({ profile }: FooterProps) {
  return (
    <footer className="modern-footer">
      <div className="container">
        <h3 className="fw-bold mb-3" style={{ color: "#fff", fontSize: "1.5rem" }}>
          {profile.brand_logo}
          <span className="text-gradient-cyan">.</span>
        </h3>
        <div className="footer-socials mb-4">
          <a href={profile.github_url} target="_blank" rel="noopener noreferrer">
            <i className="bi bi-github"></i>
          </a>
          <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer">
            <i className="bi bi-linkedin"></i>
          </a>
          <a href={profile.instagram_url} target="_blank" rel="noopener noreferrer">
            <i className="bi bi-instagram"></i>
          </a>
          <a href={`mailto:${profile.email}`}>
            <i className="bi bi-envelope"></i>
          </a>
        </div>
        <p className="mb-0" style={{ fontSize: "0.9rem" }}>
          &copy; {new Date().getFullYear()} {profile.full_name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
