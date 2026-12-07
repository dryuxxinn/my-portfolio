import type { Metadata } from "next";
import { getProfileSettings } from "@/modules/profile/repository";
import ProjectFilterGrid from "@/modules/projects/components/ProjectFilterGrid";
import { getPublishedProjects } from "@/modules/projects/repository";
import "@/styles/project.css";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfileSettings();
  return { title: `Project - ${profile.full_name}` };
}

export default async function ProjectPage() {
  const publishedProjects = await getPublishedProjects();

  return (
    <main className="main" style={{ paddingTop: "120px" }}>
      <link
        href="/assets/vendor/glightbox/css/glightbox.min.css"
        rel="stylesheet"
        precedence="default"
      />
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
          <ProjectFilterGrid projects={publishedProjects} />
        </div>
      </section>
    </main>
  );
}
