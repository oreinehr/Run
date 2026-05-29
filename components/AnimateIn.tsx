"use client";

import { useEffect, useRef, useState } from "react";

type Direction = "up" | "left" | "right" | "fade";

interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: Direction;
  threshold?: number;
}

export default function AnimateIn({
  children,
  className = "",
  delay = 0,
  from = "up",
  threshold = 0.12,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const hiddenClass = {
    up:    "opacity-0 translate-y-12",
    left:  "opacity-0 -translate-x-12",
    right: "opacity-0 translate-x-12",
    fade:  "opacity-0",
  }[from];

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-x-0 translate-y-0" : hiddenClass
      } ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
