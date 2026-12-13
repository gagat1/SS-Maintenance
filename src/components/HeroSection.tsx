import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE, buildWhatsAppUrl } from '../config/business';
import { SafeImage } from './SafeImage';

export const HeroSection: React.FC = () => {
  const serviceWhatsappUrl = buildWhatsAppUrl(
    'Halo SS Maintenance, saya ingin mengajukan servis untuk mesin espresso saya.'
  );

  return (
    <section
      id="home"
      className="relative border-b border-[#292929] bg-[#090909] hairline-grid-bg"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end"
        >
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-5">
              JASA PERAWATAN &amp; PERBAIKAN MESIN ESPRESSO
            </p>
            <h1 className="font-[var(--font-display)] text-[clamp(2.35rem,5.1vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#F5F5F5]">
              MESIN ANDAL,
              <br />
              BISNIS KOPI TETAP BERJALAN.
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end space-y-4">
            <p className="text-base leading-relaxed text-[#F5F5F5]">
              Kami membantu menjaga performa mesin espresso melalui perawatan berkala, pemeriksaan
              menyeluruh, dan solusi perbaikan yang tepat.
            </p>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              Dukung kelancaran operasional bisnis kopi Anda dengan penanganan teknis yang
              mengutamakan ketelitian, transparansi, dan keandalan.
            </p>
          </div>
        </motion.div>

        {/* Action Row & Technical Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 pt-8 border-t border-[#292929] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={serviceWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[6px] bg-[#F97316] text-[#090909] font-mono text-xs font-semibold uppercase tracking-[0.06em] hover:bg-[#ea680c] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Ajukan Servis</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[6px] border border-[#292929] bg-[#151515] text-[#F5F5F5] font-mono text-xs uppercase tracking-[0.06em] hover:border-[#737373] hover:bg-[#1C1C1C] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Lihat Layanan</span>
              <ArrowDownRight className="w-4 h-4 text-[#A1A1AA]" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.07em] text-[#A1A1AA]">
            <span>Preventive Maintenance</span>
            <span className="text-[#737373]" aria-hidden="true">
              ·
            </span>
            <span>Corrective Maintenance</span>
            <span className="text-[#737373]" aria-hidden="true">
              ·
            </span>
            <span>Troubleshooting</span>
          </div>
        </motion.div>

        {/* Cinematic Framed Workshop Visual */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-[6px] border border-[#292929] bg-[#101010] overflow-hidden"
        >
          <div className="relative aspect-[3/2] sm:aspect-[16/10] w-full overflow-hidden">
            <SafeImage
              src={HERO_IMAGE}
              alt="Komponen sistem hidrolik dan solenoid mesin espresso di ruang kerja teknis SS Maintenance"
              fallbackTitle="Bengkel Teknis Mesin Espresso SS Maintenance"
              className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/25 to-[#090909]/35"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#F5F5F5]">
                JAGA PERFORMA. MAKSIMALKAN KUALITAS. · WONOSOBO, JAWA TENGAH
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#A1A1AA]">
                MEKANIS · HYDRAULIC SYSTEM · ELEKTRIKAL &amp; PCB
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
