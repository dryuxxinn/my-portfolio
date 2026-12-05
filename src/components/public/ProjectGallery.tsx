"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    Swiper?: new (
      el: Element,
      options: Record<string, unknown>
    ) => { destroy?: (deleteInstance?: boolean, cleanStyles?: boolean) => void };
  }
}

interface ProjectGalleryProps {
  title: string;
  galleryUrls: string[];
  thumbnailGridUrls?: string[];
  techStack: string[];
}

export default function ProjectGallery({
  title,
  galleryUrls,
  thumbnailGridUrls,
  techStack,
}: ProjectGalleryProps) {
  const swiperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!swiperRef.current || galleryUrls.length === 0) return;

    let instance: {
      destroy?: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
    } | null = null;
    let pollCount = 0;

    const mountSwiper = () => {
      if (window.Swiper && swiperRef.current) {
        const nextEl = swiperRef.current.querySelector(".swiper-button-next");
        const prevEl = swiperRef.current.querySelector(".swiper-button-prev");
        instance = new window.Swiper(swiperRef.current, {
          loop: galleryUrls.length > 1,
          speed: 800,
          autoplay: { delay: 5000 },
          slidesPerView: 1,
          navigation: {
            nextEl,
            prevEl,
          },
        });
        return true;
      }
      return false;
    };

    let timer: ReturnType<typeof setInterval> | null = null;
    if (!mountSwiper()) {
      timer = setInterval(() => {
        pollCount += 1;
        if (mountSwiper() || pollCount > 40) {
          if (timer) clearInterval(timer);
        }
      }, 100);
    }

    return () => {
      if (timer) clearInterval(timer);
      if (instance?.destroy) instance.destroy(true, true);
    };
  }, [galleryUrls]);

  const thumbs = thumbnailGridUrls && thumbnailGridUrls.length > 0
    ? thumbnailGridUrls
    : galleryUrls;
  const colClass = thumbs.length >= 4 ? "col-3" : "col-4";

  return (
    <div className="portfolio-details-media">
      <div className="main-image mb-4">
        <div
          ref={swiperRef}
          className="portfolio-details-slider swiper init-swiper"
        >
          <div className="swiper-wrapper">
            {galleryUrls.map((url, idx) => (
              <div className="swiper-slide" key={`${url}-${idx}`}>
                <img
                  src={url}
                  alt={`${title} Preview ${idx + 1}`}
                  className="img-fluid w-100"
                />
              </div>
            ))}
          </div>
          <div className="swiper-button-prev" style={{ color: "#00f2fe" }}></div>
          <div className="swiper-button-next" style={{ color: "#00f2fe" }}></div>
        </div>
      </div>

      <div className="thumbnail-grid">
        <div className="row g-3">
          {thumbs.map((url, idx) => (
            <div className={colClass} key={`thumb-${url}-${idx}`}>
              <a href={url} className="glightbox">
                <img src={url} alt="" className="img-fluid" />
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="tech-stack-badges">
        {techStack.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}
