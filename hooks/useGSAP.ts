'use client';

import { useEffect, useRef, useState } from 'react';

// Hook for animating counters (no GSAP dependency)
export function useCounter(end: number, duration = 2000, start = 0) {
  const [count, setCount] = useState(start);
  const [isCounting, setIsCounting] = useState(false);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isCounting) {
            setIsCounting(true);
            const startTime = Date.now();
            const animateCount = () => {
              const elapsed = Date.now() - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easeOutQuart = 1 - Math.pow(1 - progress, 4);
              const current = start + (end - start) * easeOutQuart;

              setCount(Math.floor(current));

              if (progress < 1) {
                requestAnimationFrame(animateCount);
              }
            };
            animateCount();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, start, isCounting]);

  return { count, elementRef, isCounting };
}
