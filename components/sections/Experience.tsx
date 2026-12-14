'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';

export default function Experience() {
  const { experience } = portfolioData;
  const timelineRef = useRef<HTMLDivElement>(null);

  // Garis progres timeline — terisi halus mengikuti scroll
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.85', 'end 0.6'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  if (!experience || experience.length === 0) return null;

  return (
    <section id="experience" className="section-shell relative py-28 bg-background-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">

          {/* Kiri — Ringkasan (sticky) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-5"
              >
                <div className="eyebrow">
                  <i className="fas fa-code-commit text-[10px]" />
                  <span>Changelog</span>
                </div>

                <motion.h2
                  initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="section-heading"
                >
                  Catatan <span className="gradient-text">Rilis</span> Karir
                </motion.h2>

                <p className="section-copy">
                  Perjalanan profesional versi demi versi — setiap entri berarti peningkatan tanggung jawab, cakupan sistem, dan dampak terhadap bisnis.
                </p>

                <div className="rounded-xl border border-dashed border-border bg-background-card/60 p-4 font-mono text-[11px] leading-relaxed text-text-muted">
                  <div className="mb-1 uppercase tracking-[0.14em] text-accent-primary">releases</div>
                  {experience.map((item) => (
                    <div key={item.period} className="flex justify-between gap-3 py-0.5">
                      <span className="text-text-secondary">{item.role.split(' ')[0].toLowerCase()}</span>
                      <span>{item.period}</span>
                    </div>
                  ))}
                  <div className="mt-1 flex justify-between border-t border-border pt-2 text-accent-secondary">
                    <span>status</span>
                    <span>stable · maintained</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Kanan — Entri Changelog */}
          <div ref={timelineRef} className="relative lg:col-span-8">
            {/* Garis aturan vertikal — track statis + progres scroll */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent-primary via-accent-tertiary to-accent-primary/20"
            />

            <div className="space-y-8">
              {experience.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="relative pl-10"
                >
                  {/* Penanda commit */}
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="absolute left-0 top-2 grid h-[15px] w-[15px] place-items-center rounded-full border-2 border-accent-primary bg-background-primary shadow-[0_0_12px_rgba(59,130,246,0.35)]"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent-primary" />
                  </motion.span>

                  <div className="surface-card group rounded-2xl p-6 sm:p-7">
                    {/* Baris meta ala git log */}
                    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-accent-primary/30 bg-accent-primary/10 px-2.5 py-1 font-semibold text-accent-primary">
                        <i className="fas fa-tag text-[9px]" />
                        {item.period}
                      </span>
                      <span className="text-text-muted">
                        feat: {item.role.toLowerCase()}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-[-0.02em] text-text-primary group-hover:text-accent-primary transition-colors">
                      {item.role}
                    </h3>

                    <div className="mt-1.5 mb-4 flex items-center gap-2 font-mono text-xs font-medium text-text-secondary">
                      <i className="fas fa-building text-[10px] text-accent-tertiary" />
                      <span>@ {item.company}</span>
                    </div>

                    <p className="border-l-2 border-border pl-4 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-background-tertiary/50 px-2.5 py-1 font-mono text-[10px] font-medium text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
