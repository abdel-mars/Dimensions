"use client";

import { useEffect, useRef, useState, type HTMLAttributes } from "react";

/**
 * Keeps heavy canvases out of the initial render. The empty container keeps
 * the same footprint as the final canvas, so nothing jumps on scroll.
 */
export function LazyMount({
  children,
  rootMargin = "300px",
  ...rest
}: HTMLAttributes<HTMLDivElement> & { rootMargin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} {...rest}>
      {visible ? children : null}
    </div>
  );
}
