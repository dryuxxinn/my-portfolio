import type { Metadata } from "next";
import Script from "next/script";
import { getProfileSettings } from "@/modules/profile/repository";
import { getPublishedProjects } from "@/modules/projects/repository";
import { getFullResumeData } from "@/modules/resume/repository";
import TerminalOverlay from "@/modules/terminal/components/TerminalOverlay";
import Footer from "@/shared/components/public/Footer";
import Header from "@/shared/components/public/Header";
import VendorInit from "@/shared/components/public/VendorInit";
import "@/styles/terminal.css";
import "@/styles/footer.css";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfileSettings();
  const title =
    profile.seo_title?.trim() ||
    `${profile.full_name} - ${profile.typed_roles[0] ?? "Cyber Security Network Engineer"}`;
  const description = profile.seo_description?.trim() || profile.hero_bio;

  return {
    title,
    description,
    keywords: [
      "Portfolio Network Administrator",
      "Cyber Security Engineer",
      "Network Engineer",
      profile.full_name,
    ],
  };
}

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [profile, resume, projects] = await Promise.all([
    getProfileSettings(),
    getFullResumeData(),
    getPublishedProjects(),
  ]);

  return (
    <>
      <link
        href="/assets/vendor/aos/aos.css"
        rel="stylesheet"
        precedence="default"
      />
      <div className="bg-glow orb-1"></div>
      <div className="bg-glow orb-2"></div>

      <Header
        blogUrl={profile.blog_url}
        githubUrl={profile.github_url}
        instagramUrl={profile.instagram_url}
        linkedinUrl={profile.linkedin_url}
      />

      {children}

      <Footer
        fullName={profile.full_name}
        heroBio={profile.hero_bio}
        email={profile.email}
        location={profile.location}
        whatsappNumber={profile.whatsapp_number}
        whatsappDisplay={profile.whatsapp_display}
        cvPdfUrl={profile.cv_pdf_url}
        blogUrl={profile.blog_url}
        githubUrl={profile.github_url}
        linkedinUrl={profile.linkedin_url}
        instagramUrl={profile.instagram_url}
        footerEyebrow={profile.footer_eyebrow}
        timezone={profile.timezone}
        footerNote={profile.footer_note}
      />

      <TerminalOverlay
        data={{
          profile: {
            full_name: profile.full_name,
            brand_logo: profile.brand_logo,
            typed_roles: profile.typed_roles,
            hero_bio: profile.hero_bio,
            cv_pdf_url: profile.cv_pdf_url,
            location: profile.location,
            whatsapp_display: profile.whatsapp_display,
            email: profile.email,
            github_url: profile.github_url,
            linkedin_url: profile.linkedin_url,
            instagram_url: profile.instagram_url,
            blog_url: profile.blog_url,
            terminal_prompt: profile.terminal_prompt,
          },
          experiences: resume.experiences.map((e) => ({
            role: e.role,
            company: e.company,
            period: e.period,
            short_summary: e.short_summary,
          })),
          educations: resume.educations.map((e) => ({
            institution: e.institution,
            major: e.major,
            period: e.period,
          })),
          skills: resume.skills.map((s) => ({ description: s.description })),
          tools: resume.tools.map((t) => ({ name: t.name })),
          projects: projects.map((p) => ({
            slug: p.slug,
            short_title: p.short_title,
            category_badge: p.category_badge,
          })),
        }}
      />

      <a
        href="#"
        id="scroll-top"
        className="scroll-top d-flex align-items-center justify-content-center"
        aria-label="Scroll to top"
      >
        <i className="bi bi-arrow-up-short"></i>
      </a>

      <VendorInit />
      <Script src="/assets/vendor/aos/aos.js" strategy="afterInteractive" />
      <Script
        src="/assets/vendor/glightbox/js/glightbox.min.js"
        strategy="lazyOnload"
      />
    </>
  );
}
