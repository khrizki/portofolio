import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'dark' | 'light';

/** Titik asal animasi menyebar (biasanya pusat tombol toggle) */
interface ThemeOrigin {
  x: number;
  y: number;
}

/**
 * Struktur minimal ViewTransition — deklarasi global `ViewTransition`
 * bentrok antara lib.dom dan react-router-dom, jadi kita pakai structural
 * type yang kompatibel dengan keduanya.
 */
interface ThemeViewTransition {
  ready: Promise<void>;
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (origin?: ThemeOrigin) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(theme);
  localStorage.setItem('theme', theme);
}

/**
 * Efek "cahaya menyebar": snapshot tema baru terkuak melalui lingkaran
 * clip-path yang mengembang dari titik asal (tombol toggle) sampai
 * menutupi seluruh layar. Diiringi kilat brightness halus agar terasa
 * seperti cahaya, bukan sekadar wipe.
 */

/** Durasi penyebaran (ms) — dipakai lingkaran & kilat agar selalu sinkron */
const SPREAD_DURATION = 1000;

function animateThemeSpread(transition: ThemeViewTransition, origin: ThemeOrigin, nextTheme: Theme) {
  const { x, y } = origin;

  // Radius akhir = jarak terjauh dari titik asal ke sudut layar
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  transition.ready
    .then(() => {
      // Lingkaran cahaya yang mengembang dari tombol
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: SPREAD_DURATION,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );

      // Kilat halus: sedikit lebih terang saat cahaya menyebar,
      // sedikit lebih redup saat kegelapan menyebar, lalu normal.
      document.documentElement.animate(
        {
          filter: [
            nextTheme === 'light' ? 'brightness(1.15)' : 'brightness(0.9)',
            'brightness(1)',
          ],
        },
        {
          duration: SPREAD_DURATION,
          easing: 'ease-out',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {
      // Transitions di-skip (mis. toggle cepat berturut-turut) —
      // tema sudah berganti, tidak perlu animasi.
    });
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Check localStorage or default to dark
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
      // Check system preference
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
      }
    }
    return 'dark';
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = (origin?: ThemeOrigin) => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Fallback: browser tanpa View Transitions API atau user meminta
    // motion minimal → tema berganti instan tanpa animasi.
    if (typeof document.startViewTransition !== 'function' || prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    // Titik asal default (tengah layar) bila pemanggil tidak menyediakan
    const startOrigin: ThemeOrigin = origin ?? {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    const transition = document.startViewTransition(() => {
      // Terapkan tema secara sinkron agar snapshot "new"
      // menangkap tampilan tema yang baru
      flushSync(() => {
        setTheme(nextTheme);
      });
      applyTheme(nextTheme);
    });

    animateThemeSpread(transition, startOrigin, nextTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
