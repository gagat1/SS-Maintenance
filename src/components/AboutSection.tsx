import React from 'react';
import { motion } from 'motion/react';
import { ABOUT_IMAGE, ABOUT_PRINCIPLES } from '../config/business';
import { SafeImage } from './SafeImage';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-b border-[#292929] bg-[#101010]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Editorial Narrative + 4 Prinsip Kerja */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-3">
                TENTANG KAMI
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] tracking-[-0.035em] text-[#F5F5F5]">
                LEBIH DARI SEKADAR MEMPERBAIKI,
                <br />
                KAMI MENJAGA PERFORMA.
              </h2>

              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#A1A1AA] max-w-2xl">
                <p>
                  SS Maintenance merupakan layanan teknis yang berfokus pada perawatan dan
                  perbaikan mesin espresso komersial.
                </p>
                <p>
                  Kami memahami bahwa mesin espresso merupakan salah satu aset penting dalam
                  operasional bisnis kopi. Gangguan pada mesin dapat memengaruhi kualitas hasil
                  seduhan, produktivitas, dan kelancaran pelayanan kepada pelanggan.
                </p>
                <p className="text-[#F5F5F5]">
                  Karena itu, kami tidak hanya berfokus pada perbaikan kerusakan, tetapi juga
                  melakukan pemeriksaan, analisis, dan identifikasi akar permasalahan untuk
                  menentukan solusi yang tepat.
                </p>
              </div>
            </div>

            {/* Empat Prinsip Kerja */}
            <div className="mt-10 pt-8 border-t border-[#292929] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {ABOUT_PRINCIPLES.map((principle) => (
                <div key={principle.number} className="space-y-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#F97316] tabular-nums">
                      {principle.number}.
                    </span>
                    <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-[#F5F5F5] font-medium">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">{principle.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Full-height Workshop Photography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col rounded-[6px] border border-[#292929] bg-[#151515] overflow-hidden"
          >
            <div className="relative flex-1 min-h-[380px] lg:min-h-full bg-[#101010]">
              <SafeImage
                src={ABOUT_IMAGE}
                alt="Teknisi SS Maintenance memeriksa dan menyetel komponen mesin espresso komersial"
                fallbackTitle="Pemeriksaan & Penyetelan Mesin"
                className="h-full w-full object-cover object-top brightness-95 contrast-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-[#090909]/25"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 border-t border-[#292929]/70 bg-[#090909]/75 backdrop-blur-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#A1A1AA]">
                  PEMERIKSAAN SISTEMATIS · MEKANIS &amp; KELISTRIKAN
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
