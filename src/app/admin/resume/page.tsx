import ResumeManager from "@/modules/resume/components/ResumeManager";
import {
  getExpertisePillars,
  getFullResumeData,
} from "@/modules/resume/repository";

export const dynamic = "force-dynamic";

export default async function AdminResumePage() {
  const [{ experiences, educations, skills, tools }, expertisePillars] =
    await Promise.all([getFullResumeData(), getExpertisePillars()]);

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold text-white mb-1">Resume, Tools, &amp; Expertise</h2>
        <p className="text-secondary mb-0">
          Kelola Experience, Education, Core Skills, Tools &amp; Tech Stack, dan
          Core Expertise (4 Pilar Home).
        </p>
      </div>
      <ResumeManager
        experiences={experiences}
        educations={educations}
        skills={skills}
        tools={tools}
        expertisePillars={expertisePillars}
      />
    </div>
  );
}
