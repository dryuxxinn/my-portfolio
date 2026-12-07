import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectViewTracker from "@/modules/analytics/components/ProjectViewTracker";
import ProjectAccordion from "@/modules/projects/components/ProjectAccordion";
import ProjectGallery from "@/modules/projects/components/ProjectGallery";
import {
  getProjectBySlug,
  getPublishedProjectSlugs,
} from "@/modules/projects/repository";
import "@/styles/project-details.css";

export const revalidate = 60;

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getPublishedProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found - Bergas Ardiansyah" };
  }
  return {
    title: `${project.short_title} - Portfolio Details`,
    description: project.lead_description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const midpoint = Math.ceil(project.features.length / 2);
  const leftFeatures = project.features.slice(0, midpoint);
  const rightFeatures = project.features.slice(midpoint);

  return (
    <main className="main" style={{ paddingTop: "120px" }}>
      <link
        href="/assets/vendor/swiper/swiper-bundle.min.css"
        rel="stylesheet"
        precedence="default"
      />
      <link
        href="/assets/vendor/glightbox/css/glightbox.min.css"
        rel="stylesheet"
        precedence="default"
      />
      <ProjectViewTracker slug={project.slug} />
      <section id="portfolio-details" className="portfolio-details section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-5">
            <div className="col-lg-5" data-aos="fade-right">
              <ProjectGallery
                title={project.short_title}
                galleryUrls={project.gallery_urls}
                thumbnailGridUrls={project.thumbnail_grid_urls}
                techStack={project.tech_stack}
              />
            </div>

            <div className="col-lg-7" data-aos="fade-left">
              <div className="portfolio-details-content">
                <div className="project-meta">
                  <span className="project-badge">{project.category_badge}</span>
                </div>
                <div className="date-client">
                  <div className="meta-item">
                    <i className="bi bi-calendar-check"></i>{" "}
                    {project.project_date}
                  </div>
                  <div className="meta-item">
                    <i className="bi bi-buildings"></i>{" "}
                    {project.client_or_context}
                  </div>
                </div>

                <h2 className="project-title">{project.title}</h2>

                <p className="lead">{project.lead_description}</p>

                <ProjectAccordion items={project.accordions} />

                <div className="project-features">
                  <h3>
                    <i className="bi bi-stars"></i> {project.features_title}
                  </h3>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <ul className="feature-list">
                        {leftFeatures.map((feature, idx) => (
                          <li key={idx}>
                            <i className="bi bi-check2-circle"></i> {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-sm-6">
                      <ul className="feature-list">
                        {rightFeatures.map((feature, idx) => (
                          <li key={idx}>
                            <i className="bi bi-check2-circle"></i> {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {(project.primary_cta_url || project.secondary_cta_url) && (
                  <div className="cta-buttons">
                    {project.primary_cta_url && project.primary_cta_label && (
                      <a
                        href={project.primary_cta_url}
                        className="btn-view-project"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.primary_cta_label}{" "}
                        <i className="bi bi-box-arrow-up-right ms-2"></i>
                      </a>
                    )}
                    {project.secondary_cta_url &&
                      project.secondary_cta_label && (
                        <a
                          href={project.secondary_cta_url}
                          className="btn-next-project"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.secondary_cta_label}{" "}
                          <i className="bi bi-arrow-right"></i>
                        </a>
                      )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
