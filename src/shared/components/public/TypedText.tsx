"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    Typed?: new (
      el: Element,
      options: {
        strings: string[];
        loop: boolean;
        typeSpeed: number;
        backSpeed: number;
        backDelay: number;
      }
    ) => { destroy: () => void };
  }
}

interface TypedTextProps {
  items: string[];
}

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`
    );
    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.addEventListener(
      "load",
      () => {
        script.dataset.loaded = "true";
        resolve();
      },
      { once: true }
    );
    script.addEventListener("error", () => reject(), { once: true });
    document.body.appendChild(script);
  });
}

export default function TypedText({ items }: TypedTextProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!spanRef.current || items.length === 0) return;

    let cancelled = false;
    let instance: { destroy: () => void } | null = null;

    const mount = async () => {
      if (!window.Typed) {
        await loadScriptOnce("/assets/vendor/typed.js/typed.umd.js").catch(
          () => {}
        );
      }
      if (!cancelled && window.Typed && spanRef.current) {
        instance = new window.Typed(spanRef.current, {
          strings: items,
          loop: true,
          typeSpeed: 100,
          backSpeed: 50,
          backDelay: 2000,
        });
      }
    };

    mount();

    return () => {
      cancelled = true;
      if (instance) instance.destroy();
    };
  }, [items]);

  return (
    <span
      ref={spanRef}
      className="typed text-gradient-cyan"
      data-typed-items={items.join(", ")}
    ></span>
  );
}
