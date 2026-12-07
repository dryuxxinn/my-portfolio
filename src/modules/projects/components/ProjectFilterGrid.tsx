"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ProjectItem } from "@/modules/projects/types";

export default function ProjectFilterGrid({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category_badge).filter(Boolean))
    );
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCategory =
        selectedCategory === "All" || p.category_badge === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.short_title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tech_stack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, selectedCategory, search]);

  return (
    <>
      <div className="project-filter-bar mb-4" data-aos="fade-up" data-aos-delay="150">
        <div className="project-filter-chips">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`project-filter-chip${
                selectedCategory === cat ? " active" : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="project-search-box">
          <i className="bi bi-search"></i>
          <input
            type="search"
            placeholder="Cari project atau tech stack..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari project"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-5 text-secondary">
          <p className="mb-2">Tidak ada project yang cocok dengan filter tersebut.</p>
          <button
            type="button"
            className="project-filter-chip active"
            onClick={() => {
              setSelectedCategory("All");
              setSearch("");
            }}
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div
          className="row gy-4 isotope-container"
          data-aos="fade-up"
          data-aos-delay="250"
        >
          {filtered.map((project) => (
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
                    loading="lazy"
                    decoding="async"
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
      )}
    </>
  );
}
