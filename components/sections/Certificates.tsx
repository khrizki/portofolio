'use client';

import { motion } from 'framer-motion';
import { certificatesData } from '@/data/portfolio';
import { Certificate } from '@/types';

interface CertificateCardProps {
  certificate: Certificate;
  index: number;
}

function CertificateCard({ certificate, index }: CertificateCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className="surface-card group relative flex h-full flex-col overflow-hidden rounded-[1.45rem] border border-white/10 backdrop-blur-xl transition-all duration-500 hover:border-accent-primary/60 hover:shadow-glow"
    >
      {/* Header Visual */}
      <div className="relative h-44 overflow-hidden border-b border-white/10">
        {certificate.image ? (
          <img
            src={certificate.image}
            alt={`Sertifikat ${certificate.title}`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/25 via-sky-500/15 to-emerald-400/10" />
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.14)_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-blue-400/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="grid h-20 w-20 place-items-center rounded-3xl border border-dashed border-accent-primary/40 bg-gradient-to-br from-blue-400/20 to-cyan-300/15 text-accent-primary shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <i className={`${certificate.icon} text-3xl`} />
              </div>
            </div>
          </>
        )}

        {/* Period Badge */}
        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/85 backdrop-blur-sm">
          <i className="far fa-calendar-alt text-[10px]" />
          <span>{certificate.period}</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[.16em] text-accent-secondary">
            Sertifikasi
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-text-primary group-hover:text-accent-primary transition-colors">
          {certificate.title}
        </h3>

        <div className="mt-2 space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
            <i className="fas fa-building text-[10px] text-accent-tertiary" />
            <span>{certificate.issuer}</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
            <i className="fas fa-book-open text-[10px] text-accent-primary" />
            <span>{certificate.program}</span>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-text-secondary">
          {certificate.description}
        </p>

        {/* Skill Badges */}
        <div className="mt-5 flex flex-wrap gap-2">
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-white/10 bg-background-tertiary/60 px-2.5 py-1 text-[10px] font-bold text-text-muted"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Credential Link */}
        {certificate.credentialUrl && (
          <div className="mt-6 flex items-center border-t border-white/10 pt-4">
              <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-bold text-text-secondary transition-colors hover:text-accent-primary"
              aria-label={`Lihat kredensial: ${certificate.title}`}
            >
              <i className="fas fa-arrow-up-right-from-square text-xs" />
              Lihat Kredensial
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Certificates() {
  if (!certificatesData || certificatesData.length === 0) return null;

  return (
    <section id="certificates" className="section-shell relative py-28 bg-background-primary overflow-hidden">
      {/* Background FX */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px]" />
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
          <div className="eyebrow">
            <i className="fas fa-certificate text-xs text-amber-400" />
            <span>Recognitions</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="section-heading"
          >
            Sertifikat &amp; <span className="gradient-text">Kredensial</span>
          </motion.h2>

          <p className="section-copy max-w-2xl">
            Bukti kompetensi dan dedikasi saya dalam terus belajar melalui program sertifikasi resmi dan pelatihan industri.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
          {certificatesData.map((certificate, index) => (
            <CertificateCard key={certificate.title} certificate={certificate} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
