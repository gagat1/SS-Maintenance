import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WORK_PROCESS, buildWhatsAppUrl } from '../config/business';

export const WorkProcessSection: React.FC = () => {
  const firstRow = WORK_PROCESS.slice(0, 4);
  const secondRow = WORK_PROCESS.slice(4);

  return (
    <section className="border-b border-[#292929] bg-[#090909]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-3">
              PROSES KERJA
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] tracking-[-0.035em] text-[#F5F5F5]">
              SETIAP PERBAIKAN DIMULAI DARI
              <br />
              DIAGNOSIS YANG TEPAT.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            Kami menerapkan alur kerja yang terstruktur untuk memastikan setiap pekerjaan dilakukan
            dengan jelas, terukur, dan sesuai persetujuan pelanggan.
          </p>
        </div>

        {/* Desktop Spacious 2-Row Horizontal Timeline (lg+) */}
        <div className="hidden lg:block space-y-16">
          {/* Row 1: Steps 01 - 04 */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-[19px] left-0 right-0 h-px bg-[#292929]"
            />
            <div className="grid grid-cols-4 gap-8 xl:gap-10">
              {firstRow.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pt-14 pr-2"
                >
                  <div className="absolute top-0 left-0 flex items-center justify-center w-10 h-10 rounded-[6px] border border-[#292929] bg-[#151515] font-mono text-xs font-medium text-[#F97316] tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="font-[var(--font-display)] text-base font-medium tracking-[-0.01em] text-[#F5F5F5]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Row 2: Steps 05 - 07 + Next Action */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-[19px] left-0 right-0 h-px bg-[#292929]"
            />
            <div className="grid grid-cols-4 gap-8 xl:gap-10">
              {secondRow.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: (index + 4) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pt-14 pr-2"
                >
                  <div className="absolute top-0 left-0 flex items-center justify-center w-10 h-10 rounded-[6px] border border-[#292929] bg-[#151515] font-mono text-xs font-medium text-[#F97316] tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="font-[var(--font-display)] text-base font-medium tracking-[-0.01em] text-[#F5F5F5]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.description}
                  </p>
                </motion.div>
              ))}

              {/* 4th Column: Clean Next-Step Anchor */}
              <div className="relative pt-14">
                <div className="absolute top-0 left-0 flex items-center justify-center w-10 h-10 rounded-[6px] border border-[#F97316]/50 bg-[#151515] font-mono text-xs text-[#F97316]">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="font-[var(--font-display)] text-base font-medium tracking-[-0.01em] text-[#F5F5F5]">
                  Mulai Konsultasi
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  Sampaikan kondisi mesin Anda untuk langkah pemeriksaan awal.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'Halo SS Maintenance, saya ingin mengajukan servis dan konsultasi awal mesin espresso.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#F97316] hover:text-[#F5F5F5] transition-colors"
                >
                  <span>Ajukan Servis</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline (< lg) */}
        <div className="lg:hidden relative pl-6 border-l border-[#292929] space-y-8">
          {WORK_PROCESS.map((step) => (
            <div key={step.number} className="relative">
              <span className="font-mono text-xs text-[#F97316] tabular-nums block mb-1">
                {step.number}.
              </span>
              <h3 className="font-[var(--font-display)] text-base font-medium text-[#F5F5F5]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
