"use client";

import { useState } from "react";
import type { ProjectAccordionItem } from "@/modules/projects/types";

interface ProjectAccordionProps {
  items: ProjectAccordionItem[];
}

export default function ProjectAccordion({ items }: ProjectAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="accordion project-accordion" id="portfolioAccordion">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div className="accordion-item" key={`${item.title}-${idx}`}>
            <h2 className="accordion-header">
              <button
                className={`accordion-button${isOpen ? "" : " collapsed"}`}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <i className="bi bi-journal-text me-2"></i> {item.title}
              </button>
            </h2>
            <div
              className={`accordion-collapse collapse${isOpen ? " show" : ""}`}
            >
              <div className="accordion-body">
                {item.content.split("\n\n").map((paragraph, pIdx, arr) => (
                  <span key={pIdx}>
                    {paragraph}
                    {pIdx < arr.length - 1 && (
                      <>
                        <br />
                        <br />
                      </>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
