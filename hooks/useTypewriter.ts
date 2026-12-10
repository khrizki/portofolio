'use client';

import { useEffect, useRef } from 'react';

export interface TypewriterOptions {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  backDelay?: number;
  startDelay?: number;
  loop?: boolean;
  showCursor?: boolean;
  cursorChar?: string;
}

export function useTypewriter(options: TypewriterOptions) {
  const elementRef = useRef<HTMLElement>(null);
  const typedRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (!elementRef.current) return;
      const { default: Typed } = await import('typed.js');
      if (cancelled || !elementRef.current) return;

      typedRef.current = new Typed(elementRef.current, {
        strings: options.strings,
        typeSpeed: options.typeSpeed || 50,
        backSpeed: options.backSpeed || 30,
        backDelay: options.backDelay || 2000,
        startDelay: options.startDelay || 500,
        loop: options.loop !== false,
        showCursor: options.showCursor !== false,
        cursorChar: options.cursorChar || '|',
      });
    }

    init();

    return () => {
      cancelled = true;
      typedRef.current?.destroy();
    };
  }, [options.strings, options.typeSpeed, options.backSpeed, options.backDelay, options.startDelay, options.loop, options.showCursor, options.cursorChar]);

  return elementRef;
}
