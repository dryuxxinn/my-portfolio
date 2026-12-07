"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    AOS?: {
      init: (options?: Record<string, unknown>) => void;
      refresh: () => void;
      refreshHard?: () => void;
    };
    GLightbox?: (options?: Record<string, unknown>) => { destroy?: () => void };
  }
}

function getBodyClass(pathname: string): string {
  if (pathname === "/") return "index-page";
  if (pathname === "/about") return "about-page";
  if (pathname === "/project") return "portfolio-page";
  if (pathname.startsWith("/project/")) return "portfolio-details-page";
  if (pathname === "/contact") return "contact-page";
  return "index-page";
}

export default function VendorInit() {
  const pathname = usePathname();

  // Initialize Lenis smooth scrolling once for public pages
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const scrollTopEl = document.querySelector("#scroll-top");
    const handleScrollTopClick = (e: Event) => {
      e.preventDefault();
      lenis.scrollTo(0, { duration: 1.1 });
    };
    scrollTopEl?.addEventListener("click", handleScrollTopClick);

    return () => {
      cancelAnimationFrame(rafId);
      scrollTopEl?.removeEventListener("click", handleScrollTopClick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const body = document.body;
    const isScrolled = body.classList.contains("scrolled");
    body.className = `${getBodyClass(pathname)}${isScrolled ? " scrolled" : ""}`;

    const handleScroll = () => {
      const scrollTopEl = document.querySelector("#scroll-top");
      if (window.scrollY > 100) {
        body.classList.add("scrolled");
        scrollTopEl?.classList.add("active");
      } else {
        body.classList.remove("scrolled");
        scrollTopEl?.classList.remove("active");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    let lightboxInstance: { destroy?: () => void } | null = null;
    let pollCount = 0;

    const initVendors = () => {
      let allReady = true;

      if (window.AOS) {
        window.AOS.init({
          duration: 600,
          easing: "ease-in-out",
          once: true,
          mirror: false,
        });
        window.AOS.refresh();
      } else {
        allReady = false;
      }

      if (window.GLightbox) {
        if (lightboxInstance?.destroy) {
          lightboxInstance.destroy();
        }
        lightboxInstance = window.GLightbox({
          selector: ".glightbox",
        });
      } else {
        allReady = false;
      }

      return allReady;
    };

    let timer: ReturnType<typeof setInterval> | null = null;
    if (!initVendors()) {
      timer = setInterval(() => {
        pollCount += 1;
        if (initVendors() || pollCount > 40) {
          if (timer) clearInterval(timer);
        }
      }, 100);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timer) clearInterval(timer);
      if (lightboxInstance?.destroy) {
        lightboxInstance.destroy();
      }
    };
  }, [pathname]);

  return null;
}
