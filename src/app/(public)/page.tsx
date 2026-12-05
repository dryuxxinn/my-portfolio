import Link from "next/link";
import Footer from "@/components/public/Footer";
import TypedText from "@/components/public/TypedText";
import {
  educations,
  experiences,
  profileSettings,
  projects,
  tools,
} from "@/data/portfolio";

export default function HomePage() {
  const homeExperiences = experiences.filter((e) => e.show_on_home);
  const homeEducations = educations.filter((e) => e.show_on_home);
  const homeTools = tools.filter((t) => t.show_on_home);
  const featuredProjects = projects.filter((p) => p.is_featured && p.is_published);

  return (
    <>
      <main className="main">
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
                    {profileSettings.full_name}
                  </h1>

                  <h2 data-aos="fade-up" data-aos-delay="300">
                    <TypedText items={profileSettings.typed_roles} />
                  </h2>

                  <p data-aos="fade-up" data-aos-delay="400">
                    {profileSettings.hero_bio}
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
                    <a
                      href={profileSettings.cv_pdf_url}
                      className="btn-custom btn-cyan-glow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      CV
                    </a>
                  </div>

                  <div
                    className="social-links"
                    data-aos="fade-up"
                    data-aos-delay="600"
                  >
                    <a
                      href={profileSettings.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-linkedin"></i>
                    </a>
                    <a
                      href={profileSettings.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-github"></i>
                    </a>
                    <a
                      href={profileSettings.instagram_url}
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
                      src={profileSettings.profile_image_url}
                      alt={profileSettings.full_name}
                      className="img-fluid profile-img-glow"
                    />

                    <div className="floating-elements">
                      <div
                        className="floating-card ubuntu"
                        data-aos="fade-left"
                        data-aos-delay="700"
                      >
                        <i className="bi bi-ubuntu"></i>
                        <span>Ubuntu</span>
                      </div>
                      <div
                        className="floating-card code"
                        data-aos="fade-right"
                        data-aos-delay="800"
                      >
                        <i className="bi bi-code-slash"></i>
                        <span>Code</span>
                      </div>
                      <div
                        className="floating-card creativity"
                        data-aos="fade-up"
                        data-aos-delay="900"
                      >
                        <i className="bi bi-shield-check"></i>
                        <span>Security</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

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

        <section className="cta-section" data-aos="fade-in">
          <div className="container">
            <h2 className="cta-title">
              <span className="text-gradient-primary">
                {profileSettings.cta_title}
              </span>
            </h2>
            <p className="text-light mb-5 fs-5">
              {profileSettings.cta_subtitle}
            </p>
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

      <Footer profile={profileSettings} />
    </>
  );
}
