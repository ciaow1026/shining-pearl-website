"use client";

import React, { useEffect, useRef, useState } from "react";

export default function ScrollAnimation({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.unobserve(el); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className + " " + (inView ? "animate-fade-in-up" : "opacity-0")}
      style={{ animationDelay: delay + "ms" }}
    >
      {children}
    </div>
  );
}
