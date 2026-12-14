'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '~/data/portfolio';
import Button from '@/components/ui/Button';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { hero, stats, contact, social } = portfolioData;
  const [photoError, setPhotoError] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  const initials = hero.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Jam hidup — hanya di client agar hydration tetap konsisten
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const clock = now
    ? now.toLocaleTimeString('id-ID', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : '--:--:--';

  const techStack = [
    { name: 'React / Next.js', icon: 'fab fa-react', color: 'text-sky-400' },
    { name: 'TypeScript', icon: 'fab fa-js', color: 'text-blue-400' },
    { name: 'Tailwind CSS', icon: 'fab fa-css3-alt', color: 'text-cyan-400' },
    { name: 'Node.js', icon: 'fab fa-node-js', color: 'text-emerald-400' },
    { name: 'PostgreSQL', icon: 'fas fa-database', color: 'text-blue-400' },
    { name: 'Docker', icon: 'fab fa-docker', color: 'text-sky-400' },
    { name: 'AWS Cloud', icon: 'fas fa-cloud', color: 'text-amber-400' },
  ];

  const systemRows = [
    { label: 'status', value: 'online & working', live: true },
    { label: 'waktu lokal', value: clock, mono: true },
    { label: 'zona waktu', value: 'UTC+7 · WIB', mono: true },
    { label: 'lokasi', value: contact.location.split('(')[0].trim() },
    { label: 'fokus', value: 'Aplikasi web realtime & design system' },
    { label: 'koordinat', value: '0.95°S · 100.35°E', mono: true },
  ];

  return (
    <section id="home" className="section-shell relative flex min-h-screen items-center bg-background-primary pb-20 pt-28 lg:pt-36">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">

          {/* Kiri — Ringkasan Profil */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="space-y-8 lg:col-span-7 lg:pr-10"
          >
            {/* Foto & Sapaan */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="flex items-center gap-5"
            >
              <div className="relative shrink-0">
                <div className="absolute -inset-1 rounded-full border border-dashed border-accent-primary/40 animate-spin-slower" />
                {hero.photo && !photoError ? (
                  <motion.img
                    src={hero.photo}
                    alt={`Foto profil ${hero.name}`}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
                    onError={() => setPhotoError(true)}
                    className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full border border-border object-cover shadow-sm"
                  />
                ) : (
                  <div className="relative grid h-20 w-20 sm:h-24 sm:w-24 place-items-center rounded-full border border-border bg-background-tertiary font-mono text-2xl sm:text-3xl font-bold text-accent-primary">
                    {initials}
                  </div>
                )}
                <span className="absolute bottom-0.5 right-0.5 h-4 w-4 rounded-full border-2 border-background-primary bg-accent-secondary" />
              </div>

              <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-primary">
                <span className="mr-2 inline-block h-1.5 w-1.5 animate-blink bg-accent-secondary align-middle" />
                {hero.subtitle}
              </div>
            </motion.div>

            {/* Judul Editorial */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              className="space-y-3"
            >
              <h1 className="text-[clamp(2.8rem,6.5vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-text-primary">
                {hero.name}
                <span className="text-accent-primary">.</span>
              </h1>
              <p className="text-lg sm:text-xl font-bold tracking-tight text-text-primary pt-1">
                {hero.title.split('&')[0]}
                {hero.title.includes('&') && (
                  <span className="text-text-secondary font-semibold">
                    &amp; {hero.title.split('&')[1]}
                  </span>
                )}
              </p>
            </motion.div>

            {/* Narasi */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              className="max-w-xl border-l-2 border-accent-primary/40 pl-5 text-base sm:text-lg font-normal leading-relaxed text-text-secondary"
            >
              {hero.description}
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button href="#projects" icon={<i className="fas fa-arrow-right" />}>
                Baca Studi Kasus
              </Button>
              <Button variant="secondary" href="#contact" icon={<i className="fas fa-paper-plane text-xs" />}>
                Hubungi Saya
              </Button>
            </motion.div>

            {/* Metadata & Sosial */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              className="flex flex-wrap items-center justify-between gap-6 border-t border-border pt-5"
            >
              <div className="flex items-center gap-3">
                {social.map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    whileHover={{ y: -2 }}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-background-card text-text-secondary transition-colors hover:border-accent-primary hover:text-accent-primary"
                  >
                    <i className={`${item.icon} text-base`} />
                  </motion.a>
                ))}
              </div>

              <div className="flex items-center gap-6 font-mono text-xs font-semibold text-text-secondary">
                <div>
                  <span className="text-lg font-bold text-text-primary block leading-none">{stats.years}+ Thn</span>
                  <span className="text-[10px] uppercase tracking-widest text-text-muted">Pengalaman</span>
                </div>
                <div className="h-6 w-px bg-border" />
                <div>
                  <span className="text-lg font-bold text-text-primary block leading-none">{stats.projects}+</span>
                  <span className="text-[10px] uppercase tracking-widest text-text-muted">Proyek Selesai</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Kanan — Panel Sistem (Living System) */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative">
              {/* Blueprint Frame */}
              <div className="absolute -inset-2 rounded-[1.4rem] border border-dashed border-accent-primary/25 pointer-events-none" />

              <div className="surface-card relative overflow-hidden rounded-2xl">
                {/* Panel Header */}
                <div className="flex items-center justify-between border-b border-border bg-background-tertiary/60 px-5 py-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-text-primary">
                    <i className="fas fa-satellite-dish text-[10px] text-accent-primary" />
                    ~/system-status
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    live · v3.0
                  </span>
                </div>

                {/* Baris Status Sistem */}
                <div className="divide-y divide-border">
                  {systemRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 px-5 py-3.5"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                        {row.label}
                      </span>
                      <span
                        className={`flex items-center gap-2 text-right text-xs font-medium ${
                          row.mono ? 'font-mono text-text-primary' : 'text-text-secondary'
                        }`}
                      >
                        {row.live ? (
                          <>
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-secondary opacity-70" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-secondary" />
                            </span>
                            <span className="text-accent-secondary font-mono">{row.value}</span>
                          </>
                        ) : (
                          row.value
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Stack Inti */}
                <div className="border-t border-border px-5 py-4">
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                    core stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['TypeScript', 'React', 'Node.js', 'PostgreSQL'].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-background-tertiary/50 px-2.5 py-1 font-mono text-[10px] font-medium text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Panel */}
                <div className="flex items-center justify-between border-t border-border bg-background-tertiary/40 px-5 py-2.5 font-mono text-[10px] text-text-muted">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-primary" />
                    last deploy: 2026-12
                  </span>
                  <span>id · {clock}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Manifest Stack — strip teknologi bergulir (marquee) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-16 border-t border-border pt-8"
        >
          <p className="mb-5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
            Teknologi Utama yang Digunakan
          </p>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="animate-marquee items-center">
              {[techStack, techStack].map((stack, copy) => (
                <div
                  key={copy}
                  aria-hidden={copy > 0}
                  className="flex items-center gap-2.5 pr-2.5"
                >
                  {stack.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex shrink-0 items-center gap-2 rounded-lg border border-border bg-background-card px-3.5 py-2 transition-colors hover:border-accent-primary/50"
                    >
                      <i className={`${tech.icon} ${tech.color} text-sm`} />
                      <span className="font-mono text-[11px] font-medium text-text-secondary">{tech.name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
