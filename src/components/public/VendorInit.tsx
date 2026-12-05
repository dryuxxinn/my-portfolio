"use client";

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

    const scrollTopEl = document.querySelector("#scroll-top");
    const handleScrollTopClick = (e: Event) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    scrollTopEl?.addEventListener("click", handleScrollTopClick);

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
      scrollTopEl?.removeEventListener("click", handleScrollTopClick);
      if (timer) clearInterval(timer);
      if (lightboxInstance?.destroy) {
        lightboxInstance.destroy();
      }
    };
  }, [pathname]);

  return null;
}
