import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ENTRIES,
  type PortfolioCategory,
} from '../config/business';
import { SafeImage } from './SafeImage';

export const PortfolioSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('ALL');

  const visibleEntries =
    selectedCategory === 'ALL'
      ? PORTFOLIO_ENTRIES
      : PORTFOLIO_ENTRIES.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="border-b border-[#292929] bg-[#101010]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F97316] mb-3">
              PORTOFOLIO PEKERJAAN
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] tracking-[-0.035em] text-[#F5F5F5]">
              PROSES NYATA,
              <br />
              SOLUSI TEKNIS YANG TEPAT.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Setiap mesin memiliki karakteristik dan permasalahan yang berbeda. Melalui
              dokumentasi pekerjaan, kami memperlihatkan proses pemeriksaan, diagnosis, perawatan,
              dan perbaikan mesin espresso.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Kategori portofolio pekerjaan"
          className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#292929]"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[38px] px-3.5 py-2 rounded-[6px] border font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#F97316] bg-[#F97316]/12 text-[#F5F5F5]'
                    : 'border-[#292929] bg-[#151515] text-[#A1A1AA] hover:border-[#737373] hover:text-[#F5F5F5]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleEntries.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-[6px] border border-[#292929] bg-[#151515] overflow-hidden hover:border-[#737373] transition-colors duration-150"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#292929] bg-[#101010]">
                <SafeImage
                  src={entry.imageUrl}
                  alt={`${entry.category} — ${entry.machineModel}`}
                  fallbackTitle={entry.category}
                  className={`h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02] brightness-90 contrast-[1.04] saturate-[0.85] ${
                    entry.imagePositionClass || 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/55 via-transparent to-[#090909]/20"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#A1A1AA]">
                    <span className="text-[#F97316] tabular-nums">{entry.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.category}</span>
                  </div>

                  <h3 className="mt-2.5 font-[var(--font-display)] text-base font-medium text-[#F5F5F5]">
                    {entry.machineModel}
                  </h3>

                  <dl className="mt-4 space-y-2.5 text-xs leading-relaxed border-t border-[#292929] pt-4">
                    <div>
                      <dt className="font-mono uppercase tracking-[0.05em] text-[#737373]">
                        Keluhan Awal
                      </dt>
                      <dd className="text-[#A1A1AA] mt-0.5">{entry.initialComplaint}</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase tracking-[0.05em] text-[#737373]">
                        Tindakan Perbaikan
                      </dt>
                      <dd className="text-[#A1A1AA] mt-0.5">{entry.repairAction}</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase tracking-[0.05em] text-[#F97316]">
                        Hasil Akhir
                      </dt>
                      <dd className="text-[#F5F5F5] mt-0.5">{entry.finalResult}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
