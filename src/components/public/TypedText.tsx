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

export default function TypedText({ items }: TypedTextProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!spanRef.current || items.length === 0) return;

    let instance: { destroy: () => void } | null = null;
    let pollCount = 0;

    const mountTyped = () => {
      if (window.Typed && spanRef.current) {
        instance = new window.Typed(spanRef.current, {
          strings: items,
          loop: true,
          typeSpeed: 100,
          backSpeed: 50,
          backDelay: 2000,
        });
        return true;
      }
      return false;
    };

    let timer: ReturnType<typeof setInterval> | null = null;
    if (!mountTyped()) {
      timer = setInterval(() => {
        pollCount += 1;
        if (mountTyped() || pollCount > 40) {
          if (timer) clearInterval(timer);
        }
      }, 100);
    }

    return () => {
      if (timer) clearInterval(timer);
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
