import ProjectsManager from "@/modules/projects/components/ProjectsManager";
import { getAllProjectsAdmin } from "@/modules/projects/repository";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await getAllProjectsAdmin();

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold text-white mb-1">Projects</h2>
        <p className="text-secondary mb-0">
          Kelola daftar project di Home (Featured), halaman /project, dan
          halaman detail /project/[slug].
        </p>
      </div>
      <ProjectsManager projects={projects} />
    </div>
  );
}
