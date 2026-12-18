'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { useCounter } from '@/hooks/useGSAP';
import Button from '@/components/ui/Button';

export default function About() {
  const { about, hero, stats } = portfolioData;
  const [photoError, setPhotoError] = useState(false);
  const years = useCounter(stats.years);
  const projects = useCounter(stats.projects);
  const clients = useCounter(stats.clients);

  return (
    <section id="about" className="section-shell relative py-28 bg-[color-mix(in_srgb,var(--bg-secondary)_75%,transparent)]">
      {/* Background Lighting & FX */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/3 -left-20 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-center space-y-4 text-center sm:mb-20"
        >
          {/* Badge */}
          <div className="eyebrow">
            <i className="fas fa-user-circle text-xs text-accent-primary" />
            <span>Biography</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="section-heading"
          >
            Tentang <span className="gradient-text">Saya</span>
          </motion.h2>

          <p className="section-copy max-w-2xl">
            Mengenal lebih dekat latar belakang, passion, dan pengalaman saya dalam mengembangkan perangkat lunak berkualitas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Morphing Avatar & Interactive Badges (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              
              {/* Morphing Background Aura */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-400 opacity-30 blur-xl"
                animate={{
                  borderRadius: [
                    '30% 70% 70% 30% / 30% 30% 70% 70%',
                    '70% 30% 30% 70% / 70% 70% 30% 30%',
                    '30% 70% 70% 30% / 30% 30% 70% 70%',
                  ],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Glass Card Container */}
              <div className="surface-card group relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-3xl shadow-2xl backdrop-blur-xl">
                {hero.photo && !photoError ? (
                  <>
                    {/* Profile Photo */}
                    <img
                      src={hero.photo}
                      alt={`Foto profil ${hero.name}`}
                      onError={() => setPhotoError(true)}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent" />

                    {/* Name & Role */}
                    <div className="relative mt-auto w-full p-6 text-center">
                      <span className="font-bold text-lg block text-white drop-shadow-lg">
                        {hero.name}
                      </span>
                      <span className="text-xs font-mono text-white/75">
                        {about.role}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="p-6">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-accent-primary/10 border border-dashed border-accent-primary/40 flex items-center justify-center text-accent-primary text-5xl sm:text-6xl mb-4 group-hover:scale-110 transition-transform duration-500">
                      <i className="fas fa-terminal" />
                    </div>

                    <div className="text-center">
                      <span className="text-text-primary font-bold text-lg block">
                        {portfolioData.hero.name}
                      </span>
                      <span className="text-text-muted text-xs font-mono">
                        {about.role}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Badge 1 - Left Top */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 px-3.5 py-2 rounded-xl bg-background-card/90 border border-border shadow-sm backdrop-blur-md flex items-center gap-2 text-xs font-medium text-accent-tertiary font-mono"
              >
                <i className="fas fa-code text-accent-tertiary" />
                <span>Clean Code</span>
              </motion.div>

              {/* Floating Badge 2 - Right Bottom */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -right-4 px-3.5 py-2 rounded-xl bg-background-card/90 border border-white/10 shadow-lg backdrop-blur-md flex items-center gap-2 text-xs font-medium text-emerald-300"
              >
                <i className="fas fa-lightbulb text-emerald-400" />
                <span>Problem Solver</span>
              </motion.div>

            </div>
          </motion.div>

          {/* Right: Content & Stats (7 Cols) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-text-primary leading-snug">
                {about.role}
              </h3>

              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-text-secondary text-base leading-relaxed font-normal"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Glass Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="grid grid-cols-3 gap-3 sm:gap-6 py-2"
            >
              {/* Stat Item 1 */}
              <div className="surface-card rounded-2xl p-4 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary hover:shadow-glow">
                <span
                  ref={years.elementRef}
                  className="block text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono text-accent-primary"
                >
                  {years.count}+
                </span>
                <span className="block text-text-muted text-xs sm:text-sm mt-1 font-medium">
                  Tahun Pengalaman
                </span>
              </div>

              {/* Stat Item 2 */}
              <div className="surface-card rounded-2xl p-4 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary hover:shadow-glow">
                <span
                  ref={projects.elementRef}
                  className="block text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono text-accent-primary"
                >
                  {projects.count}+
                </span>
                <span className="block text-text-muted text-xs sm:text-sm mt-1 font-medium">
                  Proyek Selesai
                </span>
              </div>

              {/* Stat Item 3 */}
              <div className="surface-card rounded-2xl p-4 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary hover:shadow-glow">
                <span
                  ref={clients.elementRef}
                  className="block text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono text-accent-primary"
                >
                  {clients.count}+
                </span>
                <span className="block text-text-muted text-xs sm:text-sm mt-1 font-medium">
                  Klien Puas
                </span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              {/* <Button
                variant="outline"
                icon={<i className="fas fa-download transition-transform group-hover:translate-y-0.5" />}
                className="shadow-sm hover:border-accent-primary/50 hover:bg-accent-primary/10"
              >
                Download CV
              </Button> */}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
