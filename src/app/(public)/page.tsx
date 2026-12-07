import Link from "next/link";
import CvDownloadButton from "@/modules/analytics/components/CvDownloadButton";
import { getCertificates } from "@/modules/certificates/repository";
import { getProfileSettings } from "@/modules/profile/repository";
import {
  getFeaturedProjects,
  getPublishedProjects,
} from "@/modules/projects/repository";
import {
  getExpertisePillars,
  getFullResumeData,
  getHomeResumeData,
} from "@/modules/resume/repository";
import TypedText from "@/shared/components/public/TypedText";
import "@/styles/home.css";

export const revalidate = 60;

const DEFAULT_HERO_BADGES = [
  { icon: "bi-ubuntu", label: "Ubuntu", position: "ubuntu" as const },
  { icon: "bi-code-slash", label: "Code", position: "code" as const },
  { icon: "bi-shield-check", label: "Security", position: "creativity" as const },
];

export default async function HomePage() {
  const [
    profile,
    { experiences: homeExperiences, educations: homeEducations, tools: homeTools },
    fullResume,
    expertisePillars,
    publishedProjects,
    featuredProjects,
    certificates,
  ] = await Promise.all([
    getProfileSettings(),
    getHomeResumeData(),
    getFullResumeData(),
    getExpertisePillars(),
    getPublishedProjects(),
    getFeaturedProjects(),
    getCertificates(),
  ]);

  const marqueeTools = fullResume.tools;
  const heroBadges =
    profile.hero_badges && profile.hero_badges.length > 0
      ? profile.hero_badges
      : DEFAULT_HERO_BADGES;
  const statHighlightValue = profile.stat_highlight_value?.trim() || "24/7";
  const statHighlightLabel =
    profile.stat_highlight_label?.trim() || "SecOps & Infra Focus";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.full_name,
    jobTitle: profile.typed_roles[0] ?? "Cyber Security Network Engineer",
    description: profile.hero_bio,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
    },
    sameAs: [
      profile.github_url,
      profile.linkedin_url,
      profile.instagram_url,
      profile.blog_url,
    ].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <main className="main">
        {/* 1. Hero Section */}
        <section id="hero" className="hero section">
          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-5 align-items-center">
              <div className="col-lg-6 order-2 order-lg-1">
                <div className="hero-content">
                  <h1
                    className="hero-name-glow"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    {profile.full_name}
                  </h1>

                  <h2 data-aos="fade-up" data-aos-delay="300">
                    <TypedText items={profile.typed_roles} />
                  </h2>

                  <p data-aos="fade-up" data-aos-delay="400">
                    {profile.hero_bio}
                  </p>

                  <div
                    className="hero-actions"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    <a
                      href="#projects-snippet"
                      className="btn-custom btn-cyan-glow"
                    >
                      View Work
                    </a>
                    <Link
                      href="/contact"
                      className="btn-custom btn-purple-glow"
                    >
                      Let&apos;s Talk
                    </Link>
                    <CvDownloadButton href={profile.cv_pdf_url} />
                  </div>

                  <div
                    className="social-links"
                    data-aos="fade-up"
                    data-aos-delay="600"
                  >
                    <a
                      href={profile.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-linkedin"></i>
                    </a>
                    <a
                      href={profile.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-github"></i>
                    </a>
                    <a
                      href={profile.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 order-1 order-lg-2">
                <div
                  className="hero-image"
                  data-aos="zoom-in"
                  data-aos-delay="300"
                >
                  <div className="image-wrapper">
                    <img
                      src={profile.profile_image_url}
                      alt={profile.full_name}
                      className="img-fluid profile-img-glow"
                      fetchPriority="high"
                      decoding="async"
                    />

                    <div className="floating-elements">
                      {heroBadges.map((badge, idx) => (
                        <div
                          key={`${badge.position}-${idx}`}
                          className={`floating-card ${badge.position}`}
                          data-aos={
                            idx === 0
                              ? "fade-left"
                              : idx === 1
                              ? "fade-right"
                              : "fade-up"
                          }
                          data-aos-delay={String(700 + idx * 100)}
                        >
                          <i className={`bi ${badge.icon}`}></i>
                          <span>{badge.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Dynamic Stats Strip (otomatis dari Supabase) */}
        <section className="stats-strip" data-aos="fade-up">
          <div className="container">
            <div className="row g-3">
              <div className="col-6 col-lg-3">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="bi bi-kanban"></i>
                  </div>
                  <div>
                    <div className="stat-value">{publishedProjects.length}+</div>
                    <div className="stat-label">Published Projects</div>
                  </div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="bi bi-award"></i>
                  </div>
                  <div>
                    <div className="stat-value">{certificates.length}+</div>
                    <div className="stat-label">Certifications</div>
                  </div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="bi bi-cpu"></i>
                  </div>
                  <div>
                    <div className="stat-value">{marqueeTools.length}+</div>
                    <div className="stat-label">Tools &amp; Stack</div>
                  </div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="bi bi-shield-lock"></i>
                  </div>
                  <div>
                    <div className="stat-value">{statHighlightValue}</div>
                    <div className="stat-label">{statHighlightLabel}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Core Expertise (4 Pilar) */}
        <section id="expertise" className="snippet-section">
          <div className="container" data-aos="fade-up">
            <div className="mb-5">
              <div className="section-eyebrow">
                <span className="dot"></span> Core Expertise
              </div>
              <h2
                className="fw-bold text-white"
                style={{ fontSize: "2.35rem" }}
              >
                Fokus <span className="text-gradient-cyan">Keahlian Utama</span>
              </h2>
              <p className="text-secondary mb-0">
                4 pilar kompetensi utama dalam membangun, mengelola, dan
                mengamankan infrastruktur IT.
              </p>
            </div>

            <div className="row g-4">
              {expertisePillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className="col-md-6 col-lg-3"
                  data-aos="fade-up"
                  data-aos-delay={String((idx + 1) * 80)}
                >
                  <div className="glass-card pillar-card">
                    <div className="pillar-icon">
                      <i className={`bi ${pillar.icon}`}></i>
                    </div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.description}</p>
                    <div className="pillar-tags">
                      {pillar.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Tech Stack Infinite Marquee (sejajar .container + fade kiri/kanan) */}
        {marqueeTools.length > 0 && (
          <section className="marquee-section" aria-label="Tools and Tech Stack">
            <div className="container">
              <div className="marquee-viewport">
                <div className="marquee-track">
                  {[...marqueeTools, ...marqueeTools].map((tool, idx) => (
                    <div className="marquee-pill" key={`${tool.id}-${idx}`}>
                      <img
                        src={tool.icon_url}
                        alt={tool.name}
                        loading="lazy"
                        decoding="async"
                      />
                      <span>{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5. Resume Snippet */}
        <section id="resume-snippet" className="snippet-section">
          <div className="container" data-aos="fade-up">
            <div className="row gy-4">
              <div className="col-lg-6">
                <div className="glass-card">
                  <h3 className="mb-4" style={{ color: "#fff" }}>
                    <i className="bi bi-briefcase text-gradient-cyan me-2"></i>{" "}
                    Pengalaman Terbaru
                  </h3>
                  <ul className="resume-snippet-list">
                    {homeExperiences.map((exp) => (
                      <li key={exp.id}>
                        <h4>{exp.home_role ?? exp.role}</h4>
                        <div className="date">
                          {exp.period} | {exp.company}
                        </div>
                        <p>{exp.short_summary}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <Link
                      href="/about"
                      className="btn-custom btn-cyan-glow"
                      style={{ padding: "8px 20px", fontSize: "0.9rem" }}
                    >
                      Lihat Detail About &rarr;
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="glass-card">
                  <h3 className="mb-4" style={{ color: "#fff" }}>
                    <i className="bi bi-mortarboard text-gradient-purple me-2"></i>{" "}
                    Pendidikan &amp; Tools
                  </h3>
                  <ul className="resume-snippet-list mb-4">
                    {homeEducations.map((edu) => (
                      <li key={edu.id}>
                        <h4>{edu.home_major ?? edu.major}</h4>
                        <div className="date">
                          {edu.period} | {edu.home_institution ?? edu.institution}
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="d-flex flex-wrap gap-2">
                    {homeTools.map((tool) => (
                      <span
                        key={tool.id}
                        className="badge"
                        style={{
                          background: "rgba(0, 242, 254, 0.1)",
                          border: "1px solid #00f2fe",
                          color: "#00f2fe",
                          padding: "6px 12px",
                          fontWeight: 500,
                        }}
                      >
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Featured Projects */}
        <section id="projects-snippet" className="snippet-section">
          <div className="container" data-aos="fade-up">
            <div className="d-flex justify-content-between align-items-end mb-5">
              <div>
                <h2
                  className="fw-bold"
                  style={{ color: "#fff", fontSize: "2.5rem" }}
                >
                  Featured <span className="text-gradient-cyan">Projects</span>
                </h2>
                <p className="text-light mb-0">
                  Beberapa implementasi sistem dan jaringan terbaru saya.
                </p>
              </div>
              <div className="d-none d-md-block">
                <Link href="/project" className="btn-custom btn-purple-glow">
                  Lihat Semua Project
                </Link>
              </div>
            </div>

            <div className="row gy-4">
              {featuredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="col-lg-4 col-md-6"
                  data-aos="fade-up"
                  data-aos-delay={String((idx + 1) * 100)}
                >
                  <div className="glass-card p-0 overflow-hidden h-100 d-flex flex-column">
                    <div
                      className="position-relative overflow-hidden"
                      style={{
                        borderBottom: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <img
                        src={project.thumbnail_url}
                        className="img-fluid w-100"
                        alt={project.short_title}
                        loading="lazy"
                        decoding="async"
                        style={{
                          height: "220px",
                          objectFit: "cover",
                          transition: "0.5s",
                        }}
                      />
                    </div>
                    <div className="p-4 flex-grow-1 d-flex flex-column">
                      <h4
                        style={{
                          color: "#fff",
                          fontWeight: 600,
                          fontSize: "1.2rem",
                        }}
                      >
                        {project.short_title}
                      </h4>
                      <p
                        style={{ color: "#a3b3bc", fontSize: "0.9rem" }}
                        className="mb-4"
                      >
                        {project.short_description}
                      </p>
                      <div className="mt-auto">
                        <Link
                          href={`/project/${project.slug}`}
                          className="text-gradient-cyan fw-bold text-decoration-none"
                        >
                          Read Case Study &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 text-center d-block d-md-none">
              <Link
                href="/project"
                className="btn-custom btn-purple-glow w-100"
              >
                Lihat Semua Project
              </Link>
            </div>
          </div>
        </section>

        {/* 7. CTA Section */}
        <section className="cta-section" data-aos="fade-in">
          <div className="container">
            <h2 className="cta-title">
              <span className="text-gradient-primary">
                {profile.cta_title}
              </span>
            </h2>
            <p className="text-light mb-5 fs-5">{profile.cta_subtitle}</p>
            <Link
              href="/contact"
              className="btn-custom btn-cyan-glow"
              style={{ padding: "15px 40px", fontSize: "1.1rem" }}
            >
              Hubungi Saya Sekarang <i className="bi bi-envelope ms-2"></i>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
