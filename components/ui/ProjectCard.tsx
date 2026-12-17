'use client';

import { useMemo, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const categoryLabel: Record<Project['category'], string> = {
  web: 'Web Platform',
  mobile: 'Mobile Product',
  ui: 'Design System',
};

const categoryAccent: Record<Project['category'], string> = {
  web: 'text-sky-400 border-sky-400/30 bg-sky-400/10',
  mobile: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  ui: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
};

const caseBlocks = [
  { key: 'problem', label: 'Masalah', icon: 'fas fa-circle-exclamation' },
  { key: 'solution', label: 'Solusi', icon: 'fas fa-wrench' },
  { key: 'impact', label: 'Dampak', icon: 'fas fa-arrow-trend-up' },
] as const;

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [snippetOpen, setSnippetOpen] = useState(false);

  /* Efek tilt 3D — hanya aktif pada perangkat dengan pointer presisi
     dan saat pengguna tidak meminta motion minimal. */
  const tiltEnabled = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [5.5, -5.5]), {
    stiffness: 320,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-5.5, 5.5]), {
    stiffness: 320,
    damping: 26,
  });

  const glareX = useTransform(pointerX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(pointerY, [0, 1], ['0%', '100%']);
  const glare = useMotionTemplate`radial-gradient(460px circle at ${glareX} ${glareY}, color-mix(in srgb, var(--accent-tertiary) 13%, transparent), transparent 65%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!tiltEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const links = [
    project.links.live && { href: project.links.live, icon: 'fas fa-arrow-up-right-from-square', label: 'Live' },
    project.links.github && { href: project.links.github, icon: 'fab fa-github', label: 'Source' },
    project.links.behance && { href: project.links.behance, icon: 'fab fa-behance', label: 'Case study' },
  ].filter(Boolean) as { href: string; icon: string; label: string }[];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index, 2) * 0.08 }}
      onMouseEnter={() => setSnippetOpen(true)}
      onMouseLeave={() => {
        setSnippetOpen(false);
        handleMouseLeave();
      }}
      onMouseMove={handleMouseMove}
      style={tiltEnabled ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
      className="surface-card group relative flex h-full flex-col overflow-hidden rounded-2xl"
      data-category={project.category}
    >
      {/* Zonah Blueprint — hover menampilkan snippet arsitektur */}
      <div className="relative h-36 overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-background-tertiary/50" />
        <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:20px_20px]" />

        {/* Skema default: nomor + ikon kategori */}
        <div className="absolute inset-0 flex items-center justify-center gap-5">
          <span className="font-mono text-4xl font-bold text-text-muted/50 select-none">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="grid h-14 w-14 place-items-center rounded-xl border border-dashed border-accent-primary/40 bg-background-card/70 text-xl text-accent-primary backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <i className={project.icon} />
          </span>
        </div>

        {/* Snippet arsitektur — muncul saat hover */}
        {project.snippet && (
          <motion.div
            initial={false}
            animate={{ opacity: snippetOpen ? 1 : 0, y: snippetOpen ? 0 : 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute inset-0 flex items-center bg-slate-950/85 px-6 backdrop-blur-sm"
          >
            <div className="w-full">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-tertiary">
                architecture.config
              </div>
              <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-300">
                {project.snippet}
              </pre>
            </div>
          </motion.div>
        )}

        {/* Meta: kategori + tahun */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${categoryAccent[project.category]}`}>
            {categoryLabel[project.category]}
          </span>
          <span className="rounded-md border border-border bg-background-card/80 px-2.5 py-1 font-mono text-[10px] font-medium text-text-secondary backdrop-blur-sm">
            {project.year}
          </span>
        </div>
      </div>

      {/* Isi Studi Kasus */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-primary">
            Studi Kasus
          </span>
          <span className="h-px flex-1 bg-border" />
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-bold text-text-secondary transition-colors hover:bg-accent-primary/10 hover:text-accent-primary"
              aria-label={`${link.label}: ${project.title}`}
            >
              <i className={`${link.icon} text-xs`} />
              {link.label}
            </a>
          ))}
        </div>

        <h3 className="text-xl font-bold tracking-[-0.02em] text-text-primary">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        {/* Masalah -> Solusi -> Dampak */}
        <div className="mt-5 space-y-4 border-t border-border pt-5">
          {caseBlocks.map((block, blockIndex) => {
            const content = project[block.key];
            if (!content) return null;
            return (
              <div key={block.key} className="flex gap-4">
                <div className="flex w-20 shrink-0 flex-col items-start gap-1.5">
                  <span className="font-mono text-[10px] font-semibold text-text-muted">
                    {String(blockIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-primary">
                    <i className={`${block.icon} text-[9px]`} />
                    {block.label}
                  </span>
                </div>
                <p className="flex-1 border-l border-border pl-4 text-sm leading-relaxed text-text-secondary">
                  {content}
                </p>
              </div>
            );
          })}
        </div>

        {/* Metrik dampak */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <span className="block font-mono text-lg font-bold text-accent-primary">
                  {metric.value}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] leading-tight text-text-muted">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tag teknologi */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-background-tertiary/50 px-2.5 py-1 font-mono text-[10px] font-medium text-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Kilau cahaya 3D mengikuti kursor */}
      {tiltEnabled && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ backgroundImage: glare }}
        />
      )}
    </motion.article>
  );
}
