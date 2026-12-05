import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Project - Bergas Ardiansyah",
};

export default function ProjectPage() {
  const publishedProjects = projects.filter((p) => p.is_published);

  return (
    <main className="main" style={{ paddingTop: "120px" }}>
      <section id="portfolio" className="portfolio section">
        <div className="container section-title" data-aos="fade-up">
          <h2>
            <span className="text-gradient-cyan">Project Saya</span>
          </h2>
          <p className="text-light">
            Beberapa proyek terkait infrastruktur, jaringan, dan keamanan siber
            yang pernah saya kerjakan.
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div
            className="row gy-4 isotope-container"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            {publishedProjects.map((project) => (
              <div
                className="col-lg-4 col-md-6 portfolio-item isotope-item"
                key={project.id}
              >
                <div className="portfolio-card">
                  <div className="portfolio-img">
                    <img
                      src={project.thumbnail_url}
                      alt={project.short_title}
                      className="img-fluid"
                    />
                    <div className="portfolio-overlay">
                      <a
                        href={project.thumbnail_url}
                        className="glightbox portfolio-lightbox"
                      >
                        <i className="bi bi-zoom-in"></i>
                      </a>
                      <Link
                        href={`/project/${project.slug}`}
                        className="portfolio-details-link"
                      >
                        <i className="bi bi-link-45deg"></i>
                      </Link>
                    </div>
                  </div>
                  <div className="portfolio-info">
                    <h4>
                      <Link
                        href={`/project/${project.slug}`}
                        className="project-title-link"
                      >
                        {project.title}
                      </Link>
                    </h4>
                    <p>{project.subtitle}</p>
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
