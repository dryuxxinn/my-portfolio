import type { Metadata } from "next";
import { getCertificates } from "@/modules/certificates/repository";
import { getProfileSettings } from "@/modules/profile/repository";
import { getFullResumeData } from "@/modules/resume/repository";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfileSettings();
  return { title: `About - ${profile.full_name}` };
}

export default async function AboutPage() {
  const [profile, { educations, skills, tools, experiences }, certificates] =
    await Promise.all([
      getProfileSettings(),
      getFullResumeData(),
      getCertificates(),
    ]);

  const courseCerts = certificates.filter((c) => c.category === "course");
  const workshopCerts = certificates.filter((c) => c.category === "workshop");
  const volunteerCerts = certificates.filter((c) => c.category === "volunteer");

  return (
    <main className="main" style={{ paddingTop: "120px" }}>
      <link
        href="/assets/vendor/glightbox/css/glightbox.min.css"
        rel="stylesheet"
        precedence="default"
      />
      <section id="resume" className="resume section">
        <div className="container section-title" data-aos="fade-up">
          <h2>
            <span className="text-gradient-cyan">About Me</span>
          </h2>
          <p className="text-light">
            Perjalanan akademik, pengalaman, dan keahlian teknis saya.
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-lg-6">
              <div className="glass-card mb-5" data-aos="fade-up">
                <h3 className="resume-title">Education</h3>
                <div className="resume-content">
                  {educations.map((edu) => (
                    <article className="resume-item" key={edu.id}>
                      <h4>{edu.institution}</h4>
                      <h5>{edu.period}</h5>
                      <p className="institution text-gradient-purple fw-bold">
                        <em>{edu.major}</em>
                      </p>
                      <p>{edu.description}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div
                className="glass-card mb-5"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <h3 className="resume-title">Core Skills</h3>
                <div className="resume-content">
                  <ul className="custom-list">
                    {skills.map((skill) => (
                      <li key={skill.id}>
                        <i className="bi bi-check-circle-fill text-cyan"></i>{" "}
                        {skill.description}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="glass-card mb-5"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <h3 className="resume-title">Tools &amp; Tech Stack</h3>
                <div className="resume-content">
                  <div className="row g-3 text-center">
                    {tools.map((tool) => (
                      <div className="col-4 col-md-3" key={tool.id}>
                        <div className="tool-icon-wrapper">
                          <img
                            src={tool.icon_url}
                            alt={tool.name}
                            loading="lazy"
                            decoding="async"
                          />
                          <p>{tool.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="glass-card mb-5"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <h3 className="resume-title">Experience</h3>
                <div className="resume-content">
                  {experiences.map((exp) => (
                    <article className="resume-item" key={exp.id}>
                      <h4>{exp.role}</h4>
                      <h5>{exp.period}</h5>
                      <p className="company text-gradient-purple fw-bold">
                        <em>{exp.company}</em>
                      </p>
                      <ul>
                        {exp.highlights.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="portfolio section">
        <div className="container section-title" data-aos="fade-up">
          <h2>
            <span className="text-gradient-cyan">Certificates</span>
          </h2>
          <p>
            Go to{" "}
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gradient-purple fw-bold"
            >
              LinkedIn
            </a>{" "}
            to View Credentials of Certificate
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <h3 className="text-center mb-5 text-light fw-bold">
            Course &amp; Certifications
          </h3>
          <div className="row gy-4 isotope-container">
            {courseCerts.map((cert) => (
              <div className="col-lg-4 col-md-6 portfolio-item" key={cert.id}>
                <div className="portfolio-card">
                  <div className="portfolio-img">
                    <img
                      src={cert.image_url}
                      alt={cert.title}
                      className="img-fluid"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="portfolio-overlay">
                      <a
                        href={cert.image_url}
                        className="glightbox portfolio-lightbox"
                      >
                        <i className="bi bi-zoom-in"></i>
                      </a>
                    </div>
                  </div>
                  <div className="portfolio-info">
                    <h4>{cert.title}</h4>
                    <p>{cert.issuer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="container mt-5 pt-5"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h3 className="text-center mb-5 text-light fw-bold">Workshops</h3>
          <div className="row gy-4 isotope-container">
            {workshopCerts.map((cert) => (
              <div className="col-lg-4 col-md-6 portfolio-item" key={cert.id}>
                <div className="portfolio-card">
                  <div className="portfolio-img">
                    <img
                      src={cert.image_url}
                      alt={cert.title}
                      className="img-fluid"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="portfolio-overlay">
                      <a
                        href={cert.image_url}
                        className="glightbox portfolio-lightbox"
                      >
                        <i className="bi bi-zoom-in"></i>
                      </a>
                    </div>
                  </div>
                  <div className="portfolio-info">
                    <h4>{cert.title}</h4>
                    <p>{cert.issuer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="container mt-5 pt-5"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h3 className="text-center mb-5 text-light fw-bold">
            Volunteer Experience
          </h3>
          <div className="row gy-4 isotope-container">
            {volunteerCerts.map((cert) => (
              <div className="col-lg-4 col-md-6 portfolio-item" key={cert.id}>
                <div className="portfolio-card">
                  <div className="portfolio-img">
                    <img
                      src={cert.image_url}
                      alt={cert.title}
                      className="img-fluid"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="portfolio-overlay">
                      <a
                        href={cert.image_url}
                        className="glightbox portfolio-lightbox"
                      >
                        <i className="bi bi-zoom-in"></i>
                      </a>
                    </div>
                  </div>
                  <div className="portfolio-info">
                    <h4>{cert.title}</h4>
                    <p>{cert.issuer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
