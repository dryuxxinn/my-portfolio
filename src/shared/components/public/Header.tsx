"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface HeaderProps {
  blogUrl: string;
  githubUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
}

export default function Header({
  blogUrl,
  githubUrl,
  instagramUrl,
  linkedinUrl,
}: HeaderProps) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (mobileNavOpen) {
      document.body.classList.add("mobile-nav-active");
    } else {
      document.body.classList.remove("mobile-nav-active");
    }
    return () => {
      document.body.classList.remove("mobile-nav-active");
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isProject = pathname === "/project" || pathname.startsWith("/project/");
  const isContact = pathname === "/contact";

  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container position-relative d-flex align-items-center justify-content-between">
        <nav id="navmenu" className="navmenu">
          <ul>
            <li>
              <Link
                href="/"
                className={isHome ? "active" : undefined}
                onClick={() => setMobileNavOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={isAbout ? "active" : undefined}
                onClick={() => setMobileNavOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/project"
                className={isProject ? "active" : undefined}
                onClick={() => setMobileNavOpen(false)}
              >
                Project
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={isContact ? "active" : undefined}
                onClick={() => setMobileNavOpen(false)}
              >
                Contact
              </Link>
            </li>
            <li>
              <a
                href={blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileNavOpen(false)}
              >
                Blog
              </a>
            </li>
          </ul>
          <i
            className={`mobile-nav-toggle d-xl-none bi ${
              mobileNavOpen ? "bi-x" : "bi-list"
            }`}
            onClick={() => setMobileNavOpen((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-label="Toggle navigation"
          ></i>
        </nav>

        <div className="header-social-links">
          <a
            href={githubUrl}
            className="github"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-github"></i>
          </a>
          <a
            href={instagramUrl}
            className="instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-instagram"></i>
          </a>
          <a
            href={linkedinUrl}
            className="linkedin"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
      </div>
    </header>
  );
}
