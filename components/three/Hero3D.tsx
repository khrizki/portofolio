'use client';

import { lazy, Suspense, useEffect, useState } from 'react';
import { useTheme } from '~/hooks/useTheme';

const HeroSceneImpl = lazy(() => import('./HeroSceneImpl'));

/**
 * Latar 3D global — scene WebGL "Living Sculpture"
 * (pahat partikel yang terus berubah bentuk).
 *
 * - Dirender dari LayoutClient dengan position: fixed, sehingga
 *   tampil di belakang SELURUH halaman: scene tetap diam di posisi
 *   yang sama saat di-scroll (efek background-attachment: fixed)
 *   dan tetap terlihat menembus latar section yang tembus pandang
 *   (section bg-primary transparan; section bg-secondary memakai
 *   color-mix semi-transparan)
 * - Client-only + lazy: three.js tidak masuk bundle awal
 *   (termasuk saat SSR) sehingga waktu muat tetap ringan
 * - Nonaktif untuk prefers-reduced-motion dan layar sangat kecil
 * - pointer-events-none supaya konten tetap bisa diseleksi/di-klik;
 *   parallax tetap jalan lewat listener window
 * - Mask radial menipiskan tepi scene agar menyatu dengan grid
 *   blueprint di latar section
 */
export default function Hero3D() {
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tinyScreen = window.matchMedia('(max-width: 400px)').matches;
    setEnabled(!reducedMotion && !tinyScreen);
    setReady(true);
  }, []);

  if (!ready || !enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 opacity-60 transition-opacity duration-700 sm:opacity-80 lg:opacity-100 [mask-image:radial-gradient(ellipse_78%_72%_at_62%_42%,black_32%,transparent_98%)]">
        <Suspense fallback={null}>
          <HeroSceneImpl theme={theme} />
        </Suspense>
      </div>
    </div>
  );
}
